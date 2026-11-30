import { useEffect, useState } from "react";
import EventCard from "../components/EventCard";
import Loader from "../components/Loader";
import SearchFilterBar from "../components/SearchFilterBar";
import StatusMessage from "../components/StatusMessage";
import { getEvents } from "../services/eventService";
import type { EventItem } from "../types/event";

function Events() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    let active = true;
    getEvents()
      .then((data) => {
        if (active) setEvents(data);
      })
      .catch(() => {
        if (active) setError("Failed to load events. Please try again.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const categories = Array.from(new Set(events.map((e) => e.category))).sort();

  const term = search.trim().toLowerCase();
  const filtered = events.filter((e) => {
    const matchesCategory = !category || e.category === category;
    const matchesSearch =
      !term ||
      e.title.toLowerCase().includes(term) ||
      e.venue.toLowerCase().includes(term) ||
      e.description.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });

  function clearFilters() {
    setSearch("");
    setCategory("");
  }

  return (
    <div>
      <h1>Events</h1>
      <p className="muted">Find an event and click for the full details.</p>

      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        categories={categories}
      />

      {loading && <Loader text="Loading events..." />}
      {error && <StatusMessage type="error">{error}</StatusMessage>}

      {!loading && !error && (
        <>
          <p className="muted small">
            Showing {filtered.length} of {events.length} events
          </p>

          {filtered.length === 0 ? (
            <div className="empty">
              <p>No events match your search.</p>
              {(search || category) && (
                <button type="button" className="btn btn-outline btn-small" onClick={clearFilters}>
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <div className="grid">
              {filtered.map((e) => (
                <EventCard key={e.id} event={e} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Events;
