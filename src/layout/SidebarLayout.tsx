import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import { usePatient } from "../context/usePatient";
import { motion } from "framer-motion";
import {
  Home,
  FileText,
  Upload,
  Bot,
  ClipboardList,
  LogOut,
  UserSquare2,
} from "lucide-react";

export const SidebarLayout: React.FC = () => {
  const { patient } = usePatient();

  const menu = [
    { to : "select-patient" , label : "Select Patient" , icon : <UserSquare2/>},
    { to: "/dashboard", label: "Dashboard", icon: <Home size={18} /> },
    { to: "/reports", label: "Reports", icon: <ClipboardList size={18} /> },
    { to: "/upload", label: "Upload Files", icon: <Upload size={18} /> },
    { to: "/chatbot", label: "Chatbot", icon: <Bot size={18} /> },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="w-64 bg-white border-r shadow-sm flex flex-col justify-between"
      >
        <div>
          <div className="p-6 text-2xl font-bold text-indigo-700">
            MediDiag Pro 🩺
          </div>
          <nav className="space-y-2 px-4">
            {menu.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                    isActive
                      ? "bg-indigo-100 text-indigo-700 font-semibold"
                      : "text-gray-600 hover:bg-gray-100"
                  }`
                }
              >
                {item.icon}
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Patient Info Footer */}
        {patient && (
          <div className="p-4 bg-indigo-50 border-t">
            <p className="font-semibold text-gray-800">{patient.name}</p>
            <p className="text-sm text-gray-600">
              {patient.gender}, {patient.age} yrs
            </p>
          </div>
        )}
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};
