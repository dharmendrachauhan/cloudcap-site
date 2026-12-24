"use client";

const THEMES = [
  ["classic", "Classic", "#0a1220", "#4c8dff"],
  ["jade", "Jade dark", "#0f1e19", "#8bcbb1"],
  ["jade-light", "Jade light", "#f2f7f4", "#2b7a62"],
] as const;

// Three swatches; the active one is outlined by CSS (globals.css .thsw), so no React state is needed.
export default function ThemeSwitch() {
  const set = (k: string) => {
    const el = document.documentElement;
    if (k === "jade") el.removeAttribute("data-theme");
    else el.setAttribute("data-theme", k);
    try { localStorage.setItem("cc-theme", k); } catch {}
  };
  return (
    <div className="thsw" role="group" aria-label="Theme">
      {THEMES.map(([k, label, bg, ac]) => (
        <button key={k} type="button" data-theme-set={k} title={label} aria-label={`${label} theme`} onClick={() => set(k)}>
          <i style={{ background: `linear-gradient(135deg, ${bg} 50%, ${ac} 50%)` }} />
        </button>
      ))}
    </div>
  );
}
