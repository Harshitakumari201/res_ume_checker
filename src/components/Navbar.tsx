"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Github } from "lucide-react";
import { useRouter } from "next/navigation";

export function Navbar() {
  const [user, setUser] = useState<{ email: string; mobile?: string } | null>(
    null
  );
  const router = useRouter();

  useEffect(() => {
    try {
      const raw = localStorage.getItem("ats_user");
      if (raw) setUser(JSON.parse(raw));
    } catch (e) {
      // ignore
    }
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem("ats_user");
    setUser(null);
    router.push("/");
  };

  return (
    <nav className="relative z-50">
      <div className="container max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
                <div className="w-4 h-4 bg-white rounded-sm"></div>
              </div>
              <span className="font-bold text-xl text-white">
                <span className="font-bold">ATS</span>
                <span className="font-normal">Checker</span>
              </span>
            </Link>
          </div>

          {/* Right side icons and auth */}
          <div className="flex items-center space-x-3">
            <Link
              href="https://github.com/Harshitakumari201"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-300 hover:text-white transition-colors duration-200 group"
            >
              <Github className="h-5 w-5 group-hover:scale-110 transition-transform duration-200" />
            </Link>

            {!user ? (
              <Link
                href="/signin"
                className="px-4 py-2 rounded-md bg-white text-gray-900 font-medium hover:scale-105 transition-transform"
              >
                Sign In
              </Link>
            ) : (
              <div className="flex items-center space-x-2">
                <div className="text-sm text-gray-200">{user.email}</div>
                <button
                  onClick={handleSignOut}
                  className="px-3 py-1 rounded-md bg-red-600 text-white text-sm hover:bg-red-700 transition-colors"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
