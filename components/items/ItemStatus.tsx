export function ItemStatus({
  loading,
  error,
}: {
  loading: boolean;
  error: string | null;
}) {
  if (loading) {
    return (
      <p className="items-status" role="status">
        Loading items…
      </p>
    );
  }

  if (error) {
    return (
      <p className="items-status items-status-error" role="alert">
        {error}
      </p>
    );
  }

  return null;
}
