import React from "react";
import { userStorage } from "@blackcrown/core";
import { openTelegramBot } from "../../lib/telegram";
import { getReducedMotion, setReducedMotion } from "../../lib/prefs";
import { getCommerceEntitlements } from "../../lib/commerce";
import { SiteHeader } from "../../components/SiteHeader";
import "../../styles/profile.css";
import {
  StoreItem,
  getStoreItems,
  rarityLabel,
} from "../../lib/store";

const KEY_NICK = "nickname";
const KEY_STATUS = "profile.status";
const KEY_AVATAR = "profile.avatar";
const KEY_GAME_FPS = "game.fps";
const KEY_GAME_QUALITY = "game.quality";
const KEY_GAME_INPUT = "game.inputMode";

const KEY_EQUIP_SKIN = "profile.equip.skin";
const KEY_EQUIP_BADGE = "profile.equip.badge";

/* ===== Hidden Admin shortcut (MVP) ===== */
const ADMIN_UNLOCK_KEY = "bc.admin.unlocked.v1";
const ADMIN_UNLOCK_TAPS = 7;
const ADMIN_TAP_WINDOW_MS = 900;

function getSessionFlag(key: string) {
  try {
    if (typeof window === "undefined") return false;
    return sessionStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}
function setSessionFlag(key: string, v: boolean) {
  try {
    if (typeof window === "undefined") return;
    if (v) sessionStorage.setItem(key, "1");
    else sessionStorage.removeItem(key);
  } catch {
    // ignore
  }
}

/* ===== Progress / XP (MVP) ===== */
const KEY_GUEST_ID = "guest.id";
const KEY_XP = "progress.xp";
const KEY_XP_TOTAL_EVENTS = "progress.xp.events.total";
const XP_EVENT_PREFIX = "progress.xp.cooldown.";

type Tier = "Bronze" | "Silver" | "Crown";

type Progress = {
  guestId: string;
  xp: number;
  level: number;
  tier: Tier;
  levelXp: number; // xp inside current level
  levelNeed: number; // xp needed to next level
};

type ApiProgress = {
  xp?: number;
  level?: number;
  tier?: Tier | string;
  guestId?: string;
};

const AVATARS: { id: string; label: string; bg: string }[] = [
  { id: "0", label: "Aurora", bg: "linear-gradient(135deg, rgba(94,234,212,0.95), rgba(99,102,241,0.95))" },
  { id: "1", label: "Neon", bg: "linear-gradient(135deg, rgba(251,113,133,0.95), rgba(147,51,234,0.95))" },
  { id: "2", label: "Ocean", bg: "linear-gradient(135deg, rgba(56,189,248,0.95), rgba(34,197,94,0.95))" },
  { id: "3", label: "Solar", bg: "linear-gradient(135deg, rgba(245,158,11,0.95), rgba(239,68,68,0.95))" },
  { id: "4", label: "Steel", bg: "linear-gradient(135deg, rgba(148,163,184,0.95), rgba(71,85,105,0.95))" },
  { id: "5", label: "Royal", bg: "linear-gradient(135deg, rgba(99,102,241,0.95), rgba(236,72,153,0.95))" },
  { id: "6", label: "Mint", bg: "linear-gradient(135deg, rgba(16,185,129,0.95), rgba(59,130,246,0.95))" },
  { id: "7", label: "Night", bg: "linear-gradient(135deg, rgba(2,6,23,0.95), rgba(30,64,175,0.95))" },
];

function getString(key: string, fallback = "") {
  return userStorage.getString(key, fallback) || fallback;
}

function setString(key: string, value: string) {
  userStorage.setString(key, value);
}

function getBool(key: string, fallback: boolean) {
  const v = getString(key, fallback ? "1" : "0");
  return v === "1";
}

function setBool(key: string, v: boolean) {
  setString(key, v ? "1" : "0");
}

function clampStr(s: string, max: number) {
  const t = s.replace(/\s+/g, " ").trim();
  return t.length > max ? t.slice(0, max) : t;
}

/* ===== Progress helpers ===== */

function getOrCreateGuestId(): string {
  const existing = getString(KEY_GUEST_ID, "");
  if (existing) return existing;

  let id = "";
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const anyCrypto = crypto as any;
    if (anyCrypto?.randomUUID) id = anyCrypto.randomUUID();
  } catch {
    // ignore
  }
  if (!id) id = `g_${Math.random().toString(16).slice(2)}_${Date.now().toString(16)}`;

  setString(KEY_GUEST_ID, id);
  return id;
}

function clampInt(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, Math.floor(n)));
}

function getXp(): number {
  const raw = getString(KEY_XP, "0");
  const n = Number(raw);
  return Number.isFinite(n) ? clampInt(n, 0, 2_000_000_000) : 0;
}

function setXp(xp: number) {
  setString(KEY_XP, String(clampInt(xp, 0, 2_000_000_000)));
}

function tierFromXp(xp: number): Tier {
  if (xp >= 8000) return "Crown";
  if (xp >= 2500) return "Silver";
  return "Bronze";
}

function levelFromXp(xp: number) {
  const base = 250;
  const level = Math.max(1, Math.floor(Math.sqrt(xp / base)) + 1);
  const prevNeed = (level - 1) * (level - 1) * base;
  const nextNeed = level * level * base;
  const inside = Math.max(0, xp - prevNeed);
  const need = Math.max(1, nextNeed - prevNeed);
  return { level, inside, need };
}

function buildProgress(xp: number): Progress {
  const guestId = getOrCreateGuestId();
  const { level, inside, need } = levelFromXp(xp);
  const tier = tierFromXp(xp);
  return { guestId, xp, level, tier, levelXp: inside, levelNeed: need };
}

function getCooldownKey(event: string) {
  return `${XP_EVENT_PREFIX}${event}`;
}

function nowMs() {
  return Date.now();
}

function canAward(event: string, cooldownMs: number) {
  const k = getCooldownKey(event);
  const last = Number(getString(k, "0"));
  if (!Number.isFinite(last) || last <= 0) return true;
  return nowMs() - last >= cooldownMs;
}

function markAward(event: string) {
  setString(getCooldownKey(event), String(nowMs()));
}

async function postXpEvent(event: string) {
  try {
    const res = await fetch("/api/user/xp", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ event }),
      credentials: "include",
    });
    if (!res.ok) return null;
    const json = (await res.json()) as ApiProgress;
    if (typeof json?.xp === "number" && Number.isFinite(json.xp)) {
      return buildProgress(json.xp);
    }
    return null;
  } catch {
    return null;
  }
}

async function fetchProgress(): Promise<Progress | null> {
  try {
    const res = await fetch("/api/user/progress", {
      method: "GET",
      headers: { Accept: "application/json" },
      credentials: "include",
    });
    if (!res.ok) return null;
    const json = (await res.json()) as ApiProgress;
    if (typeof json?.xp === "number" && Number.isFinite(json.xp)) {
      return buildProgress(json.xp);
    }
    return null;
  } catch {
    return null;
  }
}

const rankNames: Record<Tier, string> = { Bronze: "Бронза", Silver: "Серебро", Crown: "Корона" };

function Preference({ label, value, options, onChange }: {
  label: string;
  value: string;
  options: [string, string][];
  onChange: (value: string) => void;
}) {
  return (
    <div className="bcPreference" role="group" aria-label={label}>
      <span>{label}</span>
      <div>
        {options.map(([id, name]) => (
          <button key={id} type="button" aria-pressed={id === value} onClick={() => onChange(id)}>
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Account() {
  // --- profile ---
  const [nick, setNick] = React.useState(() => getString(KEY_NICK, ""));
  const [status, setStatus] = React.useState(() => getString(KEY_STATUS, ""));
  const [avatarId, setAvatarId] = React.useState(() => getString(KEY_AVATAR, "0"));

  // --- prefs ---
  const [reducedMotion, setReducedMotionUI] = React.useState(() => getReducedMotion());
  const [fps, setFps] = React.useState(() => getBool(KEY_GAME_FPS, false));
  const [quality, setQuality] = React.useState(() => getString(KEY_GAME_QUALITY, "high"));
  const [inputMode, setInputMode] = React.useState(() => getString(KEY_GAME_INPUT, "auto"));

  // --- equipment ---
  const [equipSkin, setEquipSkin] = React.useState(() => getString(KEY_EQUIP_SKIN, ""));
  const [equipBadge, setEquipBadge] = React.useState(() => getString(KEY_EQUIP_BADGE, ""));

  // --- store ---
  const [items] = React.useState<StoreItem[]>(() => getStoreItems());
  const [ownedIds, setOwnedIds] = React.useState<string[]>([]);
  const [entitlementsState, setEntitlementsState] = React.useState<"loading" | "ready" | "error">("loading");

  // --- progress ---
  const [progress, setProgress] = React.useState<Progress>(() => buildProgress(getXp()));

  // --- hidden admin ---
  const [adminUnlocked, setAdminUnlocked] = React.useState(() => getSessionFlag(ADMIN_UNLOCK_KEY));
  const tapRef = React.useRef<{ count: number; lastAt: number }>({ count: 0, lastAt: 0 });

  const [savedPulse, setSavedPulse] = React.useState(0);

  const ownedSet = React.useMemo(() => new Set(ownedIds), [ownedIds]);
  const ownedItems = React.useMemo(() => items.filter((x) => ownedSet.has(x.id)), [items, ownedSet]);

  const avatar = React.useMemo(() => AVATARS.find((a) => a.id === avatarId) ?? AVATARS[0], [avatarId]);
  const initials = React.useMemo(() => clampStr(nick || "Игрок", 2).toUpperCase(), [nick]);

  const equippedSkinItem = React.useMemo(() => {
    if (!equipSkin) return null;
    if (!ownedSet.has(equipSkin)) return null;
    return items.find((x) => x.id === equipSkin) ?? null;
  }, [equipSkin, ownedSet, items]);

  const equippedBadgeItem = React.useMemo(() => {
    if (!equipBadge) return null;
    if (!ownedSet.has(equipBadge)) return null;
    return items.find((x) => x.id === equipBadge) ?? null;
  }, [equipBadge, ownedSet, items]);

  const avatarBg = React.useMemo(() => {
    if (equippedSkinItem && equippedSkinItem.category === "skins") {
      return `${equippedSkinItem.art.glow}, ${equippedSkinItem.art.gradient}`;
    }
    return avatar.bg;
  }, [equippedSkinItem, avatar.bg]);

  const pulseSaved = React.useCallback(() => setSavedPulse((x) => x + 1), []);

  const refreshEntitlements = React.useCallback((signal?: AbortSignal) => {
    setEntitlementsState("loading");
    void getCommerceEntitlements(signal)
      .then((entitlements) => {
        setOwnedIds(entitlements.itemIds);
        setEntitlementsState("ready");
      })
      .catch(() => {
        if (!signal?.aborted) setEntitlementsState("error");
      });
  }, []);

  const refreshProgressLocal = React.useCallback(() => {
    setProgress(buildProgress(getXp()));
  }, []);

  const awardXp = React.useCallback(async (event: string, xpAdd: number, cooldownMs: number) => {
    if (!canAward(event, cooldownMs)) return;

    const server = await postXpEvent(event);
    if (server) {
      markAward(event);
      setProgress(server);
      return;
    }

    const before = getXp();
    const next = before + xpAdd;
    setXp(next);

    const total = Number(getString(KEY_XP_TOTAL_EVENTS, "0"));
    const safeTotal = Number.isFinite(total) ? total + 1 : 1;
    setString(KEY_XP_TOTAL_EVENTS, String(safeTotal));

    markAward(event);
    setProgress(buildProgress(next));
  }, []);

  const onAvatarTap = React.useCallback(() => {
    if (adminUnlocked) return;

    const now = Date.now();
    const s = tapRef.current;

    if (now - s.lastAt <= ADMIN_TAP_WINDOW_MS) s.count += 1;
    else s.count = 1;

    s.lastAt = now;

    if (s.count >= ADMIN_UNLOCK_TAPS) {
      s.count = 0;
      setAdminUnlocked(true);
      setSessionFlag(ADMIN_UNLOCK_KEY, true);
    }
  }, [adminUnlocked]);

  React.useEffect(() => {
    const controller = new AbortController();
    const onFocus = () => refreshEntitlements();
    refreshEntitlements(controller.signal);
    window.addEventListener("focus", onFocus);
    return () => {
      controller.abort();
      window.removeEventListener("focus", onFocus);
    };
  }, [refreshEntitlements]);

  React.useEffect(() => {
    let alive = true;
    (async () => {
      const p = await fetchProgress();
      if (!alive) return;
      if (p) setProgress(p);
      else refreshProgressLocal();
    })();
    return () => {
      alive = false;
    };
  }, [refreshProgressLocal]);

  React.useEffect(() => {
    awardXp("visit_account", 12, 12 * 60 * 60 * 1000);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const saveProfile = React.useCallback(() => {
    const n = clampStr(nick, 18);
    const s = clampStr(status, 64);
    setNick(n);
    setStatus(s);
    setString(KEY_NICK, n);
    setString(KEY_STATUS, s);
    setString(KEY_AVATAR, avatarId);
    pulseSaved();

    awardXp("save_profile", 18, 10 * 60 * 1000);
  }, [nick, status, avatarId, pulseSaved, awardXp]);

  const resetProfile = React.useCallback(() => {
    setNick("");
    setStatus("");
    setAvatarId("0");
    setEquipSkin("");
    setEquipBadge("");
    setString(KEY_NICK, "");
    setString(KEY_STATUS, "");
    setString(KEY_AVATAR, "0");
    setString(KEY_EQUIP_SKIN, "");
    setString(KEY_EQUIP_BADGE, "");
    pulseSaved();
  }, [pulseSaved]);

  const savePrefs = React.useCallback(
    (next: { reducedMotion?: boolean; fps?: boolean; quality?: string; inputMode?: string }) => {
      if (typeof next.reducedMotion === "boolean") {
        setReducedMotion(next.reducedMotion);
        setReducedMotionUI(next.reducedMotion);
      }
      if (typeof next.fps === "boolean") {
        setBool(KEY_GAME_FPS, next.fps);
        setFps(next.fps);
      }
      if (typeof next.quality === "string") {
        setString(KEY_GAME_QUALITY, next.quality);
        setQuality(next.quality);
      }
      if (typeof next.inputMode === "string") {
        setString(KEY_GAME_INPUT, next.inputMode);
        setInputMode(next.inputMode);
      }
      pulseSaved();

      awardXp("save_prefs", 10, 7 * 60 * 1000);
    },
    [pulseSaved, awardXp]
  );

  const equip = React.useCallback(
    (item: StoreItem) => {
      if (!ownedSet.has(item.id)) return;

      if (item.category === "skins") {
        setEquipSkin(item.id);
        setString(KEY_EQUIP_SKIN, item.id);
        pulseSaved();
        awardXp("equip_skin", 6, 5 * 60 * 1000);
        return;
      }

      if (item.category === "badges") {
        setEquipBadge(item.id);
        setString(KEY_EQUIP_BADGE, item.id);
        pulseSaved();
        awardXp("equip_badge", 6, 5 * 60 * 1000);
        return;
      }
    },
    [ownedSet, pulseSaved, awardXp]
  );

  const unequip = React.useCallback(
    (kind: "skin" | "badge") => {
      if (kind === "skin") {
        setEquipSkin("");
        setString(KEY_EQUIP_SKIN, "");
        pulseSaved();
        return;
      }
      setEquipBadge("");
      setString(KEY_EQUIP_BADGE, "");
      pulseSaved();
    },
    [pulseSaved]
  );

  const remaining = Math.max(0, progress.levelNeed - progress.levelXp);
  return (
    <div className="bcIdentity">
      <SiteHeader active="account" />
      <main className="bcIdentityBody">
        <section className="bcProfileHead" aria-labelledby="profile-title">
          <div className="bcProfileNora" aria-hidden="true" />
          <div className="bcProfileIntro">
            <div className="bcProfileRank">
              <svg width="22" height="20" viewBox="0 0 36 30" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 7 10 13 18 2 26 13 33 7 29 24H7L3 7ZM8 28H28" />
              </svg>
              {rankNames[progress.tier]}
            </div>
            <h1 id="profile-title">Профиль</h1>
            <div className="bcLevel">
              <div><span>Уровень {progress.level}</span><span>{progress.xp} XP</span></div>
              <progress
                value={progress.levelXp}
                max={progress.levelNeed}
                aria-label="Прогресс на текущем уровне"
                aria-valuetext={`До следующего уровня осталось ${remaining} XP`}
              />
              До следующего уровня осталось {remaining} XP
            </div>
          </div>
        </section>

        <div className="bcAccountGrid">
          <div className="bcProfileEdit">
            <div className="bcIdentityRow">
              <h2>Мои данные</h2>
              <button type="button" className="bcQuietAction" onClick={resetProfile}>Очистить</button>
            </div>
            <form onSubmit={(event) => { event.preventDefault(); saveProfile(); }}>
              <div className="bcAlias">
                <button type="button" className="bcMonogram" aria-label="Аватар" onClick={onAvatarTap}
                  onContextMenu={(event) => event.preventDefault()} style={{ background: avatarBg }}>
                  <span>{initials || "ИГ"}</span>
                </button>
                <label className="bcEntry">
                  <span>Никнейм <small>{nick.length} / 18</small></span>
                  <input autoComplete="nickname" maxLength={18} value={nick} onChange={(e) => setNick(e.target.value)}
                    placeholder="Введите никнейм" />
                </label>
              </div>
              <label className="bcEntry">
                <span>Статус <small>{status.length} / 64</small></span>
                <input maxLength={64} value={status} onChange={(e) => setStatus(e.target.value)}
                  placeholder="Короткая подпись" />
              </label>
              <div className="bcPalette" role="group" aria-label="Цвет аватара">
                <span>Цвет аватара</span>
                <div>
                  {AVATARS.map((a) => (
                    <button key={a.id} type="button" aria-label={`Аватар ${a.label}`} aria-pressed={a.id === avatarId}
                      title={a.label}
                      onClick={() => {
                        setAvatarId(a.id);
                        setString(KEY_AVATAR, a.id);
                        pulseSaved();
                        awardXp("pick_avatar", 6, 10 * 60 * 1000);
                      }}>
                      <span style={{ background: a.bg }} />
                    </button>
                  ))}
                </div>
                {equippedSkinItem && <small>Чтобы увидеть новый цвет, сними скин в коллекции.</small>}
              </div>
              <div className="bcProfileSave">
                <button type="submit" className="bcIdentityAction">Сохранить профиль</button>
                <span className="bcIdentityMeta">ID {progress.guestId.slice(0, 8)}</span>
              </div>
            </form>
          </div>
          <div className="bcProfilePrefs">
            <div className="bcIdentityRow"><h2>Настройки</h2></div>
            <Preference label="Анимации" value={reducedMotion ? "reduce" : "full"}
              options={[["full", "Полные"], ["reduce", "Мягкие"]]}
              onChange={(value) => savePrefs({ reducedMotion: value === "reduce" })} />
            <Preference label="Счётчик FPS" value={fps ? "on" : "off"}
              options={[["off", "Выкл."], ["on", "Вкл."]]}
              onChange={(value) => savePrefs({ fps: value === "on" })} />
            <Preference label="Качество графики" value={quality}
              options={[["low", "Низкое"], ["med", "Среднее"], ["high", "Высокое"]]}
              onChange={(value) => savePrefs({ quality: value })} />
            <Preference label="Управление" value={inputMode}
              options={[["auto", "Авто"], ["touch", "Касания"], ["gamepad", "Геймпад"]]}
              onChange={(value) => savePrefs({ inputMode: value })} />
            <p className="bcIdentityNote">Настройки сохраняются на этом устройстве.</p>
          </div>
        </div>

        <section className="bcGear" aria-labelledby="gear-title">
          <div className="bcIdentityRow">
            <h2 id="gear-title">Коллекция{entitlementsState === "ready" && <sup>{ownedIds.length}</sup>}</h2>
            <button type="button" className="bcQuietAction" disabled={entitlementsState === "loading"}
              onClick={() => refreshEntitlements()}>Обновить</button>
          </div>
          <div role="status" className="bcIdentityNote">
            {entitlementsState === "loading" ? "Загружаем предметы…" :
              entitlementsState === "error" ? "Коллекция временно недоступна. Локальные покупки не используются как источник владения." :
              ownedItems.length === 0 ? "Здесь появятся твои скины и значки из магазина." : "Коллекция синхронизирована."}
          </div>
          {entitlementsState === "ready" && ownedItems.length > 0 && (
            <ul>
              {ownedItems.map((item) => {
                const isSkin = item.category === "skins";
                const isBadge = item.category === "badges";
                const active = item === equippedSkinItem || item === equippedBadgeItem;
                return (
                  <li key={item.id}>
                    <div className="bcItemArt" style={{ background: `${item.art.glow}, ${item.art.gradient}` }} />
                    <div>
                      <strong>{item.title}</strong>
                      <small>{isSkin ? "Скин" : isBadge ? "Значок" : "Набор"} · {rarityLabel(item.rarity)}
                        {active && " · Активно"}</small>
                    </div>
                    {isSkin || isBadge ? (
                      <button type="button" className="bcQuietAction" aria-pressed={active}
                        onClick={() => active ? unequip(isSkin ? "skin" : "badge") : equip(item)}>
                        {active ? "Снять" : "Применить"}
                      </button>
                    ) : <a href="/store" className="bcQuietAction">Открыть</a>}
                  </li>
                );
              })}
            </ul>
          )}
          <a className="bcQuietAction" href="/store">В магазин ↗</a>
        </section>

        <nav className="bcProfileLinks" aria-label="Игры и сервисы">
          <a href="/game/">В игру ↗</a>
          <a href="/lobby/">В лобби ↗</a>
          <a href="/account/telegram">Привязать Telegram ↗</a>
          <button type="button" onClick={openTelegramBot}>AI-Coach ↗</button>
          {adminUnlocked && <a href="/admin">Управление ↗</a>}
        </nav>
        <div role="status" className="bcSaved">
          {savedPulse > 0 && <span key={savedPulse}>Сохранено</span>}
        </div>
      </main>
    </div>
  );
}

export default Account;
