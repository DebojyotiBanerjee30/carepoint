import { Outlet } from "react-router";

import { patientNavigation } from "../config/navigation";
import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";

const PatientLayout = () => {
  return (
    <div className="flex min-h-screen flex-col gap-2 bg-slate-50 p-4">
      <Header userName="Rahul Sharma" userRole="Patient" />
      <div className="flex flex-1 flex-col md:flex-row">
        <Sidebar items={patientNavigation} />

        <main className="min-w-0 flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default PatientLayout;
