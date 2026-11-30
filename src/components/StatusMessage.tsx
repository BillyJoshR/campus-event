import type { ReactNode } from "react";

type Props = {
  type: "success" | "error" | "info";
  children: ReactNode;
  onClose?: () => void;
};

function StatusMessage({ type, children, onClose }: Props) {
  return (
    <div
      className={`status status-${type}`}
      role={type === "error" ? "alert" : "status"}
    >
      <span>{children}</span>
      {onClose && (
        <button
          type="button"
          className="status-close"
          onClick={onClose}
          aria-label="Dismiss message"
        >
          ×
        </button>
      )}
    </div>
  );
}

export default StatusMessage;
