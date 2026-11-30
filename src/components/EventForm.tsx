import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { EventInput } from "../types/event";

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

    setSubmitting(true);
    await onSubmit(values);
    setSubmitting(false);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="title">Title</label>
        <input id="title" name="title" value={values.title} onChange={handleChange} aria-invalid={!!errors.title} />
        {errors.title && <p role="alert">{errors.title}</p>}
      </div>

      <div>
        <label htmlFor="description">Description</label>
        <textarea id="description" name="description" value={values.description} onChange={handleChange} aria-invalid={!!errors.description} />
        {errors.description && <p role="alert">{errors.description}</p>}
      </div>

      <div>
        <label htmlFor="category">Category</label>
        <input id="category" name="category" value={values.category} onChange={handleChange} aria-invalid={!!errors.category} />
        {errors.category && <p role="alert">{errors.category}</p>}
      </div>

      <div>
        <label htmlFor="date">Date</label>
        <input id="date" name="date" type="date" value={values.date} onChange={handleChange} aria-invalid={!!errors.date} />
        {errors.date && <p role="alert">{errors.date}</p>}
      </div>

      <div>
        <label htmlFor="venue">Venue</label>
        <input id="venue" name="venue" value={values.venue} onChange={handleChange} aria-invalid={!!errors.venue} />
        {errors.venue && <p role="alert">{errors.venue}</p>}
      </div>

      <div>
        <label htmlFor="capacity">Capacity</label>
        <input id="capacity" name="capacity" type="number" value={values.capacity || ""} onChange={handleChange} aria-invalid={!!errors.capacity} />
        {errors.capacity && <p role="alert">{errors.capacity}</p>}
      </div>

      <button type="submit" disabled={submitting}>
        {submitting ? "Saving..." : submitLabel}
      </button>
      {onCancel && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default EventForm;