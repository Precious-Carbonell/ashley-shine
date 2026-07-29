import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Container } from "../components/ui";
import { useAuth } from "../context/AuthContext";

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!name || !email || !password || !confirmPassword) {
      setError("All fields are required");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      await register(name, email, password);
      navigate("/account", { replace: true });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Container className="py-16 max-w-md">
      <div className="text-center mb-8">
        <div className="flex justify-center mb-3">
          <svg width="48" height="24" viewBox="0 0 48 24" fill="none" className="text-accent">
            <path d="M24 12C24 12 18 4 12 4C6 4 4 8 4 10C4 14 8 14 12 12C16 10 24 12 24 12Z" fill="currentColor" opacity="0.3" />
            <path d="M24 12C24 12 30 4 36 4C42 4 44 8 44 10C44 14 40 14 36 12C32 10 24 12 24 12Z" fill="currentColor" opacity="0.3" />
            <circle cx="24" cy="12" r="3" fill="currentColor" />
          </svg>
        </div>
        <h1 className="text-3xl font-heading">Join Ashley Shine</h1>
        <p className="text-text/60 mt-2">Create your account and start glowing</p>
      </div>

      <form onSubmit={handleSubmit} className="card">
        {error && (
          <div className="bg-accent/10 text-accent text-sm px-4 py-2.5 rounded-xl mb-4">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label htmlFor="name" className="text-sm font-medium block mb-1.5">Full Name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
              className="form-input"
              autoComplete="name"
            />
          </div>

          <div>
            <label htmlFor="reg-email" className="text-sm font-medium block mb-1.5">Email</label>
            <input
              id="reg-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="form-input"
              autoComplete="email"
            />
          </div>

          <div>
            <label htmlFor="reg-password" className="text-sm font-medium block mb-1.5">Password</label>
            <input
              id="reg-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 6 characters"
              className="form-input"
              autoComplete="new-password"
            />
          </div>

          <div>
            <label htmlFor="confirm-password" className="text-sm font-medium block mb-1.5">Confirm Password</label>
            <input
              id="confirm-password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repeat your password"
              className="form-input"
              autoComplete="new-password"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full mt-6 disabled:opacity-50"
        >
          {loading ? "Creating account..." : "Create Account"}
        </button>

        <p className="text-center text-sm text-text/50 mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-accent font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </Container>
  );
}

export default Register;
