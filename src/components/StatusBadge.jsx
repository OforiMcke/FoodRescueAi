const STATUS_STYLES = {
  PREDICTED: { bg: "var(--status-predicted)", color: "#854d0e" },
  CONFIRMED: { bg: "var(--status-confirmed)", color: "#065f46" },
  MATCHED: { bg: "var(--status-matched)", color: "#1e40af" },
  PICKED_UP: { bg: "var(--status-picked-up)", color: "#5b21b6" },
  EN_ROUTE: { bg: "var(--status-en-route)", color: "#9d174d" },
  DELIVERED: { bg: "var(--status-delivered)", color: "#14532d" },
  CANCELLED: { bg: "var(--status-cancelled)", color: "#991b1b" },
  SPOILED: { bg: "var(--status-spoiled)", color: "#92400e" },
};

export default function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || { bg: "#e5e7eb", color: "#374151" };

  return (
    <span
      style={{
        display: "inline-block",
        padding: "3px 10px",
        borderRadius: "999px",
        fontSize: "11px",
        fontWeight: "600",
        letterSpacing: "0.04em",
        textTransform: "uppercase",
        background: style.bg,
        color: style.color,
      }}
    >
      {status}
    </span>
  );
}
