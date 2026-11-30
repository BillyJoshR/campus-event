import { useEffect, useState } from "react";
import EventForm from "../components/EventForm";
import {
  createEvent,
  deleteEvent,
  getEvents,
  updateEvent,
} from "../services/eventService";
import type { EventInput, EventItem } from "../types/event";

type Status = { type: "success" | "error"; text: string } | null;

function Admin() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<EventItem | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [status, setStatus] = useState<Status>(null);

  async function load() {
    try {
      setEvents(await getEvents());
    } catch {
      setStatus({ type: "error", text: "Failed to load events." });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSave(data: EventInput) {
    try {
      if (editing) {
        await updateEvent(editing.id, data);
        setStatus({ type: "success", text: "Event updated." });
      } else {
        await createEvent(data);
        setStatus({ type: "success", text: "Event created." });
      }
      setEditing(null);
      setFormKey((k) => k + 1);
      await load();
    } catch {
      setStatus({ type: "error", text: "Could not save the event. Try again." });
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Delete this event?")) return;
    try {
      await deleteEvent(id);
      setStatus({ type: "success", text: "Event deleted." });
      await load();
    } catch {
      setStatus({ type: "error", text: "Could not delete the event." });
    }
  }

  function startEdit(event: EventItem) {
    setEditing(event);
    setFormKey((k) => k + 1);
  }

  function cancelEdit() {
    setEditing(null);
    setFormKey((k) => k + 1);
  }

  return (
    <div>
      <h1>Admin</h1>

      {status && <p role="status">{status.text}</p>}

      <h2>{editing ? "Edit event" : "Add event"}</h2>
      <EventForm
        key={formKey}
        initialValues={
          editing
            ? {
                title: editing.title,
                description: editing.description,
                category: editing.category,
                date: editing.date,
                venue: editing.venue,
                capacity: editing.capacity,
              }
            : undefined
        }
        onSubmit={handleSave}
        onCancel={editing ? cancelEdit : undefined}
        submitLabel={editing ? "Update event" : "Create event"}
      />

      <h2>All events</h2>
      {loading && <p>Loading...</p>}
      {!loading && events.length === 0 && <p>No events yet.</p>}
      <ul>
        {events.map((e) => (
          <li key={e.id}>
            {e.title} — {e.date} @ {e.venue} ({e.capacity} seats){" "}
            <button onClick={() => startEdit(e)}>Edit</button>{" "}
            <button onClick={() => handleDelete(e.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Admin;