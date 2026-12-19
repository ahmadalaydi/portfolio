/**
 * Applies the theme slider value t (0 = dark, 1 = light) to <html>.
 *
 * Colours are blended here in JavaScript and written as plain rgba() values,
 * so it works on every browser, including mobile browsers without CSS color-mix().
 *
 * Must stay self-contained (no outside references): layout.tsx also inlines its
 * source into a startup <script> so the right colours apply before first paint.
 */
export function applyThemeMix(t: number) {
  // [dark, light] pairs as [r, g, b, a]
  const palette: Record<string, [number[], number[]]> = {
    "--bg": [[6, 16, 26, 1], [241, 246, 250, 1]],
    "--bg-raise": [[10, 24, 38, 0.82], [245, 250, 255, 0.95]],
    "--ink": [[243, 248, 251, 1], [13, 27, 40, 1]],
    "--muted": [[154, 175, 191, 1], [70, 96, 116, 1]],
    "--cyan": [[122, 243, 255, 1], [0, 108, 168, 1]],
    "--cyan-deep": [[20, 180, 212, 1], [0, 88, 145, 1]],
    "--line": [[130, 210, 235, 0.18], [0, 100, 180, 0.12]],
    "--line-strong": [[140, 230, 255, 0.45], [0, 100, 180, 0.28]],
    "--glow-a": [[22, 130, 180, 0.28], [100, 180, 220, 0.12]],
    "--glow-b": [[14, 70, 120, 0.25], [100, 150, 200, 0.08]],
  };
  // Text & accents: fully one side or the other, so text always keeps contrast.
  const stepped = ["--ink", "--muted", "--cyan", "--cyan-deep", "--line-strong"];

  const v = Math.min(1, Math.max(0, t));
  const light = v >= 0.5;
  // Surfaces blend, but skip the mid-grey band (dark 0–15%, light 90–100%) so text keeps AA contrast.
  const tb = light ? 0.9 + (v - 0.5) * 0.2 : v * 0.3;
  const ti = light ? 1 : 0;

  const root = document.documentElement;
  for (const name in palette) {
    const [d, l] = palette[name];
    const k = stepped.indexOf(name) >= 0 ? ti : tb;
    const c = d.map((x, i) => x + (l[i] - x) * k);
    root.style.setProperty(
      name,
      "rgba(" + Math.round(c[0]) + "," + Math.round(c[1]) + "," + Math.round(c[2]) + "," + c[3].toFixed(3) + ")",
    );
  }
  root.style.setProperty("--t", v.toFixed(3));
  root.style.setProperty("--tb", tb.toFixed(3));
  root.style.setProperty("--ti", String(ti));
  root.style.setProperty("--shadow", "0 24px 60px rgba(0,0,0," + (0.32 - tb * 0.24).toFixed(3) + ")");
  // "only" stops mobile browsers (Chrome auto-dark, Samsung Internet) from force-darkening the light theme.
  root.style.colorScheme = light ? "only light" : "only dark";
  // Match the phone's address-bar colour to the page.
  let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "theme-color";
    document.head.appendChild(meta);
  }
  meta.content = light ? "#f1f6fa" : "#06101a";
  root.dataset.theme = light ? "light" : "dark";
}
