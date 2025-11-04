// App.jsx
import { Routes, Route } from "react-router-dom";
import SignIn from "../src/pages/SignIn";
import SignUp from "../src/pages/SignUp";
import VerifyKey from "../src/pages/VerifyKey";
import Dashboard from "../src/pages/Dashboard";

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-purple-600 to-purple-800">
      <Routes>
        <Route path="/" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/verify" element={<VerifyKey />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </div>
  );
}
