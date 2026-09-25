export default function NoteDetailInfoItem({
  label,
  value
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-muted min-w-0">{label}</span>
      <span className="text-ink m-0">{value}</span>
    </div>
  );
}
