import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "./firebase";
import type { EventInput, EventItem } from "../types/event";

const eventsRef = collection(db, "events");

// CREATE
export async function createEvent(data: EventInput): Promise<void> {
  await addDoc(eventsRef, { ...data, createdAt: serverTimestamp() });
}

// READ (all)
export async function getEvents(): Promise<EventItem[]> {
  const snap = await getDocs(query(eventsRef, orderBy("date")));
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as EventInput) }));
}

// READ (one)
export async function getEventById(id: string): Promise<EventItem | null> {
  const snap = await getDoc(doc(db, "events", id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...(snap.data() as EventInput) };
}

// UPDATE
export async function updateEvent(id: string, data: Partial<EventInput>): Promise<void> {
  await updateDoc(doc(db, "events", id), data);
}

// DELETE
export async function deleteEvent(id: string): Promise<void> {
  await deleteDoc(doc(db, "events", id));
}