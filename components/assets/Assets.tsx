"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ImgHTMLAttributes,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { ALL_ASSET_KEYS, assetPath, type AssetKey } from "@/lib/assets";

/* ---------- overrides (live previews, kept in this browser) ---------- */

const LS_KEY = "asset-overrides";

type Ctx = {
  overrides: Record<string, string>;
  setOverride: (k: AssetKey, dataUrl: string) => void;
  clearOverride: (k: AssetKey) => void;
  resetAll: () => void;
};

const AssetCtx = createContext<Ctx>({
  overrides: {},
  setOverride: () => {},
  clearOverride: () => {},
  resetAll: () => {},
});

function persist(o: Record<string, string>) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(o));
  } catch {
    console.warn("[assets] Override too large to persist; applied for this session only.");
  }
}

export function AssetProvider({ children }: { children: ReactNode }) {
  const [overrides, setOverrides] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      setOverrides(JSON.parse(localStorage.getItem(LS_KEY) || "{}"));
    } catch {
      setOverrides({});
    }
  }, []);

  const setOverride = useCallback((k: AssetKey, v: string) => {
    setOverrides((o) => {
      const n = { ...o, [k]: v };
      persist(n);
      return n;
    });
  }, []);
  const clearOverride = useCallback((k: AssetKey) => {
    setOverrides((o) => {
      const n = { ...o };
      delete n[k];
      persist(n);
      return n;
    });
  }, []);
  const resetAll = useCallback(() => {
    setOverrides({});
    try {
      localStorage.removeItem(LS_KEY);
    } catch {}
  }, []);

  return (
    <AssetCtx.Provider value={{ overrides, setOverride, clearOverride, resetAll }}>{children}</AssetCtx.Provider>
  );
}

export function useAssetSrc(k: AssetKey) {
  const { overrides } = useContext(AssetCtx);
  return overrides[k] ?? assetPath(k);
}

/** Every icon and image on the site renders through this. Pass a registry key, never a path. */
export function Asset({
  k,
  alt = "",
  ...rest
}: { k: AssetKey; alt?: string } & Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt">) {
  const src = useAssetSrc(k);
  // eslint-disable-next-line @next/next/no-img-element
  return <img data-asset={k} src={src} alt={alt} draggable={false} {...rest} />;
}

/* ---------- the on-page Asset swapper (dev tool) ---------- */

export function AssetSwapper() {
  const { overrides, setOverride, clearOverride, resetAll } = useContext(AssetCtx);
  const [enabled, setEnabled] = useState(false);
  const [open, setOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [query, setQuery] = useState("");
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [copied, setCopied] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const target = useRef<AssetKey | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    setEnabled(process.env.NODE_ENV !== "production" || new URLSearchParams(location.search).has("assets"));
  }, []);

  // Re-count the keys used on this page whenever the panel opens, the route changes, or overrides change.
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => {
      const c: Record<string, number> = {};
      document.querySelectorAll<HTMLElement>("[data-asset]").forEach((el) => {
        if (el.closest("[data-asset-panel]")) return;
        const k = el.dataset.asset!;
        c[k] = (c[k] ?? 0) + 1;
      });
      setCounts(c);
    }, 50);
    return () => window.clearTimeout(t);
  }, [open, pathname, overrides]);

  if (!enabled) return null;

  const keys = (showAll ? ALL_ASSET_KEYS : (Object.keys(counts) as AssetKey[]))
    .filter((k) => k.toLowerCase().includes(query.toLowerCase()))
    .sort();

  const highlight = (k: AssetKey | null) => {
    document.querySelectorAll(".asset-hl").forEach((el) => el.classList.remove("asset-hl"));
    if (k) document.querySelectorAll(`[data-asset="${CSS.escape(k)}"]`).forEach((el) => {
      if (!el.closest("[data-asset-panel]")) el.classList.add("asset-hl");
    });
  };

  const onFile = () => {
    const f = fileRef.current?.files?.[0];
    const k = target.current;
    if (!f || !k) return;
    const r = new FileReader();
    r.onload = () => setOverride(k, String(r.result));
    r.readAsDataURL(f);
    fileRef.current!.value = "";
  };

  const copy = () => {
    const lines = Object.keys(overrides).map(
      (k) => `${k}  ->  save your file and point lib/assets.ts "${k.slice(k.indexOf(":") + 1)}" at it`,
    );
    navigator.clipboard?.writeText(lines.join("\n") || "No overrides yet.");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div data-asset-panel className="text-[13px]">
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-5 left-5 z-[100] rounded-full bg-midnight px-4 py-2.5 text-[13px] font-semibold text-magnolia shadow-[0_8px_24px_rgba(7,26,49,.3)]"
      >
        Assets
      </button>
      <input ref={fileRef} type="file" accept="image/*,.svg" className="hidden" onChange={onFile} />
      {open && (
        <div className="fixed bottom-[72px] left-5 z-[100] flex max-h-[70vh] w-[380px] max-w-[calc(100vw-40px)] flex-col overflow-hidden rounded-3xl bg-white shadow-[0_24px_60px_rgba(7,26,49,.25)]">
          <div className="border-b border-ash p-4">
            <b className="text-[15px]">Asset swapper</b>
            <p className="mt-1 text-xs text-steel">
              Replace a file and every placeholder using that key updates. Previews are saved in this browser; for a
              permanent change overwrite the file in <code>/public/assets</code> or edit <code>lib/assets.ts</code>.
            </p>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter keys… (e.g. avatar, hero)"
              className="mt-2.5 w-full rounded-lg border border-silver px-2.5 py-2"
            />
          </div>
          <div className="overflow-auto p-2">
            {keys.length === 0 && <p className="p-3 text-steel">No matches.</p>}
            {keys.map((k) => (
              <div
                key={k}
                onMouseEnter={() => highlight(k)}
                onMouseLeave={() => highlight(null)}
                className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 hover:bg-linen"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={overrides[k] ?? assetPath(k)} alt="" className="h-9 w-9 flex-none rounded-md bg-linen object-cover" />
                <div className="min-w-0 flex-1">
                  <code className="block truncate text-xs">{k}</code>
                  <span className="text-[11px] text-steel">
                    {counts[k] ?? 0} on this page · {overrides[k] ? "overridden" : assetPath(k)}
                  </span>
                </div>
                <button
                  onClick={() => {
                    target.current = k;
                    fileRef.current?.click();
                  }}
                  className="rounded-md bg-[#071a310d] px-2 py-1 text-xs font-semibold hover:bg-[#071a311a]"
                >
                  Replace
                </button>
                {overrides[k] && (
                  <button
                    onClick={() => clearOverride(k)}
                    className="rounded-md bg-[#071a310d] px-2 py-1 text-xs font-semibold hover:bg-[#071a311a]"
                  >
                    Undo
                  </button>
                )}
              </div>
            ))}
          </div>
          <div className="flex gap-2 border-t border-ash px-4 py-3">
            {[
              [showAll ? "Show this page" : "Show all keys", () => setShowAll((s) => !s)],
              ["Reset all", resetAll],
              [copied ? "Copied" : "Copy overrides", copy],
            ].map(([label, fn]) => (
              <button
                key={label as string}
                onClick={fn as () => void}
                className="flex-1 rounded-lg bg-[#071a310d] p-2 text-xs font-semibold hover:bg-[#071a311a]"
              >
                {label as string}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
