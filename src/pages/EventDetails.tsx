import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Loader from "../components/Loader";
import StatusMessage from "../components/StatusMessage";
import { useAuth } from "../context/useAuth";
import { getEventById } from "../services/eventService";
import {
  cancelRegistration,
  getMyRegistrations,
  registerForEvent,
  registrationId,
} from "../services/registrationService";
import type { EventItem } from "../types/event";
import type { Registration } from "../types/registration";
import { getOrganizerLogo } from "../data/organizers";
import { formatDate, formatTime, todayISO } from "../utils/formatDate";

type Status = { type: "success" | "error"; text: string } | null;

function EventDetails() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const uid = user?.uid;

  const [event, setEvent] = useState<EventItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [myReg, setMyReg] = useState<Registration | null>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<Status>(null);

  // Load the event
  useEffect(() => {
    if (!id) return;
    let active = true;
    getEventById(id)
      .then((data) => {
        if (active) setEvent(data);
      })
      .catch(() => {
        if (active) setError("Could not load this event.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  // Check if the logged-in user is already registered
  useEffect(() => {
    if (!uid || !id) return;
    let active = true;
    getMyRegistrations(uid)
      .then((list) => {
        if (active) setMyReg(list.find((r) => r.eventId === id) ?? null);
      })
      .catch(() => {
        // If this check fails, the register button still works
      });
    return () => {
      active = false;
    };
  }, [uid, id]);

  const registration = uid ? myReg : null;

  async function handleRegister() {
    if (!user || !event) return;
    const data = {
      eventId: event.id,
      userId: user.uid,
      userName: user.displayName ?? "",
      userEmail: user.email ?? "",
      eventTitle: event.title,
      eventDate: event.date,
    };
    try {
      setBusy(true);
      setStatus(null);
      await registerForEvent(data);
      setMyReg({ id: registrationId(event.id, user.uid), ...data });
      setStatus({ type: "success", text: "You are registered for this event." });
    } catch {
      setStatus({
        type: "error",
        text: "Could not register. You may already be registered, or you are offline.",
      });
    } finally {
      setBusy(false);
    }
  }

  async function handleCancel() {
    if (!registration) return;
    if (!window.confirm("Cancel your registration for this event?")) return;
    try {
      setBusy(true);
      setStatus(null);
      await cancelRegistration(registration.id);
      setMyReg(null);
      setStatus({ type: "success", text: "Your registration was cancelled." });
    } catch {
      setStatus({ type: "error", text: "Could not cancel. Please try again." });
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <Loader text="Loading event..." />;
  if (error) return <StatusMessage type="error">{error}</StatusMessage>;
  if (!event) {
    return (
      <div className="empty">
        <p>We couldn't find that event. It may have been removed.</p>
        <Link to="/events" className="btn btn-outline btn-small">
          Back to events
        </Link>
      </div>
    );
  }

  const isPast = event.date < todayISO();
  const logo = getOrganizerLogo(event.organizer);

  return (
    <div>
      <p>
        <Link to="/events">← Back to events</Link>
      </p>

      <article className="card">
        {event.imageUrl && (
          <img
            className="details-banner"
            src={event.imageUrl}
            alt={`Poster for ${event.title}`}
          />
        )}
        <span className="tag">{event.category}</span>
        <h1>{event.title}</h1>

        <div className="details-meta">
          <div>
            <span className="meta-label">Date</span>
            <span className="meta-value">{formatDate(event.date)}</span>
          </div>
          {event.time && (
            <div>
              <span className="meta-label">Time</span>
              <span className="meta-value">{formatTime(event.time)}</span>
            </div>
          )}
          <div>
            <span className="meta-label">Venue</span>
            <span className="meta-value">{event.venue}</span>
          </div>
          {event.organizer && (
            <div>
              <span className="meta-label">Organizer</span>
              <span className="meta-value org">
                {logo && <img src={logo} alt="" />}
                {event.organizer}
              </span>
            </div>
          )}
          <div>
            <span className="meta-label">Capacity</span>
            <span className="meta-value">{event.capacity} seats</span>
          </div>
        </div>

        <p>{event.description}</p>

        <div className="action-box">
          {status && (
            <StatusMessage type={status.type} onClose={() => setStatus(null)}>
              {status.text}
            </StatusMessage>
          )}

          {!user && (
            <p>
              Want to join? <Link to="/login">Log in</Link> to register for this event.
            </p>
          )}

          {user && registration && (
            <div className="btn-row">
              <span className="tag">You're registered</span>
              <button
                type="button"
                className="btn btn-danger btn-small"
                onClick={handleCancel}
                disabled={busy}
              >
                {busy ? "Please wait..." : "Cancel registration"}
              </button>
            </div>
          )}

          {user && !registration && isPast && (
            <p className="muted">This event has already passed, so registration is closed.</p>
          )}

          {user && !registration && !isPast && (
            <button type="button" className="btn" onClick={handleRegister} disabled={busy}>
              {busy ? "Registering..." : "Register for this event"}
            </button>
          )}
        </div>
      </article>
    </div>
  );
}

export default EventDetails;
