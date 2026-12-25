import React from "react";
import { flushSync } from "react-dom";
import { startNoraIntro, INTRO_DESTINATION, type IntroDestination } from "../noraIntro";
import { sceneChange } from "./sceneChange";
import { DockV2 } from "../components/DockV2";
import { SiteFooter } from "../components/SiteFooter";
import SiteMusic from "../components/SiteMusic";
import { NotFound } from "./NotFound";
import { normalizePath } from "./routeMetadata";
import { getRouteDefinition, isExternalAppPath } from "./siteRoutes";

function getLocationKey(location: URL | Location) {
  return normalizePath(location.pathname) + location.search;
}

function sameOrigin(url: URL) {
  return url.origin === window.location.origin;
}

function RouteFallback() {
  return (
    <div className="bcRouteFallback" role="status" aria-label="Загрузка страницы">
      <span className="bcRouteFallback__signal" aria-hidden="true" />
    </div>
  );
}

function updateRouteHead(title: string, description: string, noIndex: boolean) {
  document.title = title;

  let descriptionMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (!descriptionMeta) {
    descriptionMeta = document.createElement("meta");
    descriptionMeta.name = "description";
    document.head.append(descriptionMeta);
  }
  descriptionMeta.content = description;

  let robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (!robotsMeta) {
    robotsMeta = document.createElement("meta");
    robotsMeta.name = "robots";
    document.head.append(robotsMeta);
  }
  robotsMeta.content = noIndex ? "noindex, nofollow" : "index, follow";
}

export function Router() {
  const [locationKey, setLocationKey] = React.useState(() => getLocationKey(window.location));
  // The URL changes before a native View Transition runs its update callback.
  // Back can therefore return to the displayed URL while another page is queued.
  const pendingRoute = React.useRef(false);
  const [historyRevision, refreshRoute] = React.useReducer((revision: number) => revision + 1, 0);
  const path = normalizePath(locationKey);

  React.useEffect(() => {
    function openFromIntro(event: Event) {
      const {path,release}=(event as CustomEvent<IntroDestination>).detail;
      if((path!=="/sites/" && path!=="/games/")||!document.querySelector("bc-breach"))return;
      event.preventDefault();
      sceneChange(()=>{
        pendingRoute.current = false;
        release();
        window.history.pushState(null,"",path);
        window.scrollTo({top:0,behavior:"instant"});
        flushSync(()=>setLocationKey(normalizePath(path)));
      });
    }
    const onPop = () => {
      const key = getLocationKey(window.location);
      const interrupted = pendingRoute.current;
      if (!interrupted && normalizePath(key) === path && (key === locationKey || path === "/sites")) return;
      pendingRoute.current = true;
      sceneChange(() => {
        pendingRoute.current = false;
        flushSync(() => {
          // Re-read the destination's data, including a cart cleared by checkout.
          if (interrupted && key === locationKey) refreshRoute();
          setLocationKey(key);
        });
      }, true);
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener(INTRO_DESTINATION,openFromIntro);
    return () => {
      window.removeEventListener("popstate",onPop);
      window.removeEventListener(INTRO_DESTINATION,openFromIntro);
    };
  }, [locationKey,path]);

  React.useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const element = event.target as HTMLElement | null;
      const anchor = element?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor || (anchor.target && anchor.target !== "_self") || anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href") || "";
      if (!href || href.startsWith("mailto:") || href.startsWith("tel:")) return;

      const url = new URL(href, window.location.href);
      if (!sameOrigin(url) || isExternalAppPath(normalizePath(url.pathname))) return;
      const key=getLocationKey(url);
      if (key === getLocationKey(location) && url.hash) return;

      event.preventDefault();
      if(key===getLocationKey(location) && !url.hash) {
        window.scrollTo({ top:0, left:0, behavior:"instant" });
        return;
      }
      const matchPrint=Boolean(anchor.closest(".bcPortalBrowser"));
      window.history.pushState(null, "", url.pathname + url.search + url.hash);
      pendingRoute.current = true;
      sceneChange(()=>{
        pendingRoute.current = false;
        window.scrollTo({ top:0,left:0,behavior:"instant" });
        flushSync(()=>setLocationKey(key));
        if (anchor.dataset.replay === "intro" && key === "/") startNoraIntro(true);
        if (url.hash) {
          const target=url.hash.slice(1);
          let count=0;
          const jump=()=>{
            if(getLocationKey(window.location)!==key)return;
            const node=document.getElementById(target);
            if(node)node.scrollIntoView({behavior:"instant"});
            else if(++count<45)requestAnimationFrame(jump);
          };
          jump();
        }
      },false,matchPrint);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [locationKey]);

  const route = getRouteDefinition(path);
  const metadata = route?.metadata ?? {
    title: "Страница не найдена — BLACKCROWN",
    description: "Игры, сайты и поддержка BLACKCROWN.",
    chrome: { dock: false, footer: true, music: false },
    noIndex: true,
  };
  const RouteComponent = route?.component;

  React.useEffect(() => {
    updateRouteHead(metadata.title, metadata.description, Boolean(metadata.noIndex));
    document.documentElement.dataset.bcRoute = route?.path ?? "not-found";
    return () => {
      delete document.documentElement.dataset.bcRoute;
    };
  }, [metadata.description, metadata.noIndex, metadata.title, route?.path]);

  return (
    <>
      {metadata.chrome.music ? <SiteMusic /> : null}

      <div key={historyRevision + ":" + locationKey} className="bcRouteView" data-route={route?.path ?? "not-found"}>
        <React.Suspense fallback={<RouteFallback />}>
          {RouteComponent ? <RouteComponent /> : <NotFound requestedPath={path} />}
        </React.Suspense>
      </div>

      {metadata.chrome.footer ? <SiteFooter /> : null}
      {metadata.chrome.dock ? <DockV2 activePath={route?.path ?? path} /> : null}
    </>
  );
}
