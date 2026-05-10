import { useEffect, useState } from "react";
import api from "../../api/axios";
import DashboardLayout from "../../components/DashboardLayout";
import Table from "../../components/Table";
import { exportToCSV } from "../../utils/helpers";

const Reports = () => {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    api.get("/admin/attendance/report").then((res) => setRows(res.data));
  }, []);

  const mapped = rows.map((r) => ({
    date: new Date(r.date).toLocaleDateString(),
    student: r.student?.userId?.name || "",
    subject: r.subject?.name || "",
    status: r.status,
  }));

  return (
    <DashboardLayout role="admin">
      <div className="mb-4 flex justify-between">
        <h2 className="text-xl font-semibold">Attendance Reports</h2>
        <button className="rounded bg-green-600 px-3 py-2 text-white" onClick={() => exportToCSV(mapped, "attendance-report.csv")}>
          Export CSV
        </button>
      </div>
      <Table columns={[{ key: "date", label: "Date" }, { key: "student", label: "Student" }, { key: "subject", label: "Subject" }, { key: "status", label: "Status" }]} data={mapped} />
    </DashboardLayout>
  );
};

export default Reports;
