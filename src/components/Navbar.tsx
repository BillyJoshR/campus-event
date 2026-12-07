import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function Navbar() {
  const { user, role, logOut } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
  }

  async function handleLogout() {
    await logOut();
    closeMenu();
    navigate("/login");
  }

  return (
    <header className="site-header">
      <div className="container nav-bar">
        <Link to="/" className="brand" onClick={closeMenu}>
        <img src="/campusIcon2.png" alt="Campus Events Logo" className="src" />
          Campus<span>Events</span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>

        <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Main">
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/events" onClick={closeMenu}>
            Events
          </NavLink>
          {user && (
            <NavLink to="/my-registrations" onClick={closeMenu}>
              My Registrations
            </NavLink>
          )}
          {role === "admin" && (
            <NavLink to="/admin" onClick={closeMenu}>
              Admin
            </NavLink>
          )}
          {user ? (
            <>
              <span className="nav-user">{user.displayName ?? user.email}</span>
              <button
                type="button"
                className="btn btn-small btn-outline"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink to="/login" onClick={closeMenu}>
              Login
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
