import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";
import { db } from "./firebase";
import type { Registration, RegistrationInput } from "../types/registration";

const registrationsRef = collection(db, "registrations");

// One registration per user per event: the document id is built from both ids,
// so registering twice for the same event is not possible.
export function registrationId(eventId: string, userId: string): string {
  return `${eventId}_${userId}`;
}

// CREATE
export async function registerForEvent(data: RegistrationInput): Promise<void> {
  const id = registrationId(data.eventId, data.userId);
  await setDoc(doc(db, "registrations", id), {
    ...data,
    createdAt: serverTimestamp(),
  });
}

// READ (only this user's registrations)
export async function getMyRegistrations(userId: string): Promise<Registration[]> {
  const snap = await getDocs(query(registrationsRef, where("userId", "==", userId)));
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as RegistrationInput) }));
}

// DELETE
export async function cancelRegistration(id: string): Promise<void> {
  await deleteDoc(doc(db, "registrations", id));
}
