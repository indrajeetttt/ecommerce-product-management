import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const DEMO_EMAIL = "admin@example.com";
const DEMO_PASSWORD = "Admin@123";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const submit = (event) => {
    event.preventDefault();
    if (email.trim().toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
      setError("Invalid admin email or password. Please check your credentials and try again.");
      return;
    }
    // Demo-only token for this frontend assignment. A real app must get a token from a backend.
    localStorage.setItem("ecommerce_admin_token", `demo-admin-${Date.now()}`);
    localStorage.setItem("ecommerce_admin_user", JSON.stringify({ email: DEMO_EMAIL, role: "admin" }));
    onLogin();
    const destination = location.state?.from?.pathname || "/admin";
    navigate(destination.startsWith("/admin") ? destination : "/admin", { replace: true });
  };

  return (
    <section className="home form-page login-page">
      <p className="eyebrow">ADMIN ACCESS</p>
      <h2>Login to your dashboard</h2>
      <p className="login-intro">Sign in to securely manage products, inventory, and catalogue information.</p>
      <form className="product-form login-form" onSubmit={submit}>
        <label>Email<input type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
        <label>Password<input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="action-button" type="submit">Login as Admin</button>
        <Link to="/">Back to Home</Link>
      </form>
    </section>
  );
}

export default Login;
