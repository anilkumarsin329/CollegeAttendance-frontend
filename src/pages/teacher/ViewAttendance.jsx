import { useEffect, useState } from "react";
import api from "../../api/axios";
import DashboardLayout from "../../components/DashboardLayout";
import Table from "../../components/Table";

const ViewAttendance = () => {
  const [subjects, setSubjects] = useState([]);
  const [subjectId, setSubjectId] = useState("");
  const [rows, setRows] = useState([]);

  useEffect(() => {
    api.get("/teacher/subjects").then((res) => {
      setSubjects(res.data);
      if (res.data[0]) setSubjectId(res.data[0]._id);
    });
  }, []);

  useEffect(() => {
    if (!subjectId) return;
    api.get(`/teacher/attendance/${subjectId}`).then((res) => setRows(res.data));
  }, [subjectId]);

  return (
    <DashboardLayout role="teacher">
      <h2 className="mb-4 text-xl font-semibold">Attendance History</h2>
      <select className="mb-4 rounded border border-gray-300 p-2" value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
        {subjects.map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}
      </select>
      <Table columns={[{ key: "date", label: "Date", render: (r) => new Date(r.date).toLocaleDateString() }, { key: "student", label: "Student", render: (r) => r.student?.userId?.name }, { key: "status", label: "Status" }]} data={rows} />
    </DashboardLayout>
  );
};

export default ViewAttendance;
