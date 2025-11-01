import React, { useState } from "react";
import { usePatient } from "../context/usePatient";
import MlReport, { type MlReportResponse } from "./MlReport";
import { Loader2 } from "lucide-react"; // ⬅️ spinner icon

interface FileParams {
  chief_complaint: File | null;
  history_of_present_illness: File | null;
  relevant_exam_findings: File | null;
  lab_investigation: File | null;
  ongoing_treatments: File | null;
}

interface DifferentialDiagnosis {
  rank: number;
  diagnosis: string;
  justification: string;
}

const DragAndDropUploader: React.FC = () => {
  const [files, setFiles] = useState<FileParams>({
    chief_complaint: null,
    history_of_present_illness: null,
    relevant_exam_findings: null,
    lab_investigation: null,
    ongoing_treatments: null,
  });

  const [report, setReport] = useState<MlReportResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const { patient } = usePatient();
  const userId = patient?.id;

  if (!userId) {
    return (
      <div className="flex justify-center items-center h-64 text-gray-600 text-lg">
        ⚠️ Please select a patient before uploading files.
      </div>
    );
  }

  const classifyFile = (file: File): keyof FileParams | null => {
    const name = file.name.toLowerCase();
    if (name.includes("chief")) return "chief_complaint";
    if (name.includes("history")) return "history_of_present_illness";
    if (name.includes("exam")) return "relevant_exam_findings";
    if (name.includes("lab")) return "lab_investigation";
    if (name.includes("treatment")) return "ongoing_treatments";
    return null;
  };

  const handleFiles = (newFiles: FileList) => {
    const fileArray = Array.from(newFiles);
    let updatedFiles = { ...files };
    const duplicateNames: string[] = [];

    fileArray.forEach((file) => {
      const category = classifyFile(file);
      if (!category) return;

      if (Object.values(updatedFiles).some((f) => f && f.name === file.name)) {
        duplicateNames.push(file.name);
        return;
      }

      updatedFiles[category] = file;
    });

    if (duplicateNames.length > 0)
      alert(`Skipped duplicates:\n${duplicateNames.join("\n")}`);

    setFiles(updatedFiles);
  };

  const handleSubmit = async () => {
    const formData = new FormData();
    Object.entries(files).forEach(([key, file]) => {
      if (file) formData.append(key, file);
    });

    if (![...formData.keys()].length) {
      alert("Please upload at least one file!");
      return;
    }

    try {
      setLoading(true);

      // Artificial delay of 10 seconds
      await new Promise((resolve) => setTimeout(resolve, 10000));

      const res = await fetch(
        `http://10.42.0.18:8080/api/analysis/diagnose/${userId}`,
        { method: "POST", body: formData }
      );

      if (!res.ok) throw new Error("Server returned error");
      const data = await res.json();

      const normalizedReport = {
        ...data,
        differential_diagnosis: Array.isArray(data.differential_diagnosis)
          ? data.differential_diagnosis
          : [data.differential_diagnosis],
      };

      if (normalizedReport.summary && normalizedReport.differential_diagnosis) {
        setReport(normalizedReport);
      } else {
        alert("Unexpected response format from server.");
        console.error("Invalid response:", data);
      }
    } catch (err) {
      alert("Error uploading files or generating report!");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (report && report.summary && report.differential_diagnosis) {
    return <MlReport report={report} />;
  }

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-10 border border-gray-200">
      <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
        🩺 Upload Clinical Notes for AI Diagnosis
      </h2>

      <div
        onDrop={(e) => {
          e.preventDefault();
          handleFiles(e.dataTransfer.files);
        }}
        onDragOver={(e) => e.preventDefault()}
        className="border-2 border-dashed border-blue-400 rounded-xl p-10 text-center cursor-pointer hover:border-blue-600 transition"
      >
        <p className="text-gray-600 mb-2 font-medium">
          Drag & Drop your PDF/DOCX files here
        </p>
        <p className="text-gray-500 text-sm mb-4">
          or click below to select files
        </p>

        <input
          type="file"
          multiple
          accept=".pdf,.docx"
          onChange={(e) => e.target.files && handleFiles(e.target.files)}
          className="hidden"
          id="fileInput"
        />
        <label
          htmlFor="fileInput"
          className="inline-block bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition cursor-pointer"
        >
          📎 Choose Files
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 text-left">
        {Object.entries(files).map(([key, file]) => (
          <div
            key={key}
            className="border p-4 rounded-md bg-gray-50 hover:bg-gray-100 transition"
          >
            <strong className="capitalize block mb-1 text-gray-700">
              {key.replaceAll("_", " ")}
            </strong>
            {file ? (
              <span className="text-green-600 text-sm">📄 {file.name}</span>
            ) : (
              <span className="text-gray-400 text-sm">No file uploaded</span>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-8">
        <button
          onClick={handleSubmit}
          disabled={loading}
          className={`flex items-center justify-center gap-2 px-8 py-3 rounded-lg text-white font-semibold shadow-md ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700"
          } transition`}
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin w-5 h-5" />
              Analyzing...
            </>
          ) : (
            "Upload & Analyze"
          )}
        </button>
      </div>
    </div>
  );
};

export default DragAndDropUploader;
