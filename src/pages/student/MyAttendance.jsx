import { useEffect, useState } from "react";
import api from "../../api/axios";
import AttendanceCalendar from "../../components/AttendanceCalendar";
import DashboardLayout from "../../components/DashboardLayout";
import Table from "../../components/Table";

const MyAttendance = () => {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    api.get("/student/attendance").then((res) => setRows(res.data));
  }, []);
  return (
    <DashboardLayout role="student">
      <h2 className="mb-4 text-xl font-semibold">My Attendance</h2>
      <AttendanceCalendar records={rows} />
      <div className="mt-4">
        <Table columns={[{ key: "date", label: "Date", render: (r) => new Date(r.date).toLocaleDateString() }, { key: "subject", label: "Subject", render: (r) => r.subject?.name }, { key: "status", label: "Status" }]} data={rows} />
      </div>
    </DashboardLayout>
  );
};

export default MyAttendance;
