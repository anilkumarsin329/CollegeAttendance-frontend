import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { roleHome } from "../utils/helpers";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const params = new URLSearchParams(window.location.search);
  const [email, setEmail] = useState(params.get("email") || "admin@college.com");
  const [password, setPassword] = useState(params.get("password") || "admin123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const doLogin = async (e, p) => {
    setError("");
    setLoading(true);
    try {
      const user = await login(e, p);
      navigate(roleHome(user.role));
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (params.get("autologin") === "1" && params.get("email") && params.get("password")) {
      doLogin(params.get("email"), params.get("password"));
    }
  }, []);

  const onSubmit = (e) => { e.preventDefault(); doLogin(email, password); };

  return (
    <div className="flex min-h-screen items-center justify-center bg-indigo-950 p-4">
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-xl border border-indigo-800 bg-indigo-900 p-8 shadow-xl">
        <div className="mb-6 flex items-center gap-3">
          <img src="/Logo.png" alt="logo" className="h-10 w-10 rounded" />
          <div>
            <h1 className="text-xl font-bold text-white">College Attendance</h1>
            <p className="text-xs text-indigo-300">Sign in to your account</p>
          </div>
        </div>
        {error && <p className="mb-3 rounded bg-red-500/20 p-2 text-sm text-red-300">{error}</p>}
        {loading && params.get("autologin") ? (
          <p className="text-center text-indigo-300">Signing in...</p>
        ) : (
          <>
            <label className="mb-1 block text-xs text-indigo-300">Email</label>
            <input className="mb-3 w-full rounded-lg border border-indigo-700 bg-indigo-800 p-2.5 text-sm text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500" value={email} onChange={(e) => setEmail(e.target.value)} />
            <label className="mb-1 block text-xs text-indigo-300">Password</label>
            <input type="password" className="mb-5 w-full rounded-lg border border-indigo-700 bg-indigo-800 p-2.5 text-sm text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-60" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </>
        )}
      </form>
    </div>
  );
};

export default Login;
