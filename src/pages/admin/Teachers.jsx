import { useEffect, useState } from "react";
import api from "../../api/axios";
import DashboardLayout from "../../components/DashboardLayout";
import Table from "../../components/Table";

const Teachers = () => {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    api.get("/admin/teachers").then((res) => setRows(res.data));
  }, []);

  return (
    <DashboardLayout role="admin">
      <h2 className="mb-4 text-xl font-semibold">Teachers</h2>
      <Table columns={[{ key: "name", label: "Name", render: (r) => r.userId?.name }, { key: "employeeId", label: "Employee ID" }, { key: "department", label: "Department" }]} data={rows} />
    </DashboardLayout>
  );
};

export default Teachers;
