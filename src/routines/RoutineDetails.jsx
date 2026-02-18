import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getRoutines, deleteRoutine } from "../api/routines";
import { useAuth } from "../auth/AuthContext";

import SetForm from "../sets/SetForm";
import SetList from "../sets/SetList";

export default function RoutineDetails() {
  const { token } = useAuth();
  const { routineId } = useParams();
  const navigate = useNavigate();

  const [routine, setRoutine] = useState(null);
  const [error, setError] = useState(null);

  // Fetch all routines, then find the one we need
  const syncRoutine = async () => {
    const routines = await getRoutines();
    const found = routines.find(r => r.id === Number(routineId));
    setRoutine(found);
  };

  useEffect(() => {
    syncRoutine();
  }, [routineId]);

  const tryDelete = async () => {
    try {
      await deleteRoutine(token, routineId);
      navigate("/routines");
    } catch (e) {
      setError(e.message);
    }
  };

  if (!routine) return <p>Loading...</p>;

  return (
    <>
      <h1>{routine.name}</h1>
      <p>by {routine.creatorName}</p>
      <p>{routine.goal}</p>

      {token && <button onClick={tryDelete}>Delete</button>}
      {error && <p role="alert">{error}</p>}

      <SetList sets={routine.sets} syncRoutine={syncRoutine} />
      {token && (
        <SetForm routineId={routineId} syncRoutine={syncRoutine} />
      )}
    </>
  );
}
