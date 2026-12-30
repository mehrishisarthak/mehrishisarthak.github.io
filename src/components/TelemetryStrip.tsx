import { TELEMETRY_READOUTS } from '../data/portfolio';

export function TelemetryStrip() {
  return (
    <section
      aria-label="Key milestones and outcomes"
      className="relative bg-[#050507] border-y border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 py-8 sm:py-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-6 gap-x-6">
          {TELEMETRY_READOUTS.map((item) => {
            const accentClass =
              item.tone === 'amber'
                ? 'text-[#E09F5A]'
                : item.tone === 'steel'
                  ? 'text-[#8AB4D6]'
                  : 'text-[#F4F4F0]';

            return (
              <div
                key={item.label}
                className="flex flex-col gap-1.5 border-t border-white/[0.08] pt-3 lg:border-t-0 lg:pt-0 lg:border-l lg:first:border-l-0 lg:pl-5 lg:first:pl-0"
              >
                <span
                  className={`font-mono text-lg sm:text-xl font-medium tracking-tight tabular-nums ${accentClass}`}
                >
                  {item.value}
                </span>
                <span className="font-mono text-[11px] tracking-wide text-[#8E929B]">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
