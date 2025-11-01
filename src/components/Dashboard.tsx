import { motion } from "framer-motion";

const cards = [
  { title: "Recent Diagnoses", value: "32", trend: "+8%", color: "bg-blue-500" },
  { title: "Uploaded Reports", value: "145", trend: "+12%", color: "bg-cyan-500" },
  { title: "AI Accuracy", value: "94%", trend: "+3%", color: "bg-green-500" },
];

const Dashboard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <h2 className="text-3xl font-bold text-slate-800">Dashboard Overview</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {cards.map((card) => (
          <motion.div
            key={card.title}
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="bg-white/70 backdrop-blur-md rounded-2xl shadow-md p-6 flex flex-col justify-between border border-gray-100"
          >
            <div>
              <h3 className="text-lg font-medium text-slate-600">{card.title}</h3>
              <p className="text-3xl font-bold text-slate-900 mt-2">{card.value}</p>
            </div>
            <span className={`text-white text-sm mt-4 px-3 py-1 rounded-full ${card.color}`}>
              {card.trend}
            </span>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-md p-8 border border-gray-100"
      >
        <h3 className="text-xl font-semibold text-slate-800 mb-4">
          Recent Diagnostic Summaries
        </h3>
        <p className="text-gray-600">
          View and analyze your most recent AI-generated summaries and their diagnostic probabilities.
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
