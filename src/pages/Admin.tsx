import { useEffect, useState } from "react";
import EventForm from "../components/EventForm";
import Loader from "../components/Loader";
import StatusMessage from "../components/StatusMessage";
import {
  createEvent,
  deleteEvent,
  getEvents,
  updateEvent,
} from "../services/eventService";
import type { EventInput, EventItem } from "../types/event";
import { formatDate } from "../utils/formatDate";

type Status = { type: "success" | "error"; text: string } | null;

function Admin() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<EventItem | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [refreshKey, setRefreshKey] = useState(0);
  const [status, setStatus] = useState<Status>(null);

  // Loads the list on first render and again whenever refreshKey changes
  useEffect(() => {
    let active = true;
    getEvents()
      .then((data) => {
        if (active) setEvents(data);
      })
      .catch(() => {
        if (active) setStatus({ type: "error", text: "Failed to load events." });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [refreshKey]);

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
      setRefreshKey((k) => k + 1);
    } catch {
      setStatus({ type: "error", text: "Could not save the event. Please try again." });
    }
  }

  async function handleDelete(event: EventItem) {
    if (!window.confirm(`Delete "${event.title}"?`)) return;
    try {
      await deleteEvent(event.id);
      setStatus({ type: "success", text: "Event deleted." });
      setRefreshKey((k) => k + 1);
    } catch {
      setStatus({ type: "error", text: "Could not delete the event." });
    }
  }

  function startEdit(event: EventItem) {
    setEditing(event);
    setFormKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditing(null);
    setFormKey((k) => k + 1);
  }

  return (
    <div>
      <h1>Admin</h1>
      <p className="muted">Add, edit, or remove campus events.</p>

      {status && (
        <StatusMessage type={status.type} onClose={() => setStatus(null)}>
          {status.text}
        </StatusMessage>
      )}

      <div className="admin-grid">
        <section className="card">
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
                    imageUrl: editing.imageUrl ?? "",
                    organizer: editing.organizer ?? "",
                    time: editing.time ?? "",
                  }
                : undefined
            }
            onSubmit={handleSave}
            onCancel={editing ? cancelEdit : undefined}
            submitLabel={editing ? "Update event" : "Create event"}
          />
        </section>

        <section className="card">
          <h2>All events ({events.length})</h2>
          {loading && <Loader />}
          {!loading && events.length === 0 && <p className="muted">No events yet.</p>}
          {events.length > 0 && (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Date</th>
                    <th>Venue</th>
                    <th>Seats</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.id}>
                      <td>{e.title}</td>
                      <td>{formatDate(e.date)}</td>
                      <td>{e.venue}</td>
                      <td>{e.capacity}</td>
                      <td>
                        <div className="btn-row">
                          <button
                            type="button"
                            className="btn btn-outline btn-small"
                            onClick={() => startEdit(e)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger btn-small"
                            onClick={() => handleDelete(e)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Admin;
