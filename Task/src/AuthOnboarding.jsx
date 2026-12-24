import { useState } from "react";
import { apiFetch, setUserId } from "./api";
import "./css/AuthOnboarding.css";

export default function AuthOnboarding({ user, onAuthChange }) {
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState(user?.name || "");
  const [handle, setHandle] = useState(user?.handle || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [error, setError] = useState("");

  async function submitAuth(e) {
    e.preventDefault();
    setError("");
    try {
      const path = mode === "signup" ? "/auth/signup" : "/auth/login";
      const { user: authUser } = await apiFetch(path, {
        method: "POST",
        body: JSON.stringify({ username, password }),
      });
      setUserId(authUser._id);
      onAuthChange(authUser);
    } catch (err) {
      setError(err.message);
    }
  }

  async function submitOnboarding(e) {
    e.preventDefault();
    setError("");
    try {
      const { user: updated } = await apiFetch("/users/onboarding", {
        method: "PUT",
        body: JSON.stringify({ name, handle, bio }),
      });
      onAuthChange(updated);
    } catch (err) {
      setError(err.message);
    }
  }

  if (user && !user.onboarded) {
    return (
      <div className="auth-wrapper">
        <form onSubmit={submitOnboarding} className="auth-card">
          <h3>Finish profile</h3>
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            placeholder="@handle"
            value={handle}
            onChange={(e) => setHandle(e.target.value)}
            required
          />
          <textarea
            placeholder="Bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
          {error && <p>{error}</p>}
          <button type="submit">Continue</button>
        </form>
      </div>
    );
  }

  return (
    <div className="auth-wrapper">
      <form onSubmit={submitAuth} className="auth-card">
        <h3>{mode === "signup" ? "Sign Up" : "Log In"}</h3>
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <p>{error}</p>}
        <button type="submit">{mode === "signup" ? "Sign Up" : "Log In"}</button>
        <button
          type="button"
          onClick={() => setMode(mode === "login" ? "signup" : "login")}
        >
          Switch to {mode === "login" ? "Sign Up" : "Log In"}
        </button>
      </form>
    </div>
  );
}
