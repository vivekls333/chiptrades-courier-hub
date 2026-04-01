export default function Badge({ children, bg, color, small }) {
  return (
    <span
      className="inline-flex items-center gap-1 font-semibold rounded-full uppercase whitespace-nowrap tracking-wide"
      style={{
        fontSize: small ? 10 : 11,
        padding: small ? "2px 8px" : "3px 10px",
        background: bg,
        color: color,
        letterSpacing: 0.3,
      }}
    >
      {children}
    </span>
  );
}
