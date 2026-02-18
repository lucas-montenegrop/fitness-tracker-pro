import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const API = "https://fitnesstrac-kr.herokuapp.com/api";

export default function ActivityDetailsPage() {
  const { activityId } = useParams();
  const [activity, setActivity] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchActivity() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(`${API}/activities/${activityId}`);
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data?.error ?? "Failed to fetch activity.");
        }

        setActivity(data);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    }

    fetchActivity();
  }, [activityId]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!activity) return <p>Activity not found.</p>;

  return (
    <section>
      <h1>{activity.name}</h1>
      <p>{activity.description}</p>
      <p>
        <strong>Creator:</strong> {activity.creatorName}
      </p>
    </section>
  );
}
