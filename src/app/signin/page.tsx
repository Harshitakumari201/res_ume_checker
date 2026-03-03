"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    setError(null);
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobileRe = /^\+?[0-9]{7,15}$/;

    if (!emailRe.test(email)) return "Please enter a valid email address.";
    if (password.length < 6) return "Password must be at least 6 characters.";
    if (!mobileRe.test(mobile)) return "Enter a valid mobile number (digits only).";
    return null;
  };

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const v = validate();
    if (v) {
      setError(v);
      return;
    }

    setLoading(true);
    // Mock authentication: save user to localStorage
    const user = { email, mobile };
    localStorage.setItem("ats_user", JSON.stringify(user));
    setTimeout(() => {
      setLoading(false);
      router.push("/");
    }, 600);
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-gray-900/70 backdrop-blur-md rounded-2xl p-8 shadow-lg border border-gray-700">
        <h2 className="text-2xl font-bold mb-2 text-white">Sign In</h2>
        <p className="text-sm text-gray-300 mb-6">Use email, password and mobile number to sign in.</p>

        {error && (
          <div className="mb-4 text-sm text-red-300 bg-red-900/20 p-3 rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-300 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 rounded bg-gray-800 text-white border border-gray-700"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 rounded bg-gray-800 text-white border border-gray-700"
              placeholder="Enter password"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Mobile</label>
            <input
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="w-full px-3 py-2 rounded bg-gray-800 text-white border border-gray-700"
              placeholder="+1234567890"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              onClick={handleSubmit}
              className="w-full px-4 py-2 rounded-md bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:from-blue-700 hover:to-purple-700"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
