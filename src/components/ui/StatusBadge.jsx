import { SYSTEM_STATUSES } from "../../constants";
import Badge from "./Badge";

export default function StatusBadge({ status }) {
  const c = SYSTEM_STATUSES[status];
  if (!c) return null;

  return (
    <Badge bg={c.bg} color={c.color}>
      <span
        className="inline-block rounded-full"
        style={{ width: 6, height: 6, background: c.dot }}
      />
      {c.label}
    </Badge>
  );
}
