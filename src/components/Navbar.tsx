export default function Navbar({ onLogout }: { onLogout: () => void }) {
  return (
    <header className="flex justify-between items-center bg-white px-6 py-3 border-b shadow-sm">
      <h2 className="text-lg font-semibold text-gray-800">Clinical Summary Dashboard</h2>
      <button
        onClick={onLogout}
        className="px-4 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Logout
      </button>
    </header>
  );
}
