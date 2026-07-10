export default function TabBar({ tabs, active, onSelect }) {
  return (
    <nav
      style={{
        display: "flex",
        background: "white",
        padding: "0 24px",
        //borderBottom: "1px solid rgba(255,255,255,0.07)",
        overflowX: "auto",
      }}
    >
      {tabs.map((tab) => {
        const isActive = active === tab;
        return (
          <button
            key={tab}
            onClick={() => onSelect(tab)}
            onMouseEnter={(e) => {
              e.target.style.background = "#f0fdf4";
              e.target.style.color = "#059669";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "none";
              e.target.style.color = active === tab ? "#10b981" : "#000000";
            }}
            style={{
              padding: "14px 18px",
              background: "none",
              border: "none",
              borderBottom: isActive
                ? "3px solid var(--green-mid)"
                : "3px solid transparent",
              color: isActive ? "var(--green-dark)" : "var(--grey-800)",
              fontWeight: isActive ? "600" : "400",
              fontSize: "13px",
              cursor: "pointer",
              //whiteSpace: "nowrap",
              transition: "color 0.15s",
            }}
          >
            {tab}
          </button>
        );
      })}
    </nav>
  );
}
