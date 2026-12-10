
import { useEffect } from "react";
import "./Toast.css";

export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      onClose();
    }, 3500);

    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  const icons = {
    success: "✓",
    error: "✕",
    warning: "!",
  };

  return (
    <div
      className={`toast-panel toast-${toast.type}`}
      role="status"
      aria-live="polite"
    >
      <span className="toast-icon">
        {icons[toast.type] || "✓"}
      </span>

      <div className="toast-content">
        <strong>
          {toast.type === "success"
            ? "Success"
            : toast.type === "error"
            ? "Error"
            : "Notice"}
        </strong>
        <p>{toast.message}</p>
      </div>

      <button
        className="toast-close"
        onClick={onClose}
        aria-label="Close notification"
      >
        ×
      </button>
    </div>
  );
}
