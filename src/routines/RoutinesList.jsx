import { Link } from "react-router-dom";

export default function RoutinesList({ routines }) {
  return (
    <ul>
      {routines.map((r) => (
        <li key={r.id}>
          <Link to={`/routines/${r.id}`}>{r.name}</Link>
        </li>
      ))}
    </ul>
  );
}


