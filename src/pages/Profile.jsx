import React, { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate("/signin");
    }
  }, [user, loading, navigate]);

  const handleLogout = () => {
    logout();
    navigate("/signin");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-[#6b7280]">Loading...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#f9fafb]">
      {/* Navbar */}
      <div className="flex items-center justify-between border-b border-[#e5e7eb] bg-white px-8 py-4">
        <Link to="/" className="text-[20px] font-bold text-[#1652f0]">Coinbase</Link>
        <button onClick={handleLogout} className="rounded-full border border-[#e5e7eb] px-5 py-2 text-[14px] font-medium text-black hover:bg-[#f1f3f5]">
          Log out
        </button>
      </div>

      {/* Profile Card */}
      <div className="mx-auto mt-16 max-w-[480px] rounded-2xl bg-white p-10 shadow-sm border border-[#e5e7eb]">
        <div className="flex flex-col items-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#1652f0] text-[32px] font-bold text-white">
            {user.name?.charAt(0).toUpperCase()}
          </div>
          <h1 className="mt-4 text-[24px] font-semibold text-black">{user.name}</h1>
          <p className="mt-1 text-[14px] text-[#6b7280]">Coinbase Member</p>
        </div>

        <div className="my-8 h-px bg-[#e5e7eb]" />

        <div className="flex flex-col gap-5">
          <div className="flex justify-between">
            <span className="text-[14px] text-[#6b7280]">Full Name</span>
            <span className="text-[14px] font-medium text-black">{user.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[14px] text-[#6b7280]">Email</span>
            <span className="text-[14px] font-medium text-black">{user.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[14px] text-[#6b7280]">Member Since</span>
            <span className="text-[14px] font-medium text-black">
              {new Date(user.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[14px] text-[#6b7280]">Account Status</span>
            <span className="text-[14px] font-medium text-green-600">✓ Active</span>
          </div>
        </div>

        <div className="my-8 h-px bg-[#e5e7eb]" />

        <div className="flex flex-col gap-3">
          <Link to="/explore" className="w-full rounded-full bg-[#1652f0] py-3 text-center text-[14px] font-semibold text-white">
            Explore Markets
          </Link>
          <button onClick={handleLogout} className="w-full rounded-full border border-[#e5e7eb] py-3 text-[14px] font-medium text-black hover:bg-[#f1f3f5]">
            Log out
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;