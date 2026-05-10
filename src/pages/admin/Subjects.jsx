import { useEffect, useState } from "react";
import api from "../../api/axios";
import DashboardLayout from "../../components/DashboardLayout";
import Table from "../../components/Table";

const Subjects = () => {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    api.get("/admin/subjects").then((res) => setRows(res.data));
  }, []);
  return (
    <DashboardLayout role="admin">
      <h2 className="mb-4 text-xl font-semibold">Subjects</h2>
      <Table columns={[{ key: "name", label: "Name" }, { key: "code", label: "Code" }, { key: "department", label: "Department" }, { key: "semester", label: "Semester" }]} data={rows} />
    </DashboardLayout>
  );
};

export default Subjects;
