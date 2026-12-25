import React from "react";
import {
  ensureStoreInit,
  formatCoins,
  getStoreItems,
  getStoreState,
  toggleWishlist,
  type StoreCategory,
  type StoreItem,
  type StoreState
} from "../../lib/store";
import { addToCart, getCartCount, getCommerceEntitlements } from "../../lib/commerce";
import { categoryName, rarityName, ShopEmpty, ShopLayout, Sample } from "../../components/ShopLayout";

type StoreView = "all" | "wishlist" | "owned";
type StoreFilter = StoreCategory | "all";

function Product({
  item,
  owned,
  wished,
  onAdd,
  onWish
}: {
  item: StoreItem;
  owned: boolean;
  wished: boolean;
  onAdd: () => void;
  onWish: () => void;
}) {
  const wish = wished ? "Убрать из избранного" : "Добавить в избранное";
  return (
    <article className="bcShopItem">
      <Sample item={item} />
      <button
        type="button"
        className="bcShopWish"
        onClick={onWish}
        aria-pressed={wished}
        aria-label={wish + " · " + item.title}
        title={wish}
      >
        <svg
          width="23"
          height="23"
          viewBox="0 0 24 24"
          fill={wished ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 21 3.5 12.6C-2 6.4 6.2-.5 12 6 17.8-.5 26 6.4 20.5 12.6Z" />
        </svg>
      </button>
      <div className="bcShopDetails">
        {categoryName(item)}
        <i aria-hidden="true" /> {rarityName(item)}
      </div>
      <h2>{item.title}</h2>
      <p>{item.desc}</p>
      <div className="bcShopBuy">
        <strong>{formatCoins(item.price)} BC</strong>
        <button className="bcShopAdd" type="button" onClick={onAdd} disabled={owned}>
          {owned ? "В коллекции" : "В корзину"}
          <span aria-hidden="true">{owned ? "✓" : "+"}</span>
        </button>
      </div>
    </article>
  );
}

export function Store() {
  const [items] = React.useState<StoreItem[]>(() => {
    ensureStoreInit();
    return getStoreItems();
  });
  const [storeState, setStoreState] = React.useState<StoreState>(() => getStoreState());
  const [attempt, setAttempt] = React.useState(0);
  const [ownedIds, setOwnedIds] = React.useState<string[]>([]);
  const [entitlementsState, setEntitlementsState] = React.useState<"loading" | "ready" | "error">("loading");
  const [cartCount, setCartCount] = React.useState(getCartCount);
  const [query, setQuery] = React.useState("");
  const [filter, setFilter] = React.useState<StoreFilter>("all");
  const [view, setView] = React.useState<StoreView>("all");
  const [notice, setNotice] = React.useState<{ message: string } | null>(null);

  const [noticeFocused, setNoticeFocused] = React.useState(false);

  React.useEffect(() => {
    if (!notice || noticeFocused) return;
    const timer = window.setTimeout(() => setNotice(null), 3500);
    return () => window.clearTimeout(timer);
  }, [notice, noticeFocused]);

  React.useEffect(() => {
    const onCartChanged = (event: Event) => {
      const detail = (event as CustomEvent<{ count?: number }>).detail;
      setCartCount(typeof detail?.count === "number" ? detail.count : getCartCount());
    };
    window.addEventListener("bc:cart-changed", onCartChanged);
    return () => window.removeEventListener("bc:cart-changed", onCartChanged);
  }, []);

  React.useEffect(() => {
    const controller = new AbortController();
    setEntitlementsState("loading");
    void getCommerceEntitlements(controller.signal)
      .then((entitlements) => {
        setOwnedIds(entitlements.itemIds);
        setEntitlementsState("ready");
      })
      .catch(() => {
        if (!controller.signal.aborted) setEntitlementsState("error");
      });
    return () => controller.abort();
  }, [attempt]);

  const owned = React.useMemo(() => new Set(ownedIds), [ownedIds]);
  const wishlist = React.useMemo(() => new Set(storeState.wishlist), [storeState.wishlist]);

  const visible = React.useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return items.filter((item) => {
      if (filter !== "all" && item.category !== filter) return false;
      if (view === "wishlist" && !wishlist.has(item.id)) return false;
      if (view === "owned" && !owned.has(item.id)) return false;
      if (!normalizedQuery) return true;
      return `${item.title} ${item.desc} ${item.tags.join(" ")}`.toLowerCase().includes(normalizedQuery);
    });
  }, [filter, items, owned, query, view, wishlist]);

  function addItem(item: StoreItem) {
    if (owned.has(item.id)) return;

    const before = getCartCount();
    const next = addToCart(item.id);
    const count = next.reduce((sum, line) => sum + line.quantity, 0);
    setCartCount(count);
    setNotice({ message: count > before ? `${item.title} добавлен в корзину.` : "Уже достигнут лимит корзины." });
  }

  function reset() {
    setQuery("");
    setFilter("all");
    setView("all");
  }

  const idle = !query.trim() && filter === "all";
  const empty =
    view === "wishlist" && idle
      ? ["Избранное пусто", "Нажми на сердце рядом с понравившимся предметом."]
      : view === "owned" && idle
        ? ["Коллекция пуста", "Здесь появятся полученные предметы."]
        : ["Ничего не найдено", "Попробуй другой запрос или категорию."];

  return (
    <ShopLayout step="store" title="Магазин" count={cartCount}>
      <div className="bcShopFilters" role="group" aria-label="Фильтры магазина">
        <div className="bcShopViews" role="group" aria-label="Режим витрины">
          <button type="button" aria-pressed={view === "all"} onClick={() => setView("all")}>
            Все
          </button>
          <button type="button" aria-pressed={view === "wishlist"} onClick={() => setView("wishlist")}>
            Избранное <sup>{wishlist.size}</sup>
          </button>
          <button type="button" aria-pressed={view === "owned"} onClick={() => setView("owned")}>
            Коллекция {entitlementsState === "ready" && <sup>{owned.size}</sup>}
          </button>
        </div>
        <label className="bcShopSearch">
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="8" cy="8" r="6" />
            <path d="m12.5 12.5 5 5" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.currentTarget.value)}
            placeholder="Поиск"
            aria-label="Поиск предметов"
          />
        </label>
        <label className="bcShopCategory">
          <select
            value={filter}
            onChange={(e) => setFilter(e.currentTarget.value as StoreFilter)}
            aria-label="Категория"
          >
            <option value="all">Все категории</option>
            <option value="skins">Скины</option>
            <option value="badges">Значки</option>
            <option value="bundles">Наборы</option>
          </select>
        </label>
      </div>
      <div data-entitlements-state={entitlementsState} role="status">
        {entitlementsState === "error" && (
          <p className="bcShopNotice">
            Коллекция недоступна. Не удалось проверить, какие предметы уже получены.
            <button type="button" className="bcShopRetry" onClick={() => setAttempt((v) => v + 1)}>
              Повторить
            </button>
          </p>
        )}
        {view === "owned" && entitlementsState === "loading" && <p>Проверяем коллекцию…</p>}
      </div>
      {visible.length ? (
        <div className="bcShopList">
          {visible.map((item) => (
            <Product
              key={item.id}
              item={item}
              owned={owned.has(item.id)}
              wished={wishlist.has(item.id)}
              onAdd={() => addItem(item)}
              onWish={() => setStoreState(toggleWishlist(item.id))}
            />
          ))}
        </div>
      ) : (
        (view !== "owned" || entitlementsState === "ready") && (
          <ShopEmpty title={empty[0]} text={empty[1]}>
            <button type="button" className="bcShopAction" onClick={reset}>
              {idle ? "Все предметы" : "Сбросить фильтры"}
            </button>
          </ShopEmpty>
        )
      )}
      {notice && (
        <div
          className="bcShopToast"
          role="status"
          onFocus={() => setNoticeFocused(true)}
          onBlur={() => setNoticeFocused(false)}
        >
          <span>{notice.message}</span>
          <a href="/cart">Корзина ↗</a>
        </div>
      )}
    </ShopLayout>
  );
}

export default Store;
