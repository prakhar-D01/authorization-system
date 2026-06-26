"use client";

import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function ResetPasswordPage() {
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const urlToken = new URLSearchParams(window.location.search).get("token");
    setToken(urlToken || "");
  }, []);

  const resetPassword = async () => {
    setLoading(true);

    const toastId = toast.loading("Resetting password...");

    try {
      await axios.post("/api/users/resetpassword", {
        token,
        password,
      });

      toast.success("Password reset successfully!", {
        id: toastId,
      });
    } 
    catch (error: any) {
      toast.error(error.response?.data?.error || "Something went wrong", {
        id: toastId,
      });
    } 
    finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl">
        {loading ? "Processing..." : "Reset Password"}
      </h1>

      <label htmlFor="password">New Password</label>

      <input
        id="password"
        type="password"
        placeholder="Enter New Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
      />

      <button
        onClick={resetPassword}
        disabled={!password || loading}
        className="p-2 border border-gray-300 rounded-lg mb-4 disabled:opacity-50 hover:bg-gray-900"
      >
        Reset Password
      </button>

      <Link href="/login">Login</Link>
    </div>
  );
}
