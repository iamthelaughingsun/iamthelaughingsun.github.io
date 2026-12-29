export function useAccent() {
  const accent = ref(""),
    original = ref("");
  onMounted(() => {
    original.value = getComputedStyle(document.documentElement)
      .getPropertyValue("--accent")
      .trim();
    accent.value = original.value;
    try {
      const saved =
        localStorage.getItem("snrsui-accent") ??
        localStorage.getItem("lowco-accent");
      if (saved && /^#[0-9a-f]{6}$/i.test(saved)) accent.value = saved;
    } catch {}
  });
  watch(accent, (color) => {
    document.documentElement.style.setProperty("--accent", color);
    try {
      localStorage.setItem("snrsui-accent", color);
    } catch {}
  });
  return { accent, original };
}
