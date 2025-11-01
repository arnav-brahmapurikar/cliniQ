import { motion } from "framer-motion";
import DragAndDropUploader from "../components/DragAndDrop";

const UploadDiagnose = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="p-8 min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex flex-col items-center"
    >
      <div className="max-w-4xl w-full bg-white/80 backdrop-blur-xl shadow-xl rounded-3xl p-10 border border-blue-100">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-blue-700 mb-3 tracking-tight">
            Upload Medical Files
          </h2>
          <p className="text-gray-600 text-lg">
            Drop or upload clinical notes, lab results, or medical reports to
            generate an AI-powered summary and diagnosis.
          </p>
        </div>

        <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-inner p-6 hover:shadow-lg transition-shadow duration-300">
          <DragAndDropUploader />
        </div>

        <div className="mt-10 text-center text-gray-500 text-sm">
          <p>
            Supported formats: <span className="font-medium text-gray-700">PDF, DOCX, TXT</span>
          </p>
          <p>Maximum file size: 25MB</p>
        </div>
      </div>
    </motion.div>
  );
};

export default UploadDiagnose;
