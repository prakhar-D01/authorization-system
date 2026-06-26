"use client";

import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [mailSent, setMailSent] = useState(false);
  const [error, setError] = useState(false);

  const onForgotPassword = async () => {
    setLoading(true);
    const toastId = toast.loading("Sending reset email...");

    try {
      await axios.post("/api/users/forgotpassword", { email });

      toast.success("Password reset email sent successfully!", {
        id: toastId,
      });

      setEmail("");
      setMailSent(true);
      setError(false);
    } 
    catch (error: any) {
      setError(true);
      setMailSent(false);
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
        {loading ? "Processing..." : "Forgot Password"}
      </h1>

      <label htmlFor="email">Email</label>

      <input
        id="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
      />

      <button
        onClick={onForgotPassword}
        disabled={!email || loading}
        className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 disabled:opacity-50 hover:bg-gray-450"
      >
        Send Reset Email
      </button>

      {mailSent && (
        <div>
          <h2 className="text-2xl bg-green-500 text-black p-2 rounded">
            Password Reset Email Sent Successfully
          </h2>
        </div>
      )}

      {error && (
        <div>
          <h2 className="text-2xl bg-red-500 text-black p-2 rounded">
            Failed to Send Reset Email
          </h2>
        </div>
      )}
    </div>
  );
}
