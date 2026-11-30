import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import StatusMessage from "../components/StatusMessage";
import { useAuth } from "../context/useAuth";
import { cancelRegistration, getMyRegistrations } from "../services/registrationService";
import type { Registration } from "../types/registration";
import { formatDate } from "../utils/formatDate";

type Status = { type: "success" | "error"; text: string } | null;

function MyRegistrations() {
  const { user } = useAuth();
  const uid = user?.uid;

  const [items, setItems] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState<Status>(null);

  useEffect(() => {
    if (!uid) return;
    let active = true;
    getMyRegistrations(uid)
      .then((list) => {
        if (active) {
          setItems([...list].sort((a, b) => a.eventDate.localeCompare(b.eventDate)));
        }
      })
      .catch(() => {
        if (active) setStatus({ type: "error", text: "Failed to load your registrations." });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [uid]);

  async function handleCancel(reg: Registration) {
    if (!window.confirm(`Cancel your registration for "${reg.eventTitle}"?`)) return;
    try {
      await cancelRegistration(reg.id);
      setItems((prev) => prev.filter((r) => r.id !== reg.id));
      setStatus({ type: "success", text: "Registration cancelled." });
    } catch {
      setStatus({ type: "error", text: "Could not cancel. Please try again." });
    }
  }

  return (
    <div>
      <h1>My Registrations</h1>
      <p className="muted">The events you signed up for.</p>

      {status && (
        <StatusMessage type={status.type} onClose={() => setStatus(null)}>
          {status.text}
        </StatusMessage>
      )}

      {loading && <Loader text="Loading your registrations..." />}

      {!loading && items.length === 0 && (
        <div className="empty">
          <p>You haven't registered for any events yet.</p>
          <Link to="/events" className="btn btn-small">
            Browse events
          </Link>
        </div>
      )}

      {items.map((reg) => (
        <div key={reg.id} className="card reg-item">
          <div>
            <h3>{reg.eventTitle}</h3>
            <p className="muted">{formatDate(reg.eventDate)}</p>
          </div>
          <div className="btn-row">
            <Link to={`/events/${reg.eventId}`} className="btn btn-outline btn-small">
              View event
            </Link>
            <button
              type="button"
              className="btn btn-danger btn-small"
              onClick={() => handleCancel(reg)}
            >
              Cancel
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default MyRegistrations;
