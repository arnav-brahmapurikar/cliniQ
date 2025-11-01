import React, { useEffect, useState } from "react";
import axios from "axios";
import { usePatient, type Patient } from "../context/usePatient";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { UserPlus, Users } from "lucide-react";

const PatientSelect = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selected, setSelected] = useState<Patient | null>(null);
  const [newPatient, setNewPatient] = useState({
    name: "",
    gender: "",
    age: "",
    email: "",
  });
  const [loading, setLoading] = useState(false);
  const { setPatient } = usePatient();
  const navigate = useNavigate();

  const fetchPatients = async () => {
    try {
      const res = await axios.get("http://10.42.0.18:8080/api/user");
      setPatients(res.data);
    } catch (err) {
      console.error("Error fetching patients:", err);
    }
  };

  const createPatient = async () => {
    if (
      !newPatient.name ||
      !newPatient.gender ||
      !newPatient.age ||
      !newPatient.email
    )
      return alert("Please fill all fields!");

    try {
      setLoading(true);
      await axios.post(
        "http://10.42.0.18:8080/api/user/create",
        newPatient
      );
      setLoading(false);
      setNewPatient({ name: "", gender: "", age: "", email: "" });
      await fetchPatients();
      alert("Patient created successfully!");
    } catch (err) {
      console.error("Error creating patient:", err);
      setLoading(false);
    }
  };

  const selectPatient = () => {
    if (!selected) return alert("Please select a patient!");
    setPatient(selected);
    navigate("/dashboard");
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-sky-50 via-indigo-50 to-white px-6 py-12">
      {/* Title Section */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent mb-2">
          Select or Create Patient
        </h1>
        <p className="text-gray-500 text-lg">
          Manage patient profiles to access reports, diagnostics, and summaries.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-10 w-full max-w-5xl">
        {/* Existing Patients */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 backdrop-blur-md border border-gray-100 shadow-2xl rounded-2xl p-8 hover:shadow-blue-200 transition-all duration-300"
        >
          <div className="flex items-center gap-3 mb-5">
            <Users className="text-blue-600" size={24} />
            <h2 className="text-2xl font-semibold text-gray-800">
              Existing Patients
            </h2>
          </div>

          <div className="max-h-64 overflow-y-auto pr-2 custom-scrollbar space-y-3">
            {patients.map((p) => (
              <motion.div
                whileHover={{ scale: 1.02 }}
                key={p.id}
                onClick={() => setSelected(p)}
                className={`cursor-pointer p-4 rounded-xl border transition-all ${
                  selected?.id === p.id
                    ? "bg-blue-100 border-blue-500 shadow-md"
                    : "border-gray-200 hover:bg-blue-50"
                }`}
              >
                <p className="font-semibold text-gray-800">{p.name}</p>
                <p className="text-sm text-gray-500">
                  {p.gender}, {p.age} years
                </p>
                <p className="text-xs text-gray-400 italic">{p.email}</p>
              </motion.div>
            ))}
          </div>

          <button
            onClick={selectPatient}
            className="mt-6 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:from-blue-700 transition-all"
          >
            Select Patient
          </button>
        </motion.div>

        {/* Create New Patient */}
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/80 backdrop-blur-md border border-gray-100 shadow-2xl rounded-2xl p-8 hover:shadow-indigo-200 transition-all duration-300"
        >
          <div className="flex items-center gap-3 mb-5">
            <UserPlus className="text-green-600" size={24} />
            <h2 className="text-2xl font-semibold text-gray-800">
              Create New Patient
            </h2>
          </div>

          <div className="space-y-4">
            <input
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
              placeholder="Full Name"
              value={newPatient.name}
              onChange={(e) =>
                setNewPatient({ ...newPatient, name: e.target.value })
              }
            />

            <select
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white text-gray-700"
              value={newPatient.gender}
              onChange={(e) =>
                setNewPatient({ ...newPatient, gender: e.target.value })
              }
            >
              <option value="">Select Gender</option>
              <option>Male ♂</option>
              <option>Female ♀</option>
              <option>Other ⚧</option>
            </select>

            <input
              type="number"
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
              placeholder="Age"
              value={newPatient.age}
              onChange={(e) =>
                setNewPatient({ ...newPatient, age: e.target.value })
              }
            />

            {/* ✅ Email input field added */}
            <input
              type="email"
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
              placeholder="Email Address"
              value={newPatient.email}
              onChange={(e) =>
                setNewPatient({ ...newPatient, email: e.target.value })
              }
            />

            <button
              onClick={createPatient}
              disabled={loading}
              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:from-green-700 transition-all"
            >
              {loading ? "Creating..." : "Create Patient"}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PatientSelect;
