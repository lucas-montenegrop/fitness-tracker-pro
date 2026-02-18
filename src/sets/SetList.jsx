import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { deleteSet } from "../api/sets";

export default function SetList({ sets, syncRoutine }) {
  const { token } = useAuth();
  const [error, setError] = useState(null);

  const tryDeleteSet = async (setId) => {
    try {
      setError(null);
      await deleteSet(token, setId);
      await syncRoutine(); // refresh routine after deletion
    } catch (e) {
      setError(e.message);
    }
  };

  if (!sets || sets.length === 0) {
    return <p>No sets yet — add a set to this routine.</p>;
  }

  return (
    <>
      <h2>Sets</h2>
      {error && <p role="alert">{error}</p>}

      <ul>
        {sets.map((set) => (
          <li key={set.id}>
            <p>
              <strong>{set.name}</strong> — {set.description}
            </p>
            <p>Reps: {set.count}</p>

            {token && (
              <button onClick={() => tryDeleteSet(set.id)}>
                Delete set
              </button>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
