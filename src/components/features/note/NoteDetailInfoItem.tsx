export default function NoteDetailInfoItem({
  label,
  value
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="flex gap-2 text-sm">
      <span className="text-muted">{label}</span>
      <span className="text-ink">{value}</span>
    </div>
  );
}
