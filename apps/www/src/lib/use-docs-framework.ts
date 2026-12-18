"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { docHref, parseDocPath, solidDocIds, type Framework } from "@/lib/framework";

const STORAGE_KEY = "jsx-daisyui:framework";
const listeners = new Set<() => void>();

function readStored(): Framework {
  return localStorage.getItem(STORAGE_KEY) === "solid" ? "solid" : "react";
}

function store(framework: Framework) {
  if (readStored() === framework) return;
  localStorage.setItem(STORAGE_KEY, framework);
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/**
 * The framework the docs are shown for. On a component page the URL decides
 * (/docs/solid/button is SolidJS); on pages without a SolidJS version, such as
 * Introduction, the last choice is kept in localStorage. `select` remembers the
 * choice and moves a component page to its other version.
 */
export function useDocsFramework() {
  const pathname = usePathname();
  const router = useRouter();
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
      if (isComponentPage) router.push(docHref(id, next));
    },
    [id, isComponentPage, router],
  );

  return { framework, select };
}
