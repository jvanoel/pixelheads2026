export function ArrowIcon({ direction = "diagonal" }: { direction?: "down" | "diagonal" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {direction === "down" ? (
        <path d="M12 4v15m0 0 6-6m-6 6-6-6" />
      ) : (
        <path d="M7 17 17 7m0 0H9m8 0v8" />
      )}
    </svg>
  );
}
