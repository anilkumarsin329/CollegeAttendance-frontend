import { Link, useLocation } from "react-router-dom";

const linksByRole = {
  admin: [
    { to: "/admin/dashboard", label: "Dashboard", icon: "📊" },
    { to: "/admin/students", label: "Students", icon: "🎓" },
    { to: "/admin/teachers", label: "Teachers", icon: "👨‍🏫" },
    { to: "/admin/subjects", label: "Subjects", icon: "📚" },
    { to: "/admin/reports", label: "Reports", icon: "📈" },
    { to: "/admin/quick-login", label: "Quick Login", icon: "🔑" },
  ],
  teacher: [
    { to: "/teacher/dashboard", label: "Dashboard", icon: "📊" },
    { to: "/teacher/mark-attendance", label: "Mark Attendance", icon: "✅" },
    { to: "/teacher/view-attendance", label: "View Attendance", icon: "📋" },
  ],
  student: [
    { to: "/student/dashboard", label: "Dashboard", icon: "📊" },
    { to: "/student/attendance", label: "My Attendance", icon: "📅" },
  ],
};

const Sidebar = ({ role }) => {
  const location = useLocation();
  return (
    <aside className="w-60 min-h-screen border-r border-slate-700 bg-slate-800 p-3">
      <nav className="space-y-1">
        {(linksByRole[role] || []).map((item) => (
          <Link
            key={item.to}
            className={`flex items-center gap-2 rounded px-3 py-2 text-sm transition-colors ${
              location.pathname === item.to
                ? "bg-slate-600 text-white font-medium"
                : "text-slate-300 hover:bg-slate-700 hover:text-white"
            }`}
            to={item.to}
          >
            <span>{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
