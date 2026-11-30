import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EventCard from "../components/EventCard";
import Loader from "../components/Loader";
import StatusMessage from "../components/StatusMessage";
import { useAuth } from "../context/useAuth";
import { getEvents } from "../services/eventService";
import type { EventItem } from "../types/event";
import { todayISO } from "../utils/formatDate";

function Home() {
  const { user } = useAuth();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getEvents()
      .then((data) => {
        if (active) setEvents(data);
      })
      .catch(() => {
        if (active) setError("Could not load upcoming events.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const upcoming = events.filter((e) => e.date >= todayISO()).slice(0, 3);

  return (
    <div>
      <section className="hero">
        <h1>
          Find what's happening <span className="highlight">on campus</span>
        </h1>
        <p>
          Browse school events, check the details, and sign up in a few clicks.
          No more missing announcements in the group chat.
        </p>
        <div className="btn-row">
          <Link to="/events" className="btn">
            Browse events
          </Link>
          {!user && (
            <Link to="/login" className="btn btn-outline">
              Log in or sign up
            </Link>
          )}
        </div>
      </section>

      <div className="section-head">
        <h2>Upcoming events</h2>
        <Link to="/events">See all</Link>
      </div>

      {loading && <Loader text="Loading upcoming events..." />}
      {error && <StatusMessage type="error">{error}</StatusMessage>}
      {!loading && !error && upcoming.length === 0 && (
        <div className="empty">No upcoming events yet. Check back soon!</div>
      )}
      <div className="grid">
        {upcoming.map((e) => (
          <EventCard key={e.id} event={e} />
        ))}
      </div>

      <div className="section-head">
        <h2>How it works</h2>
      </div>
      <div className="steps">
        <div className="card">
          <span className="step-number">1</span>
          <h3>Browse</h3>
          <p className="muted">Search and filter events by title, venue, or category.</p>
        </div>
        <div className="card">
          <span className="step-number">2</span>
          <h3>Log in</h3>
          <p className="muted">Make a free account so we know who is joining.</p>
        </div>
        <div className="card">
          <span className="step-number">3</span>
          <h3>Register</h3>
          <p className="muted">Sign up for an event and see it under My Registrations.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
