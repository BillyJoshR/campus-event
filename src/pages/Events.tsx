
import { useEffect, useState } from "react";
import { createEvent, getEvents } from "../services/eventService";
import type { EventItem } from "../types/event";


function Events() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    try {
      setLoading(true);
      setEvents(await getEvents());
    } catch {
      setError("Failed to load events.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  // TEMPORARY: remove once the Admin form exists
  async function addSample() {
    console.log("clicked");
    try{
    await createEvent({
      title: "Tech Fest",
      description: "Annual campus tech event",
      category: "Technology",
      date: "2026-12-05",
      venue: "Main Hall",
      capacity: 100,
    });
    load();
  }
  catch (error) {
    console.error("Error adding sample event:", error);
  }
}


  if (loading) return <p>Loading events...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Events</h1>
      <button onClick={addSample}>Add sample event</button>
      {events.length === 0 && <p>No events yet.</p>}
      <ul>
        {events.map((e) => (
          <li key={e.id}>
            {e.title} — {e.date} @ {e.venue}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Events;