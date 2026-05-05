import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/auth/AuthLayout";
import AuthSocialButtons from "../components/auth/AuthSocialButtons";
import Button from "../components/ui/Button";
import { useAuth } from "../context/AuthContext";
import API_URL from "../api";

function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Registration failed.");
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

  return (
    <AuthLayout title="Create your account" description="Access all that Coinbase has to offer with a single account.">
      {/* Demo Warning */}
      <div className="mb-4 rounded-lg bg-yellow-50 border border-yellow-200 px-4 py-3 text-[13px] text-yellow-800 text-center">
        🎓 <strong>Demo app</strong> – do not use your real password or personal information.
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {error && (
          <div className="rounded-lg bg-red-50 px-4 py-3 text-[14px] text-red-600">{error}</div>
        )}
        <div className="flex flex-col gap-1">
          <label className="text-[14px] font-medium text-black">Full Name</label>
          <input type="text" placeholder="Your full name" value={name} onChange={(e) => setName(e.target.value)} required className="rounded-lg border border-[#e5e7eb] px-4 py-3 text-[14px] outline-none focus:border-[#1652f0]" />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[14px] font-medium text-black">Email</label>
          <input type="email" placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} required className="rounded-lg border border-[#e5e7eb] px-4 py-3 text-[14px] outline-none focus:border-[#1652f0]" />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[14px] font-medium text-black">Password</label>
          <input type="password" placeholder="Min. 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} className="rounded-lg border border-[#e5e7eb] px-4 py-3 text-[14px] outline-none focus:border-[#1652f0]" />
        </div>
        <Button variant="primary" size="auth" className="mt-2 bg-[#1652f0]" disabled={submitting}>
          {submitting ? "Creating account..." : "Create account"}
        </Button>
      </form>

      <div className="my-7 flex items-center gap-4">
        <div className="h-px flex-1 bg-[#e5e7eb]" />
        <span className="text-[14px] text-[#6b7280]">OR</span>
        <div className="h-px flex-1 bg-[#e5e7eb]" />
      </div>
      <AuthSocialButtons mode="signup" />
      <p className="mt-8 text-center text-[16px] font-semibold text-black">
        Already have an account?{" "}
        <Link to="/signin" className="text-[#1652f0]">Sign in</Link>
      </p>
    </AuthLayout>
  );
}

export default SignUp;