import { useState } from "react";
import { CheckCircle2, Dumbbell, ListTodo, LockKeyhole, Mail, UserRound } from "lucide-react";
import { apiRequest } from "../api.js";

const initialForm = {
  name: "",
  email: "",
  password: "",
};

function AuthPage({ onAuthSuccess }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isRegister = mode === "register";

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const endpoint = isRegister ? "/auth/register" : "/auth/login";
      const payload = isRegister
        ? form
        : { email: form.email, password: form.password };

      const data = await apiRequest(endpoint, {
        method: "POST",
        body: JSON.stringify(payload),
      });

      onAuthSuccess(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setMode(isRegister ? "login" : "register");
    setForm(initialForm);
    setError("");
  };

  return (
    <main className="auth-layout">
      <section className="hero-panel">
        <div className="brand-pill">
          <CheckCircle2 size={18} /> DailyDone
        </div>
        <h1>Organize your day without making your brain do gymnastics.</h1>
        <p>
          Plan your work tasks, physical tasks, priorities, and due dates in one simple full-stack app.
        </p>

        <div className="feature-grid">
          <div>
            <ListTodo />
            <span>Daily work planning</span>
          </div>
          <div>
            <Dumbbell />
            <span>Physical task tracking</span>
          </div>
          <div>
            <CheckCircle2 />
            <span>Progress dashboard</span>
          </div>
        </div>
      </section>

      <section className="auth-card">
        <h2>{isRegister ? "Create account" : "Welcome back"}</h2>
        <p>{isRegister ? "Start saving your tasks securely." : "Login to continue your day."}</p>

        <form onSubmit={handleSubmit} className="auth-form">
          {isRegister && (
            <label className="input-group">
              <UserRound size={18} />
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full name"
                required
              />
            </label>
          )}

          <label className="input-group">
            <Mail size={18} />
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email address"
              required
            />
          </label>

          <label className="input-group">
            <LockKeyhole size={18} />
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              minLength={6}
              required
            />
          </label>

          {error && <div className="error-box">{error}</div>}

          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? "Please wait..." : isRegister ? "Register" : "Login"}
          </button>
        </form>

        <button className="text-button" type="button" onClick={switchMode}>
          {isRegister ? "Already have an account? Login" : "New here? Create an account"}
        </button>
      </section>
    </main>
  );
}

export default AuthPage;
