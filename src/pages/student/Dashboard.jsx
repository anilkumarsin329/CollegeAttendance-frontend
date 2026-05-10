import { useEffect, useState } from "react";
import api from "../../api/axios";
import Card from "../../components/Card";
import DashboardLayout from "../../components/DashboardLayout";

const Dashboard = () => {
  const [data, setData] = useState({ percentage: 0, recent: [] });
  useEffect(() => {
    api.get("/student/dashboard").then((res) => setData(res.data));
  }, []);
  return (
    <DashboardLayout role="student">
      <div className="grid gap-4 md:grid-cols-3">
        <Card title="Overall Attendance %" value={`${data.percentage}%`} />
      </div>
      <div className="mt-4 rounded border border-gray-200 bg-white p-4">
        <h2 className="mb-3 font-semibold">Recent Attendance</h2>
        {data.recent.map((r) => (
          <p key={r._id} className="text-sm text-gray-700">{new Date(r.date).toLocaleDateString()} - {r.status}</p>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
