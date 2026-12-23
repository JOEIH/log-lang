export default function Tag({ item }: { item: string }) {
  return (
    <div className="bg-deep w-fit flex-none rounded-xs px-1.25 py-0.5 text-[11px] text-white">
      {item}
    </div>
  );
}
