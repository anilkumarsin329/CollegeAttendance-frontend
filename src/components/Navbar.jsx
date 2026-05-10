import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  return (
    <header className="flex items-center justify-between border-b border-indigo-800 bg-indigo-900 px-4 py-3">
      <div className="flex items-center gap-2">
        <img src="/Logo.png" alt="logo" className="h-8 w-8 rounded" />
        <span className="font-semibold text-white">College Attendance Portal</span>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm text-indigo-200">{user?.name}</span>
        <span className="rounded bg-indigo-700 px-2 py-0.5 text-xs text-indigo-100 capitalize">{user?.role}</span>
        <button className="rounded bg-red-500 px-3 py-1.5 text-sm text-white hover:bg-red-600" onClick={logout}>
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;
