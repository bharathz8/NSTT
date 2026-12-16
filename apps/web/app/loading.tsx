export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#F8F7F4]">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#0D506E] border-t-[#C9A66B]" />
        <p className="text-xs font-medium uppercase tracking-widest text-[#52636D]">Loading...</p>
      </div>
    </div>
  );
}
