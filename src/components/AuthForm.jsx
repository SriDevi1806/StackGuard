import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function AuthForm() {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return alert("All fields are required");
    if (isSignup && password !== confirm) return alert("Passwords do not match");
    login(email);
    navigate("/config");
  };

  return (
    <div className="bg-white shadow-2xl rounded-2xl p-8 w-[400px] text-center">
      <h1 className="text-2xl font-bold mb-6 text-primary">
        {isSignup ? "Create Account" : "Welcome Back"}
      </h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 border rounded-lg"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 border rounded-lg"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {isSignup && (
          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full p-3 border rounded-lg"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
        )}
        <button
          type="submit"
          className="bg-primary text-white w-full py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
        >
          {isSignup ? "Sign Up" : "Sign In"}
        </button>
      </form>
      <p className="mt-4 text-sm text-gray-600">
        {isSignup ? "Already have an account?" : "Don’t have an account?"}{" "}
        <button
          className="text-primary font-semibold"
          onClick={() => setIsSignup(!isSignup)}
        >
          {isSignup ? "Sign In" : "Sign Up"}
        </button>
      </p>
    </div>
  );
}
