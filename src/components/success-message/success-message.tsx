export function SuccessMessage({ message }: { message?: string }) {
  if (!message) {
    return null;
  }

  return (
    <p
      role="status"
      className="rounded-2xl border border-chart-1/30 bg-chart-1/10 px-4 py-3 text-sm font-medium text-chart-1"
    >
      {message}
    </p>
  );
}
