import { Link } from "react-router-dom";
import type { EventItem } from "../types/event";
import { getOrganizerLogo } from "../data/organizers";
import { formatTime, todayISO } from "../utils/formatDate";

type Props = {
  event: EventItem;
};

// event.date is an ISO string (YYYY-MM-DD). Build a local date so the day
// does not shift by timezone.
function dateParts(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return { day: "-", month: "" };
  const date = new Date(y, m - 1, d);
  return {
    day: String(d),
    month: date.toLocaleDateString("en-US", { month: "short" }),
  };
}

function EventCard({ event }: Props) {
  const { day, month } = dateParts(event.date);
  const isPast = event.date < todayISO();
  const logo = getOrganizerLogo(event.organizer);

  return (
    <article className="card event-card">
      <div className="shot-wrap">
        {event.imageUrl ? (
          <div className="shot">
            <img
              src={event.imageUrl}
              alt={`Poster for ${event.title}`}
              loading="lazy"
            />
          </div>
        ) : (
          <div className="shot shot-empty" aria-hidden="true" />
        )}
        <time className="date-block" dateTime={event.date}>
          <span className="date-day">{day}</span>
          <span className="date-month">{month}</span>
        </time>
      </div>

      <div className="event-body">
        <div className="tag-row">
          <span className="tag">{event.category}</span>
          {isPast && <span className="tag tag-past">Past</span>}
        </div>
        <h3>{event.title}</h3>
        <p className="meta-line">
          {event.time ? `${formatTime(event.time)} · ` : ""}
          {event.venue}
        </p>
        <p className="clamp">{event.description}</p>
        <p className="muted small seats">{event.capacity} seats</p>

        <div className="card-footer">
          {event.organizer ? (
            <div className="org">
              {logo && <img src={logo} alt="" />}
              <span>{event.organizer}</span>
            </div>
          ) : (
            <span />
          )}
          <Link to={`/events/${event.id}`} className="btn btn-small">
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default EventCard;