import { Routes, Route } from "react-router-dom";

import Register from "./auth/Register";
import Login from "./auth/Login";

import ActivitiesPage from "./activities/ActivitiesPage";
import ActivityDetailsPage from "./activities/ActivityDetailsPage";

import Layout from "./layout/Layout";

import RoutinesPage from "./routines/RoutinesPage";
import RoutineDetails from "./routines/RoutineDetails";

import Error404 from "./Error404.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route path="activities/:activityId" element={<ActivityDetailsPage />} />
        <Route path="routines" element={<RoutinesPage />} />
        <Route path="routines/:routineId" element={<RoutineDetails />} />

        <Route path="register" element={<Register />} />
        <Route path="login" element={<Login />} />
        <Route path="activities" element={<ActivitiesPage />} />

        <Route path="*" element={<Error404 />} />
      </Route>
    </Routes>
  );
}
