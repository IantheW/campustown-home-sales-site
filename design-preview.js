(() => {
  const palettes = {
    base: { name: "Existing", light: ["#f4f7fb", "#ffffff", "#172033", "#5d687c", "#2457a6", "#eaf1fc", "#d9e0ea"], dark: ["#111824", "#1c2635", "#e8edf5", "#b2bfd1", "#8db7ff", "#202f45", "#3b485b"] },
    F: { name: "F · Espresso & Champagne", light: ["#F7F5F0", "#FFFDFA", "#302923", "#776B5F", "#8D6237", "#EEE5D5", "#E3DCD2"], dark: ["#191715", "#27231F", "#F5EEE4", "#C2B4A4", "#D6B17D", "#43392C", "#423A31"] },
    G: { name: "G · Ink & Terracotta", light: ["#F5F3EF", "#FFFFFF", "#252525", "#716C65", "#B3543C", "#F3E3DC", "#E2DDD5"], dark: ["#171717", "#252423", "#F6F1EB", "#BDB4AA", "#E69377", "#472F29", "#403B36"] },
    H: { name: "H · Obsidian & Lime", light: ["#F4F5F2", "#FFFFFF", "#20221F", "#62675D", "#557622", "#E6EDD9", "#DFE3D9"], dark: ["#141614", "#20231F", "#F2F5EC", "#ABB3A4", "#C1E779", "#35432A", "#363E32"] },
    K: { name: "K · Warm Stone & Bronze", light: ["#F2F0EC", "#FCFAF7", "#292825", "#6C685F", "#8C6944", "#E9E1D4", "#DDD8CE"], dark: ["#191917", "#282825", "#F1EDE5", "#B8B2A6", "#D2AB79", "#40372C", "#403F37"] },
    K1: { name: "K1 · Warm Stone & Bronze+", light: ["#F2F0EC", "#FCFAF7", "#292825", "#6C685F", "#8C6944", "#E9E1D4", "#DDD8CE"], dark: ["#191917", "#282825", "#F1EDE5", "#B8B2A6", "#D2AB79", "#40372C", "#403F37"], dataAccent: { light: "#6F4F2D", dark: "#E4C58F" }, controlAccent: { light: "#6F4F2D", dark: "#E4C58F" } },
    K2: { name: "K2 · Warm Stone & Soft Rust", light: ["#F2F0EC", "#FCFAF7", "#292825", "#6C685F", "#8C6944", "#E9E1D4", "#DDD8CE"], dark: ["#191917", "#282825", "#F1EDE5", "#B8B2A6", "#D2AB79", "#40372C", "#403F37"], dataAccent: { light: "#A0523F", dark: "#D8917D" } },
    L: { name: "L · Arctic & Cobalt", light: ["#EDF3FA", "#FFFFFF", "#142238", "#536780", "#2458D8", "#DCE8FC", "#D3DDEB"], dark: ["#090F1C", "#141E30", "#EDF4FF", "#9CAFCB", "#729AFF", "#1C3157", "#293B55"] },
    M: { name: "M · Aubergine & Rose", light: ["#F5F1F5", "#FFFCFF", "#38283D", "#756579", "#844875", "#EEDFEA", "#E4D9E5"], dark: ["#1B1422", "#2C2034", "#FAEDF9", "#C6B2CA", "#E2A0CF", "#472D4C", "#4A3852"] },
    N: { name: "N · Deep Ocean & Mint", light: ["#ECF4F6", "#FFFFFF", "#103646", "#52717B", "#087D79", "#D4EDE7", "#D1E3E6"], dark: ["#081C27", "#102B38", "#E4F8F6", "#9ABAC5", "#64E1BD", "#19483F", "#294753"] },
    O: { name: "O · Ivory & Vermilion", light: ["#F8F6F0", "#FFFDF9", "#23221F", "#6D685F", "#CA4026", "#FBE4DB", "#E4DFD3"], dark: ["#171715", "#252522", "#F8F3E9", "#BEB8AA", "#FF896B", "#4B2D25", "#403E36"] },
    P: { name: "P · Graphite & Lilac", light: ["#F3F3F6", "#FFFFFF", "#24232C", "#696775", "#6754B8", "#EBE6FA", "#DEDEE7"], dark: ["#111115", "#1E1D25", "#F4F0FC", "#B1ACBF", "#C1B0FF", "#332C4D", "#35323F"] },
    Q: { name: "Q · Petrol Blue & Amber", light: ["#EDF2F3", "#FFFFFF", "#17343E", "#5C7077", "#236476", "#DFEDEF", "#D3DEE1"], dark: ["#101C23", "#192D36", "#F0F6F7", "#A4BCC5", "#70C5D8", "#26434E", "#344B55"] },
    R: { name: "R · Porcelain / Neon", light: ["#F4F6FA", "#FFFFFF", "#222D41", "#64748B", "#345CCA", "#DFE8FA", "#DCE2EB"], dark: ["#101112", "#202223", "#F4F7EF", "#ABB4A4", "#C9F677", "#35452A", "#353B32"] },
    S: { name: "S · Gallery / Midnight", light: ["#F8F5EF", "#FFFFFF", "#292622", "#746B60", "#A34F33", "#F3E3D9", "#E5DED3"], dark: ["#0A1425", "#17263D", "#E8F1FF", "#A2B4CE", "#8CACF8", "#263B60", "#34455F"] },
    T: { name: "T · Mineral / Aurora", light: ["#F1F2F4", "#FFFFFF", "#24282F", "#606873", "#465C70", "#DFE5EA", "#DCE0E5"], dark: ["#101520", "#1C2636", "#F0F4FC", "#A6B5C9", "#8CE7CE", "#293B52", "#344155"] }
  };
  const select = document.querySelector("#palette-select");
  if (!select) return;
  for (const [key, palette] of Object.entries(palettes)) {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = palette.name;
    select.append(option);
  }
  const storageKey = "college-town-home-sales-design-preview-palette";
  let selected = "base";
  try { selected = localStorage.getItem(storageKey) || "base"; } catch {}
  if (!palettes[selected]) selected = "base";
  const apply = (key, persist = false) => {
    selected = palettes[key] ? key : "base";
    const root = document.documentElement;
    const values = palettes[selected][root.dataset.theme === "dark" ? "dark" : "light"];
    ["background", "surface", "ink", "muted", "accent", "wash", "line"].forEach((token, i) => {
      root.style.setProperty("--palette-" + token, values[i]);
    });
    const mode = root.dataset.theme === "dark" ? "dark" : "light";
    const palette = palettes[selected];
    const dataAccent = palette.dataAccent?.[mode] || values[4];
    const controlAccent = palette.controlAccent?.[mode] || values[4];
    root.style.setProperty("--data-accent", dataAccent);
    root.style.setProperty("--control-accent", controlAccent);
    root.style.setProperty("--map-selected", dataAccent);
    root.style.setProperty("--map-selected-line", values[2]);
    if (selected === "K1" || selected === "K2") {
      const chartNeutral = mode === "dark" ? "#888278" : "#827C72";
      const positiveBar = selected === "K1" && mode === "light" ? "#DCCDB3" : chartNeutral;
      root.style.setProperty("--bar", positiveBar);
      root.style.setProperty("--neutral-fill", chartNeutral);
    } else {
      root.style.removeProperty("--bar");
      root.style.removeProperty("--neutral-fill");
    }
    root.dataset.palette = selected;
    select.value = selected;
    window.updateMapTheme?.();
    if (persist) { try { localStorage.setItem(storageKey, selected); } catch {} }
  };
  select.addEventListener("change", () => apply(select.value, true));
  apply(selected);
  // The existing toggle sets data-theme first; this later listener updates just the palette tokens.
  document.querySelector("#theme-toggle")?.addEventListener("click", () => apply(selected));
})();
