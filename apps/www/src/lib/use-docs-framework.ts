import { navigate } from "astro:transitions/client";
import { useCallback, useEffect, useSyncExternalStore } from "react";
import { docHref, parseDocPath, solidDocIds, type Framework } from "@/lib/framework";

/** Also read by the inline script in sidebar.astro. */
const STORAGE_KEY = "jsx-daisyui:framework";
const CHANGE_EVENT = "jsx-daisyui:framework-change";

function readStored(): Framework {
  return localStorage.getItem(STORAGE_KEY) === "solid" ? "solid" : "react";
}

function store(framework: Framework) {
  if (readStored() === framework) return;
  localStorage.setItem(STORAGE_KEY, framework);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(listener: () => void) {
  window.addEventListener(CHANGE_EVENT, listener);
  return () => window.removeEventListener(CHANGE_EVENT, listener);
}

/**
 * The framework the docs are shown for. On a component page the URL decides
 * (/docs/solid/button is SolidJS); on pages without a SolidJS version, such as
 * Introduction, the last choice is kept in localStorage. `select` remembers the
 * choice and moves a component page to its other version.
 */
export function useDocsFramework(pathname: string) {
  const { framework: urlFramework, id } = parseDocPath(pathname);
  const isComponentPage = pathname.startsWith("/docs") && solidDocIds.has(id);

  const stored = useSyncExternalStore(subscribe, readStored, () => "react" as Framework);
  const framework = isComponentPage ? urlFramework : stored;

  // Opening a component page directly also counts as a choice.
  useEffect(() => {
    if (isComponentPage) store(urlFramework);
  }, [isComponentPage, urlFramework]);

  const select = useCallback(
    (next: Framework) => {
      store(next);
      if (isComponentPage && next !== urlFramework) void navigate(docHref(id, next));
    },
    [id, isComponentPage, urlFramework],
  );

  return { framework, select };
}
