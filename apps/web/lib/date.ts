const formatter = new Intl.DateTimeFormat("ja-JP", {
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit"
});

/**
 * Format ISO timestamp for UI display.
 */
export function formatDate(value: string | Date | null | undefined): string {
  if (!value) {
    return "未設定";
  }

  const date = typeof value === "string" ? new Date(value) : value;

  if (Number.isNaN(date.getTime())) {
    return "未設定";
  }

  return formatter.format(date);
}
