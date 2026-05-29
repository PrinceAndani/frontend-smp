import { useState } from "react";

function SignInPopup({ onClose, onSuccess }) {
  const [tab, setTab] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  function handleSubmit() {
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    if (tab === "register" && password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    localStorage.setItem("ms-user", email);
    onSuccess(email);
    onClose();
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal auth-modal" onClick={(e) => e.stopPropagation()}>

        <div className="auth-header">
          <button
            className={tab === "login" ? "auth-tab active" : "auth-tab"}
            onClick={() => { setTab("login"); setError(""); }}
          >
            Login
          </button>
          <button
            className={tab === "register" ? "auth-tab active" : "auth-tab"}
            onClick={() => { setTab("register"); setError(""); }}
          >
            Register
          </button>
        </div>

        <div className="auth-form">
          <div className="form-field">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <div className="form-field">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          {tab === "register" && (
            <div className="form-field">
              <label>Confirm Password</label>
              <input
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="••••••••"
              />
            </div>
          )}

          {error && <p className="auth-error">{error}</p>}

          <div className="modal-actions auth-actions">
            <button className="btn btn-primary" onClick={handleSubmit}>
              {tab === "login" ? "Login" : "Register"}
            </button>
            <button className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default SignInPopup;