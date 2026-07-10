// src/components/Modal.jsx

export default function Modal({ title, onClose, children }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <div
        className="card"
        style={{ width: "460px", maxWidth: "95vw", position: "relative" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h3 style={{ fontSize: "16px" }}>{title}</h3>
          <button
            className="btn-ghost btn-sm"
            onClick={onClose}
            style={{ fontSize: "18px", lineHeight: 1, padding: "2px 8px" }}
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
