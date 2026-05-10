import DashboardLayout from "../../components/DashboardLayout";

const accounts = [
  { role: "Teacher 1", email: "teacher1@college.com", password: "teacher123", color: "bg-emerald-600" },
  { role: "Teacher 2", email: "teacher2@college.com", password: "teacher123", color: "bg-emerald-600" },
  { role: "Teacher 3", email: "teacher3@college.com", password: "teacher123", color: "bg-emerald-600" },
  { role: "Student 1", email: "student1@college.com", password: "student123", color: "bg-blue-600" },
  { role: "Student 2", email: "student2@college.com", password: "student123", color: "bg-blue-600" },
  { role: "Student 3", email: "student3@college.com", password: "student123", color: "bg-blue-600" },
];

const QuickLogin = () => {
  const openLogin = (email, password) => {
    const url = `${window.location.origin}/?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}&autologin=1`;
    window.open(url, "_blank");
  };

  return (
    <DashboardLayout role="admin">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Quick Login</h2>
        <p className="text-sm text-gray-500">Open teacher or student accounts in a new tab</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {accounts.map((acc) => (
          <div key={acc.email} className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
              <span className={`rounded px-2 py-0.5 text-xs text-white ${acc.color}`}>{acc.role}</span>
            </div>
            <p className="text-sm text-gray-700">{acc.email}</p>
            <p className="mb-3 text-xs text-gray-400">{acc.password}</p>
            <button
              onClick={() => openLogin(acc.email, acc.password)}
              className="w-full rounded bg-indigo-600 py-1.5 text-sm text-white hover:bg-indigo-700"
            >
              Open in New Tab →
            </button>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default QuickLogin;
