import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import LoadingScreen from "../components/common/LoadingScreen";
import AuthLayout from "../components/auth/AuthLayout";
import AuthSocialButtons from "../components/auth/AuthSocialButtons";
import Button from "../components/ui/Button";
import { useAuth } from "../context/AuthContext";
import API_URL from "../api";

function SignIn() {
  const [isLoading, setIsLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Login failed.");
        return;
      }
      login(data.user, data.token);
      navigate("/profile");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (isLoading) return <LoadingScreen />;

  return (
    <AuthLayout title="Sign in to Coinbase">
      {/* Demo Warning */}
      <div className="mb-4 rounded-lg bg-yellow-50 border border-yellow-200 px-4 py-3 text-[13px] text-yellow-800 text-center">
        🎓 <strong>Demo app</strong> – do not use your real password.
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {error && (
          <div className="rounded-lg bg-red-50 px-4 py-3 text-[14px] text-red-600">{error}</div>
        )}
        <div className="flex flex-col gap-1">
          <label className="text-[14px] font-medium text-black">Email</label>
          <input type="email" placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} required className="rounded-lg border border-[#e5e7eb] px-4 py-3 text-[14px] outline-none focus:border-[#1652f0]" />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[14px] font-medium text-black">Password</label>
          <input type="password" placeholder="Your password" value={password} onChange={(e) => setPassword(e.target.value)} required className="rounded-lg border border-[#e5e7eb] px-4 py-3 text-[14px] outline-none focus:border-[#1652f0]" />
        </div>
        <Button variant="primary" size="auth" className="mt-2 bg-[#1652f0]" disabled={submitting}>
          {submitting ? "Signing in..." : "Sign in"}
        </Button>
      </form>

      <div className="my-5 flex items-center gap-4">
        <div className="h-px flex-1 bg-[#e5e7eb]" />
        <span className="text-[14px] text-[#6b7280]">OR</span>
        <div className="h-px flex-1 bg-[#e5e7eb]" />
      </div>
      <AuthSocialButtons mode="signin" />
      <p className="mt-10 text-center text-[16px] font-semibold text-black">
        Don't have an account?{" "}
        <Link to="/signup" className="text-[#1652f0]">Sign up</Link>
      </p>
    </AuthLayout>
  );
}

export default SignIn;