import React from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface DifferentialDiagnosis {
  rank: number;
  diagnosis: string;
  justification: string;
}

export interface MlReportResponse {
  summary: string;
  differential_diagnosis: DifferentialDiagnosis[];
  references: string[];
}

interface MlReportProps {
  report: MlReportResponse;
}

const MlReport: React.FC<MlReportProps> = ({ report }) => {
  const handleDownloadPDF = async () => {
    const element = document.getElementById("report-container");
    if (!element) return;

    const canvas = await html2canvas(element);
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");

    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
    pdf.save("AI_Report.pdf");
  };

  // ✅ New function to send the report via email
  const handleSendReport = async () => {
    try {
      const response = await fetch("http://10.42.0.18:8080/api/user/send-report", {
        method: "GET",
      });

      if (response.ok) {
        alert("✅ Report sent successfully via email!");
      } else {
        alert("⚠️ Failed to send report. Please try again.");
      }
    } catch (error) {
      console.error("Error sending report:", error);
      alert("❌ An error occurred while sending the report.");
    }
  };

  return (
    <div
      id="report-container"
      className="max-w-5xl mx-auto bg-white p-10 shadow-2xl rounded-2xl border border-gray-200 mt-10"
    >
      <h2 className="text-3xl font-bold text-blue-700 mb-8 text-center">
        🧠 AI Diagnostic Summary Report
      </h2>

      <section className="mb-10">
        <h3 className="text-2xl font-semibold text-gray-800 mb-3">Summary</h3>
        <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-md">
          {report.summary || "No summary available."}
        </p>
      </section>

      <section className="mb-10">
        <h3 className="text-2xl font-semibold text-gray-800 mb-3">
          Differential Diagnosis
        </h3>
        {Array.isArray(report.differential_diagnosis) &&
        report.differential_diagnosis.length > 0 ? (
          <ul className="space-y-4">
            {report.differential_diagnosis.map((item, index) => (
              <li
                key={index}
                className="p-4 border rounded-md bg-gray-50 hover:bg-gray-100 transition"
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-semibold text-gray-800">
                    {item.rank}. {item.diagnosis}
                  </span>
                  <span className="text-sm text-blue-600 font-medium">
                    Confidence Rank #{item.rank}
                  </span>
                </div>
                <p className="text-gray-700 text-sm">
                  {item.justification || "No justification provided."}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No differential diagnosis available.</p>
        )}
      </section>

      <section className="mb-10">
        <h3 className="text-2xl font-semibold text-gray-800 mb-3">References</h3>
        {Array.isArray(report.references) && report.references.length > 0 ? (
          <ul className="list-disc list-inside text-gray-700">
            {report.references.map((ref, idx) => (
              <li key={idx}>{ref}</li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No references available.</p>
        )}
      </section>

      <div className="text-center space-x-4">
        <button
          onClick={handleDownloadPDF}
          className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition"
        >
          📄 Download Report as PDF
        </button>

        {/* ✅ New button to send report via email */}
        <button
          onClick={handleSendReport}
          className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
        >
          ✉️ Send Report via Email
        </button>
      </div>
    </div>
  );
};

export default MlReport;
