import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const SignIn = () => {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/select-patient");
  };

  return (
    <div className="flex h-screen bg-linear-to-br from-blue-600 to-cyan-500 justify-center items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-10 rounded-2xl shadow-2xl w-[400px]"
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-blue-700">
          MediAI Sign In
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            className="border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="password"
            placeholder="Password"
            className="border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white rounded-xl py-3 hover:bg-blue-700 transition"
          >
            Sign In
          </button>
          <p
            className="text-sm text-center text-gray-600 hover:text-blue-500 cursor-pointer"
            onClick={() => navigate("/signup")}
          >
            Don't have an account? Sign Up
          </p>
        </form>
      </motion.div>
    </div>
  );
};

export default SignIn;
