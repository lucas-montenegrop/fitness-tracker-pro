import { useEffect, useState } from "react";
import { createSet } from "../api/sets";
import { getActivities } from "../api/activities";
import { useAuth } from "../auth/AuthContext";

export default function SetForm({ routineId, syncRoutine }) {
  const { token } = useAuth();

  const [activities, setActivities] = useState([]);
  const [error, setError] = useState(null);

  // Load activities for dropdown
  useEffect(() => {
    async function loadActivities() {
      const data = await getActivities();
      setActivities(data);
    }
    loadActivities();
  }, []);

  const tryCreateSet = async (formData) => {
    try {
      setError(null);

      const activityId = Number(formData.get("activityId"));
      const count = Number(formData.get("count"));

      await createSet(token, {
        routineId: Number(routineId),
        activityId,
        count,
      });

      await syncRoutine(); // refresh routine after adding
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <>
      <h2>Add a new set</h2>

      <form action={tryCreateSet}>
        <label>
          Activity
          <select name="activityId" required defaultValue="">
            <option value="" disabled>
              Select activity
            </option>
            {activities.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Reps
          <input type="number" name="count" min="1" required />
        </label>

        <button>Add set</button>
      </form>

      {error && <p role="alert">{error}</p>}
    </>
  );
}
