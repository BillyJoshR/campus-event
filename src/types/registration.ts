export type Registration = {
  id: string;
  eventId: string;
  userId: string;
  userName: string;
  userEmail: string;
  eventTitle: string;
  eventDate: string;
};

export type RegistrationInput = Omit<Registration, "id">;
