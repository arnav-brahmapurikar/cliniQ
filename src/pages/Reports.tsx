import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FileText, CalendarDays, Download } from "lucide-react";
import { usePatient } from "../context/usePatient";

interface DifferentialDiagnosis {
  rank: number;
  diagnosis: string;
  justification: string;
}

interface MlReportResponse {
  summary: string;
  differential_diagnosis: DifferentialDiagnosis;
  references: string[];
}

interface Report {
  reportId: string;
  patientId: string;
  mlReportResponse: MlReportResponse;
}

const Reports = () => {
  const { patient } = usePatient();
  const userId = patient?.id;

  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setError("⚠️ Please select a patient first.");
      return;
    }

    const fetchReports = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(`http://10.42.0.18:8080/api/user/${userId}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });

        if (!res.ok) {
          throw new Error("Failed to fetch reports from server.");
        }

        const data = await res.json();
        setReports(data.reports || []);
      } catch (err: any) {
        console.error("Error fetching reports:", err);
        setError("❌ Could not fetch reports. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, [userId]);

  const handleDownload = (report: Report, format: "pdf" | "docx") => {
    const content = `
Report ID: ${report.reportId}
Patient ID: ${report.patientId}

🩺 Summary:
${report.mlReportResponse.summary}

🧠 Differential Diagnosis:
- Diagnosis: ${report.mlReportResponse.differential_diagnosis.diagnosis}
- Justification: ${report.mlReportResponse.differential_diagnosis.justification}

📚 References:
${report.mlReportResponse.references.map((ref) => `- ${ref}`).join("\n")}
`;

    const blob = new Blob([content], {
      type:
        format === "pdf"
          ? "application/pdf"
          : "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `Report-${report.reportId}.${format}`;
    link.click();
  };

  if (error)
    return (
      <div className="flex justify-center items-center h-64 text-gray-600 text-lg">
        {error}
      </div>
    );

  if (loading)
    return (
      <div className="flex justify-center items-center h-64 text-gray-500 text-lg">
        ⏳ Fetching reports...
      </div>
    );

  if (reports.length === 0)
    return (
      <div className="flex justify-center items-center h-64 text-gray-500 text-lg">
        No reports found for this patient.
      </div>
    );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 bg-gradient-to-br from-blue-50 via-white to-indigo-50 min-h-screen"
    >
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <h2 className="text-4xl font-bold text-slate-800 tracking-tight mb-2">
          Patient Reports
        </h2>
        <p className="text-gray-500 text-lg">
          View, review, and download AI-generated diagnostic summaries.
        </p>
      </div>

      {/* Reports Grid */}
      <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reports.map((report, index) => (
          <motion.div
            key={report.reportId}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="relative bg-white/80 backdrop-blur-md border border-gray-100 shadow-lg hover:shadow-2xl rounded-2xl p-6 transition-all group"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-blue-100 text-blue-700">
                  <FileText size={22} />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">
                  {report.mlReportResponse.differential_diagnosis.diagnosis}
                </h3>
              </div>
            </div>

            <p className="text-gray-600 text-sm mb-4">
              {report.mlReportResponse.summary}
            </p>

            <div className="text-sm text-gray-500 mb-3">
              <p>
                <strong>Justification:</strong>{" "}
                {report.mlReportResponse.differential_diagnosis.justification}
              </p>
              <p className="mt-2">
                <strong>References:</strong>
              </p>
              <ul className="list-disc list-inside">
                {report.mlReportResponse.references.map((ref, i) => (
                  <li key={i}>{ref}</li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between text-sm text-gray-500 mt-3">
              <div className="flex items-center gap-2">
                <CalendarDays size={16} />
                <span>Generated Report</span>
              </div>

              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  onClick={() => handleDownload(report, "pdf")}
                  className="flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700"
                >
                  <Download size={16} />
                  PDF
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  onClick={() => handleDownload(report, "docx")}
                  className="flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700"
                >
                  <Download size={16} />
                  DOCX
                </motion.button>
              </div>
            </div>

            {/* Hover Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-all duration-300 pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Reports;
