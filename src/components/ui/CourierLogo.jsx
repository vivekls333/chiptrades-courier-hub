import { COURIERS } from "../../constants";

export default function CourierLogo({ courier, size = 32 }) {
  const c = COURIERS[courier];
  if (!c) return null;

  return (
    <div
      className="rounded-lg flex items-center justify-center font-bold shrink-0"
      style={{
        width: size,
        height: size,
        background: c.color + "18",
        fontSize: size * 0.38,
        color: c.color,
      }}
    >
      {c.logo}
    </div>
  );
}
