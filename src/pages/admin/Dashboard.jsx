import { useEffect, useState } from "react";
import { BarChart, Bar, CartesianGrid, Line, LineChart, Pie, PieChart, Tooltip, XAxis, YAxis } from "recharts";
import api from "../../api/axios";
import Card from "../../components/Card";
import DashboardLayout from "../../components/DashboardLayout";

const Dashboard = () => {
  const [stats, setStats] = useState({ students: 0, teachers: 0, subjects: 0, overallAttendance: 0 });
  useEffect(() => {
    api.get("/admin/dashboard").then((res) => setStats(res.data));
  }, []);

  return (
    <DashboardLayout role="admin">
      <div className="grid gap-4 md:grid-cols-4">
        <Card title="Total Students" value={stats.students} />
        <Card title="Total Teachers" value={stats.teachers} />
        <Card title="Total Subjects" value={stats.subjects} />
        <Card title="Overall Attendance %" value={`${stats.overallAttendance}%`} />
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="rounded bg-white p-4 shadow"><LineChart width={300} height={200} data={[{ day: "Mon", v: 72 }, { day: "Tue", v: 78 }, { day: "Wed", v: 80 }, { day: "Thu", v: 74 }, { day: "Fri", v: stats.overallAttendance }]}><XAxis dataKey="day" /><YAxis /><Tooltip /><Line type="monotone" dataKey="v" stroke="#2563eb" /></LineChart></div>
        <div className="rounded bg-white p-4 shadow"><BarChart width={300} height={200} data={[{ name: "Math", v: 82 }, { name: "Physics", v: 76 }, { name: "Chem", v: 79 }]}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="v" fill="#2563eb" /></BarChart></div>
        <div className="rounded bg-white p-4 shadow"><PieChart width={300} height={200}><Pie data={[{ name: "Present", value: stats.overallAttendance }, { name: "Absent", value: 100 - stats.overallAttendance }]} dataKey="value" cx="50%" cy="50%" outerRadius={70} fill="#16a34a" /><Tooltip /></PieChart></div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
