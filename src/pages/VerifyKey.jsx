import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function VerifyKey() {
  const [key, setKey] = useState("");
  const navigate = useNavigate();

  const handleVerify = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div>
      <div className="bg-white text-gray-900 p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-2 text-center">Verify your public key</h2>
        <p className="text-sm text-gray-500 mb-6 text-center">
          To gain secure authorization, please verify your key
        </p>
        <form onSubmit={handleVerify} className="space-y-4">
          <input
            type="text"
            placeholder="Enter your public key"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-600 focus:outline-none"
          />
          <button
            type="submit"
            className="w-full bg-purple-700 text-white py-2 rounded-lg font-semibold hover:bg-purple-800 transition"
          >
            Verify
          </button>
        </form>
        <p className="text-center text-sm text-gray-600 mt-4">
          Not sure? Contact your administrator.
        </p>
      </div>
    </div>
  );
}
