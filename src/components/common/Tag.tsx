export default function Tag({ item }: { item: string }) {
  return (
    <div className="bg-surface text-muted w-fit flex-none rounded-sm px-1.25 py-0.5 font-mono text-[11px]">
      {item}
    </div>
  );
}
