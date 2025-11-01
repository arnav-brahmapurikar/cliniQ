import { NavLink } from "react-router-dom";
import {
  Home,
  FileText,
  Upload,
  MessageSquare,
  ClipboardList,
  Activity,
  BarChart,
  Stethoscope,
} from "lucide-react";

export default function Sidebar() {
  const links = [
    { to: "/", label: "Dashboard", icon: <Home size={18} /> },
    { to: "/summary", label: "Summarizer", icon: <FileText size={18} /> },
    { to: "/diagnosis", label: "Diagnosis Insights", icon: <Stethoscope size={18} /> },
    { to: "/analytics", label: "Analytics", icon: <BarChart size={18} /> },
    { to: "/upload", label: "Upload Notes", icon: <Upload size={18} /> },
    { to: "/reports", label: "Reports", icon: <ClipboardList size={18} /> },
    { to: "/chatbot", label: "Chatbot", icon: <MessageSquare size={18} /> },
  ];

  return (
    <div className="w-64 bg-white border-r shadow-lg flex flex-col p-4">
      {/* Logo Section */}
      <div className="flex items-center gap-2 mb-8">
        <div className="bg-blue-600 text-white rounded-full p-2 shadow-md">
          <FileText size={20} />
        </div>
        <h1 className="text-2xl font-bold text-blue-600">MediAI</h1>
      </div>

      {/* Navigation Header */}
      <h2 className="text-sm font-semibold text-gray-500 uppercase mb-3 tracking-wide">
        Navigation
      </h2>

      {/* Navigation Links */}
      <nav className="flex flex-col gap-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 p-2 rounded-lg transition-all duration-200 border-l-4 ${
                isActive
                  ? "bg-blue-50 text-blue-700 font-semibold border-blue-600"
                  : "text-gray-700 hover:bg-gray-100 border-transparent"
              }`
            }
          >
            {link.icon}
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
