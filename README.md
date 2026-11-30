# Campus Events

A campus event management web app built for the Frontend Development course at Sorsogon State University (College of Information and Communication Technology, Bulan Campus).

Students can browse events, see the details, and register. Admins can create, edit, and delete events.

**Live site:** _paste your Vercel link here_

## Group members

- Esparago, Faye (Project Leader / System Analyst)
- Hina, Daniella (Technical Writer)
- Oseo, Billy Josh  R. (Frontend Developer)
- Lacra, Christian Nhel (Frontend Developer)

## Features

- Sign up, log in, and log out (Firebase Authentication)
- Browse events with search and category filter
- Event details page
- Register for an event and cancel a registration
- My Registrations page
- Admin page to create, edit, and delete events (admin only)
- Form validation with error, success, and loading messages
- Responsive layout for desktop, tablet, and mobile

## Tech stack

- React 19 with TypeScript, built with Vite
- React Router
- Firebase Authentication and Cloud Firestore
- HTML5, CSS3, JavaScript ES6+
- Git and GitHub for collaboration, Vercel for deployment

## Run it on your computer

1. Install [Node.js](https://nodejs.org) (version 20 or newer).
2. Clone the repo and install the packages:

   ```bash
   git clone <repo-url>
   cd campus-event
   npm install
   ```

3. Create a file named `.env.local` in the project root and fill in your Firebase values (Firebase console, Project settings, Your apps):

   ```
   VITE_FIREBASE_API_KEY=
   VITE_FIREBASE_AUTH_DOMAIN=
   VITE_FIREBASE_PROJECT_ID=
   VITE_FIREBASE_STORAGE_BUCKET=
   VITE_FIREBASE_MESSAGING_SENDER_ID=
   VITE_FIREBASE_APP_ID=
   ```

4. Start the dev server:

   ```bash
   npm run dev
   ```

   Then open the address it prints (usually http://localhost:5173).

## Firebase setup

1. Create a Firebase project and add a web app.
2. Enable **Authentication** with the Email/Password sign-in method.
3. Create a **Firestore Database**.
4. Copy the rules from `firestore.rules` into Firestore, Rules, and publish them.
5. To make someone an admin: sign up in the app, then open Firestore, `users`, that person's document, and change `role` from `student` to `admin`.

## Deploying to Vercel

1. Push the code to GitHub.
2. In Vercel, choose **Add New Project** and import the repo. The Vite preset is detected automatically.
3. Under **Environment Variables**, add the six `VITE_FIREBASE_...` values.
4. Click **Deploy**. The `vercel.json` file makes page links like `/events` work after a refresh.

## Folder structure

```
src/
  components/   Navbar, Footer, EventCard, EventForm, SearchFilterBar,
                ProtectedRoute, Loader, StatusMessage
  context/      Auth context, provider, and the useAuth hook
  pages/        Home, Events, EventDetails, MyRegistrations, Admin, Login, NotFound
  services/     firebase.ts, eventService.ts, registrationService.ts
  types/        TypeScript types
  utils/        Date helpers
```

## Known limitations

- Event capacity is shown but not enforced; the app does not stop registrations when an event is full.
- Admin accounts are made by changing a role in the Firebase console.
