import { useEffect, useState } from "react";
import api from "../../api/axios";
import Card from "../../components/Card";
import DashboardLayout from "../../components/DashboardLayout";

const Dashboard = () => {
  const [data, setData] = useState({ subjectCount: 0, subjects: [] });
  useEffect(() => {
    api.get("/teacher/dashboard").then((res) => setData(res.data));
  }, []);
  return (
    <DashboardLayout role="teacher">
      <div className="grid gap-4 md:grid-cols-3">
        <Card title="Assigned Subjects" value={data.subjectCount} />
      </div>
      <div className="mt-4 rounded border border-gray-200 bg-white p-4">
        <h2 className="mb-3 font-semibold">My Subjects</h2>
        <ul className="space-y-1 text-sm">
          {data.subjects?.map((s) => (
            <li key={s._id}>{s.name} ({s.code})</li>
          ))}
        </ul>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
