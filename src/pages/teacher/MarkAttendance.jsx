import { useEffect, useState } from "react";
import api from "../../api/axios";
import DashboardLayout from "../../components/DashboardLayout";

const MarkAttendance = () => {
  const [subjects, setSubjects] = useState([]);
  const [subjectId, setSubjectId] = useState("");
  const [students, setStudents] = useState([]);
  const [records, setRecords] = useState({});

  useEffect(() => {
    api.get("/teacher/subjects").then((res) => {
      setSubjects(res.data);
      if (res.data[0]) setSubjectId(res.data[0]._id);
    });
  }, []);

  useEffect(() => {
    if (!subjectId) return;
    api.get(`/teacher/students/${subjectId}`).then((res) => setStudents(res.data));
  }, [subjectId]);

  const submit = async () => {
    const payload = students.map((s) => ({ studentId: s._id, status: records[s._id] || "present" }));
    await api.post("/teacher/attendance", { subjectId, date: new Date().toISOString(), records: payload });
    alert("Attendance submitted");
  };

  return (
    <DashboardLayout role="teacher">
      <h2 className="mb-4 text-xl font-semibold">Mark Attendance</h2>
      <select className="mb-4 rounded border border-gray-300 p-2" value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
        {subjects.map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}
      </select>
      <div className="space-y-2 rounded bg-white p-4 shadow">
        {students.map((s) => (
          <div key={s._id} className="flex items-center justify-between">
            <span>{s.userId?.name}</span>
            <select value={records[s._id] || "present"} onChange={(e) => setRecords((p) => ({ ...p, [s._id]: e.target.value }))} className="rounded border border-gray-300 p-1">
              <option value="present">Present</option>
              <option value="absent">Absent</option>
              <option value="late">Late</option>
            </select>
          </div>
        ))}
      </div>
      <button className="mt-4 rounded bg-blue-600 px-4 py-2 text-white" onClick={submit}>Submit Attendance</button>
    </DashboardLayout>
  );
};

export default MarkAttendance;
