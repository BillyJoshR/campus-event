import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { FirebaseError } from "firebase/app";
import StatusMessage from "../components/StatusMessage";
import { useAuth } from "../context/useAuth";

function friendlyError(err: unknown): string {
  if (err instanceof FirebaseError) {
    switch (err.code) {
      case "auth/invalid-credential":
      case "auth/wrong-password":
      case "auth/user-not-found":
        return "Incorrect email or password.";
      case "auth/email-already-in-use":
        return "That email is already registered.";
      case "auth/weak-password":
        return "Password must be at least 6 characters.";
      case "auth/invalid-email":
        return "Please enter a valid email address.";
      case "auth/too-many-requests":
        return "Too many attempts. Please try again later.";
    }
  }
  return "Something went wrong. Please try again.";
}

function Login() {
  const { logIn, signUp } = useAuth();
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (isRegister && !name.trim()) {
      setError("Name is required.");
      return;
    }
    if (!email.trim()) {
      setError("Email is required.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      setSubmitting(true);
      if (isRegister) {
        await signUp(name.trim(), email.trim(), password);
      } else {
        await logIn(email.trim(), password);
      }
      navigate("/events");
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setSubmitting(false);
    }
  }

  function toggleMode() {
    setIsRegister(!isRegister);
    setError("");
  }

  return (
    <div className="card auth-card">
      <h1>{isRegister ? "Create account" : "Welcome back"}</h1>
      <p className="muted">
        {isRegister
          ? "Sign up to register for campus events."
          : "Log in to register for events."}
      </p>

      {error && <StatusMessage type="error">{error}</StatusMessage>}

      <form onSubmit={handleSubmit} noValidate>
        {isRegister && (
          <div className="field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        )}
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            autoComplete={isRegister ? "new-password" : "current-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit" className="btn" disabled={submitting}>
          {submitting ? "Please wait..." : isRegister ? "Sign up" : "Log in"}
        </button>
      </form>

      <p style={{ marginTop: "1rem" }}>
        {isRegister ? "Already have an account?" : "No account yet?"}{" "}
        <button type="button" className="btn btn-outline btn-small" onClick={toggleMode}>
          {isRegister ? "Log in" : "Sign up"}
        </button>
      </p>
    </div>
  );
}

export default Login;
