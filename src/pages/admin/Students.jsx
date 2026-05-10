import { useEffect, useState } from "react";
import api from "../../api/axios";
import DashboardLayout from "../../components/DashboardLayout";
import Modal from "../../components/Modal";
import Table from "../../components/Table";

const initialForm = { name: "", email: "", rollNo: "", class: "BSc", department: "Science", semester: 2, phone: "" };

const Students = () => {
  const [rows, setRows] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(initialForm);

  const load = () => api.get("/admin/students?limit=100").then((res) => setRows(res.data.items));
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/admin/students", form);
    setOpen(false);
    setForm(initialForm);
    load();
  };

  return (
    <DashboardLayout role="admin">
      <div className="mb-4 flex justify-between">
        <h2 className="text-xl font-semibold">Students</h2>
        <button className="rounded bg-blue-600 px-3 py-2 text-white" onClick={() => setOpen(true)}>Add Student</button>
      </div>
      <Table columns={[{ key: "name", label: "Name", render: (r) => r.userId?.name }, { key: "rollNo", label: "Roll No" }, { key: "class", label: "Class" }, { key: "department", label: "Department" }]} data={rows} />
      <Modal open={open} title="Add Student" onClose={() => setOpen(false)}>
        <form className="grid gap-2" onSubmit={submit}>
          {Object.keys(initialForm).map((k) => (
            <input key={k} placeholder={k} className="rounded border border-gray-300 p-2" value={form[k]} onChange={(e) => setForm((p) => ({ ...p, [k]: e.target.value }))} />
          ))}
          <button className="rounded bg-blue-600 py-2 text-white">Create</button>
        </form>
      </Modal>
    </DashboardLayout>
  );
};

export default Students;
