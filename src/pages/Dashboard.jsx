import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="bg-white text-gray-900 p-8 rounded-2xl shadow-xl w-full max-w-2xl text-center">
      <h1 className="text-3xl font-bold mb-4">Hello, user!</h1>
      <p className="text-gray-600 mb-6">
        You have successfully signed in to your StackGuard dashboard.
      </p>
      <button
        onClick={() => navigate("/")}
        className="bg-purple-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-purple-800 transition"
      >
        Log Out
      </button>
    </div>
  );
}
