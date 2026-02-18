import { useState, useEffect } from "react";
import { useAuth } from "../auth/AuthContext";
import { getRoutines } from "../api/routines";

import RoutinesList from "./RoutinesList";
import RoutinesForm from "./RoutinesForm";

export default function RoutinesPage() {
  const { token } = useAuth();
  const [routines, setRoutines] = useState([]);

  const syncRoutines = async () => {
    const data = await getRoutines();
    setRoutines(data);
  };

  useEffect(() => {
    syncRoutines();
  }, []);

  return (
    <>
      <h1>Routines</h1>

      <RoutinesList routines={routines} />

      {token && <RoutinesForm syncRoutines={syncRoutines} />}
    </>
  );
}
