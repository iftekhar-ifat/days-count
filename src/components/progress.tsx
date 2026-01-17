export default function Progress({ percentage }: { percentage: number }) {
  return (
    <div className="w-full max-w-md flex flex-col gap-2">
      <div className="relative h-5 overflow-hidden">
        <div
          className="absolute h-full bg-rose-500 transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
        <div className="absolute inset-0 flex items-center justify-center text-sm text-foreground font-semibold p-1">
          <span
            className={
              percentage >= 60 ? "text-primary-foreground" : "text-primary"
            }
          >
            {percentage.toFixed(1)}% complete
          </span>
        </div>
      </div>
    </div>
  );
}
