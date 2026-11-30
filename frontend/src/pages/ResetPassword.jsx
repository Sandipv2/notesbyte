import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuthStore } from "../store/authStore";

function ResetPassword() {
  const { token } = useParams();

  const navigate = useNavigate();
  const { resetPassword, isLoading } = useAuthStore();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      toast.error("Reset token is missing or invalid");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    try {
      await resetPassword(token, newPassword);
      navigate("/login");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-black px-4 py-8 text-white">
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-md flex-col items-center gap-5"
      >
        <h1 className="mb-4 text-3xl sm:text-4xl font-bold text-white text-center">
          Set new password
        </h1>

        <input
          type="password"
          required
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="New Password"
          className="font-bold w-full rounded-full border-2 border-white bg-black px-6 py-3 text-base sm:text-lg text-white outline-none placeholder:text-zinc-500"
        />

        <input
          type="password"
          required
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Confirm New Password"
          className="font-bold w-full rounded-full border-2 border-white bg-black px-6 py-3 text-base sm:text-lg text-white outline-none placeholder:text-zinc-500"
        />

        <button
          type="submit"
          disabled={isLoading}
          className="mt-2 w-full cursor-pointer rounded-full bg-cyan-400 py-3 text-lg sm:text-xl font-bold text-black transition hover:bg-cyan-300 active:scale-95 disabled:opacity-50"
        >
          {isLoading ? "Resetting..." : "Reset Password"}
        </button>
      </form>
    </div>
  );
}

export default ResetPassword;
