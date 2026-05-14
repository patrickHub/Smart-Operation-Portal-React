type StatusBadgeProps = {
  value: string;
};

export function StatusBadge({ value }: StatusBadgeProps) {
  return (
    <span className="inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold">
      {value}
    </span>
  );
}