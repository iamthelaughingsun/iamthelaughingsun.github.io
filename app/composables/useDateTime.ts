export function useDateTime() {
  // Hydrate from the server's timestamp so SSR and first client render match exactly
  const initial = useState("datetime-initial", () => Date.now());
  const now = ref(new Date(initial.value));

  onMounted(() => {
    now.value = new Date();
    const interval = setInterval(() => {
      now.value = new Date();
    }, 1000);
    onUnmounted(() => clearInterval(interval));
  });

  const date = computed(() =>
    now.value.toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Europe/Moscow",
    }),
  );

  const time = computed(() =>
    now.value.toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZone: "Europe/Moscow",
    }),
  );

  return { date, time };
}
