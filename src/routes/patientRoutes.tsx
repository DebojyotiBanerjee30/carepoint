import type { RouteObject } from "react-router";
import { Navigate } from "react-router";

import PatientLayout from "../layouts/PatientLayout";
import DashboardPage from "../pages/patient/DashboardPage";
import AppointmentsPage from "../pages/patient/AppointmentsPage";
import DoctorsPage from "../pages/patient/DoctorsPage";

const patientRoutes: RouteObject[] = [
  {
    path: "/patient",
    element: <PatientLayout />,

    children: [
      {
        index: true,
        element: <Navigate to="dashboard" replace />,
      },
      {
        path: "dashboard",
        element: <DashboardPage />,
      },
      {
        path: "appointments",
        element: <AppointmentsPage />,
      },
      {
        path: "doctors",
        element: <DoctorsPage />,
      },
    ],
  },
];

export default patientRoutes;
