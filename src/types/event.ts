export type EventItem = {
  id: string;
  title: string;
  description: string;
  category: string;
  date: string; // "2026-12-05"
  venue: string;
  capacity: number;
  imageUrl?: string;
  organizer?: string;
};

export type EventInput = Omit<EventItem, "id">;