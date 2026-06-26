"use client";

interface ProgressBarProps {
  value: number;
}

export default function ProgressBar({
  value,
}: ProgressBarProps) {
  return (
    <div className="mt-8 w-full">
      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
        <div
          className="h-full rounded-full bg-[#E2CEF6] transition-all duration-500"
          style={{
            width: `${value}%`,
          }}
        />
      </div>

      <p className="mt-3 text-right font-mono text-sm text-[#E2CEF6]">
        {value}%
      </p>
    </div>
  );
}