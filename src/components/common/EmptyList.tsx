interface EmptyListProps {
  icon: React.ReactNode;
  title: string;
  description?: string;
  bottomContent?: React.ReactNode;
}

export default function EmptyList({
  icon,
  title,
  description,
  bottomContent
}: EmptyListProps) {
  return (
    <div className="border-line bg-card mx-6 flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-5 py-20">
      <div className="bg-surface text-muted mb-2 flex items-center justify-center rounded-lg p-3">
        {icon}
      </div>
      <p className="text-deep font-semibold">{title}</p>
      {description && (
        <div className="text-ink text-center text-sm whitespace-pre-wrap">
          {description}
        </div>
      )}
      {bottomContent && <div className="mt-3">{bottomContent}</div>}
    </div>
  );
}
