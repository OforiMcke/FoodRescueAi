import { useState } from "react";
import engine from "../../core/engine.js";

export default function EventLog() {
  const [filter, setFilter] = useState("ALL");
  const allEvents = engine.getEventLog();

  const eventTypes = ["ALL", ...new Set(allEvents.map((e) => e.type))];

  const filtered =
    filter === "ALL" ? allEvents : allEvents.filter((e) => e.type === filter);

  const displayed = [...filtered].reverse();

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-2 items-center">
          <span className="text-muted" style={{ fontSize: "12px" }}>
            Filter:
          </span>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={{ width: "auto", minWidth: "200px" }}
          >
            {eventTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="card">
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Type</th>
                <th>Entity ID</th>
                <th>Payload</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {displayed.length === 0 ? (
                <tr>
                  <td colSpan={5}>
                    <div className="empty-state">No events recorded yet.</div>
                  </td>
                </tr>
              ) : (
                displayed.map((ev) => (
                  <tr key={ev.id}>
                    <td
                      className="text-mono"
                      style={{ color: "var(--grey-400)" }}
                    >
                      {ev.id}
                    </td>
                    <td
                      className="text-mono"
                      style={{ color: "var(--grey-800)", fontSize: "11px" }}
                    >
                      {ev.type}
                    </td>
                    <td className="text-mono">{ev.payload?.entityId ?? "—"}</td>
                    <td>
                      <span
                        className="text-mono"
                        style={{
                          display: "block",
                          maxWidth: "300px",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          color: "var(--grey-600)",
                          fontSize: "11px",
                        }}
                      >
                        {JSON.stringify(ev.payload)}
                      </span>
                    </td>
                    <td
                      className="text-muted"
                      style={{ fontSize: "12px", whiteSpace: "nowrap" }}
                    >
                      {ev.timestamp.slice(0, 19).replace("T", " ")}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
