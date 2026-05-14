type DataStateProps = {
  loading?: boolean;
  error?: unknown;
  empty?: boolean;
  emptyMessage?: string;
  children: React.ReactNode;
};

export function DataState({
  loading,
  error,
  empty,
  emptyMessage = "No data found.",
  children,
}: DataStateProps) {
  if (loading) {
    return <div className="rounded-xl border bg-white p-6 text-sm">Loading...</div>;
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
        Something went wrong while loading data.
      </div>
    );
  }

  if (empty) {
    return <div className="rounded-xl border bg-white p-6 text-sm">{emptyMessage}</div>;
  }

  return <>{children}</>;
}