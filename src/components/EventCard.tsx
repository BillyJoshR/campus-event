import { Link } from "react-router-dom";
import type { EventItem } from "../types/event";
import { formatDate } from "../utils/formatDate";

type Props = {
  event: EventItem;
};

function EventCard({ event }: Props) {
  return (
    <article className="card event-card">
      <span className="tag">{event.category}</span>
      <h3>{event.title}</h3>
      <p className="muted">
        {formatDate(event.date)} · {event.venue}
      </p>
      <p className="clamp">{event.description}</p>
      <div className="card-footer">
        <span className="muted small">{event.capacity} seats</span>
        <Link to={`/events/${event.id}`} className="btn btn-small">
          View details
        </Link>
      </div>
    </article>
  );
}

export default EventCard;
