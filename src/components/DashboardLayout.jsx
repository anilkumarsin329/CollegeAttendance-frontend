import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const DashboardLayout = ({ role, children }) => (
  <div className="min-h-screen bg-gray-50">
    <Navbar />
    <div className="flex">
      <Sidebar role={role} />
      <main className="flex-1 p-4">{children}</main>
    </div>
  </div>
);

export default DashboardLayout;
