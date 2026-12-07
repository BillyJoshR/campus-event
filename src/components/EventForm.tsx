import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { EventInput } from "../types/event";
import { organizers } from "../data/organizers";

type Props = {
  initialValues?: EventInput;
  onSubmit: (data: EventInput) => Promise<void>;
  onCancel?: () => void;
  submitLabel?: string;
};

type Errors = Partial<Record<keyof EventInput, string>>;

const emptyForm: EventInput = {
  title: "",
  description: "",
  category: "",
  date: "",
  venue: "",
  capacity: 0,
  imageUrl: "",
  organizer: "",
  time: "",
};

function validate(v: EventInput): Errors {
  const errors: Errors = {};
  if (!v.title.trim()) errors.title = "Title is required.";
  if (!v.description.trim()) errors.description = "Description is required.";
  if (!v.category.trim()) errors.category = "Category is required.";
  if (!v.date) errors.date = "Date is required.";
  if (!v.venue.trim()) errors.venue = "Venue is required.";
  if (!Number.isFinite(v.capacity) || v.capacity < 1) {
    errors.capacity = "Capacity must be at least 1.";
  }
  const img = (v.imageUrl ?? "").trim();
  if (img && !/^(https?:\/\/|\/)/.test(img)) {
    errors.imageUrl =
      "Use a full link (https://...) or a path like /posters/name.jpg.";
  }
  return errors;
}

function EventForm({
  initialValues = emptyForm,
  onSubmit,
  onCancel,
  submitLabel = "Save event",
}: Props) {
  const [values, setValues] = useState<EventInput>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: name === "capacity" ? Number(value) : value,
    }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    try {
      setSubmitting(true);
      await onSubmit(values);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          value={values.title}
          onChange={handleChange}
          aria-invalid={!!errors.title}
        />
        {errors.title && <p className="field-error">{errors.title}</p>}
      </div>

      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={values.description}
          onChange={handleChange}
          aria-invalid={!!errors.description}
        />
        {errors.description && <p className="field-error">{errors.description}</p>}
      </div>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="category">Category</label>
          <input
            id="category"
            name="category"
            placeholder="e.g. Sports"
            value={values.category}
            onChange={handleChange}
            aria-invalid={!!errors.category}
          />
          {errors.category && <p className="field-error">{errors.category}</p>}
        </div>

        <div className="field">
          <label htmlFor="date">Date</label>
          <input
            id="date"
            name="date"
            type="date"
            value={values.date}
            onChange={handleChange}
            aria-invalid={!!errors.date}
          />
          {errors.date && <p className="field-error">{errors.date}</p>}
        </div>

        <div className="field">
          <label htmlFor="venue">Venue</label>
          <input
            id="venue"
            name="venue"
            value={values.venue}
            onChange={handleChange}
            aria-invalid={!!errors.venue}
          />
          {errors.venue && <p className="field-error">{errors.venue}</p>}
        </div>

        <div className="field">
          <label htmlFor="capacity">Capacity</label>
          <input
            id="capacity"
            name="capacity"
            type="number"
            min="1"
            value={values.capacity || ""}
            onChange={handleChange}
            aria-invalid={!!errors.capacity}
          />
          {errors.capacity && <p className="field-error">{errors.capacity}</p>}
        </div>
      </div>

      <div className="form-grid form-grid-even">
        <div className="field">
          <label htmlFor="time">Time (optional)</label>
          <input
            id="time"
            name="time"
            type="time"
            value={values.time ?? ""}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="organizer">Organizer (optional)</label>
          <input
            id="organizer"
            name="organizer"
            list="organizer-options"
            placeholder="e.g. Computing Society"
            value={values.organizer ?? ""}
            onChange={handleChange}
          />
          <datalist id="organizer-options">
            {Object.keys(organizers).map((name) => (
              <option key={name} value={name} />
            ))}
          </datalist>
        </div>
      </div>

      <div className="field form-row-gap">
        <label htmlFor="imageUrl">Poster image link (optional)</label>
        <input
          id="imageUrl"
          name="imageUrl"
          placeholder="/posters/fita-2026.jpg"
          value={values.imageUrl ?? ""}
          onChange={handleChange}
          aria-invalid={!!errors.imageUrl}
        />
        {errors.imageUrl && <p className="field-error">{errors.imageUrl}</p>}
      </div>

      <div className="btn-row">
        <button type="submit" className="btn" disabled={submitting}>
          {submitting ? "Saving..." : submitLabel}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-outline" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default EventForm;