import type { ProjectItem } from '../data/portfolio';

interface ProjectVisualProps {
  type: ProjectItem['schematicType'];
  accentTone: ProjectItem['accentTone'];
  previewPosterSrc?: string;
  previewVideoSrc?: string;
  previewFit?: 'cover' | 'contain';
  isHovered?: boolean;
  title: string;
}

/**
 * Renders either real attached project photography / PCB / schematic / hover video loop
 * or a precision dark-mode optical/architectural wireframe SVG when no photo exists yet.
 */
export function ProjectVisual({
  type,
  accentTone,
  previewPosterSrc,
  previewVideoSrc,
  previewFit = 'cover',
  isHovered = false,
  title,
}: ProjectVisualProps) {
  const primary = accentTone === 'amber' ? '#E09F5A' : accentTone === 'steel' ? '#8AB4D6' : '#F4F4F0';
  const secondary = accentTone === 'amber' ? '#8AB4D6' : '#E09F5A';

  if (previewPosterSrc || previewVideoSrc) {
    const posClass = type === 'stage-cinema' ? 'object-[50%_28%]' : 'object-center';
    const isContain = previewFit === 'contain';
    const fitClass = isContain ? 'object-contain p-3' : `object-cover ${posClass}`;
    const bgClass = type === 'cpu-8085' && isContain ? 'bg-[#F3F4F6]' : 'bg-[#08090C]';

    return (
      <div className={`relative w-full h-full overflow-hidden ${bgClass}`}>
        {previewPosterSrc && (
          <img
            src={previewPosterSrc}
            alt={title}
            referrerPolicy="no-referrer"
            className={`absolute inset-0 w-full h-full ${fitClass} ${
              isContain ? 'opacity-95' : 'opacity-82'
            } transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
          />
        )}
        {previewVideoSrc && isHovered && (
          <video
            src={previewVideoSrc}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full ${fitClass}`}
          />
        )}
        {!isContain && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0F1014] via-[#0F1014]/22 to-transparent"
          />
        )}
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-full overflow-hidden bg-[#0A0B0E] schematic-grid flex items-center justify-center"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 70% 30%, ${primary}14, transparent 58%)`,
        }}
      />

      {type === 'ir-wearable' && (
        <svg viewBox="0 0 420 200" className="w-full h-full p-5 opacity-92">
          <path d="M90 100 L300 48 L300 152 Z" fill={primary} fillOpacity="0.06" stroke={primary} strokeWidth="0.9" strokeDasharray="4 4" />
          <circle cx="84" cy="100" r="24" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          <circle cx="84" cy="100" r="9" fill={primary} fillOpacity="0.18" stroke={primary} strokeWidth="1.2" />
          <line x1="108" y1="100" x2="296" y2="100" stroke={primary} strokeWidth="1.2" />
          <rect x="296" y="42" width="92" height="28" rx="2" fill="#0F1014" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <text x="342" y="60" textAnchor="middle" fill="#F4F4F0" fontSize="9" fontFamily="JetBrains Mono, monospace">IR PD + BPF</text>
          <rect x="296" y="86" width="92" height="28" rx="2" fill="#0F1014" stroke={primary} strokeWidth="1" />
          <text x="342" y="104" textAnchor="middle" fill={primary} fontSize="9" fontFamily="JetBrains Mono, monospace">nRF54L15</text>
          <rect x="296" y="130" width="92" height="28" rx="2" fill="#0F1014" stroke={secondary} strokeOpacity="0.7" strokeWidth="1" />
          <text x="342" y="148" textAnchor="middle" fill={secondary} fontSize="9" fontFamily="JetBrains Mono, monospace">BLE 5.4 PAwR</text>
          <line x1="342" y1="70" x2="342" y2="86" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
          <line x1="342" y1="114" x2="342" y2="130" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
          <text x="198" y="92" textAnchor="middle" fill={primary} fontSize="8.5" fontFamily="JetBrains Mono, monospace">5.0m OPTICAL LINK</text>
          <text x="84" y="148" textAnchor="middle" fill="#8E929B" fontSize="8" fontFamily="JetBrains Mono, monospace">6-AXIS IMU</text>
          <text x="210" y="182" textAnchor="middle" fill="#6F7480" fontSize="7.5" fontFamily="JetBrains Mono, monospace">ARCHITECTURE SCHEMATIC · BENCH PHOTO PENDING</text>
        </svg>
      )}

      {type === 'hostel-ops' && (
        <svg viewBox="0 0 420 200" className="w-full h-full p-5 opacity-90">
          {Array.from({ length: 8 }).map((_, i) => {
            const x = 36 + (i % 4) * 52;
            const y = 50 + Math.floor(i / 4) * 52;
            return (
              <g key={i}>
                <rect x={x} y={y} width="40" height="38" rx="2" fill="#0F1014" stroke={i === 0 || i === 5 ? primary : 'rgba(255,255,255,0.18)'} strokeWidth="1" />
                <text x={x + 20} y={y + 23} textAnchor="middle" fill="#8E929B" fontSize="8.5" fontFamily="JetBrains Mono, monospace">B{i + 1}</text>
              </g>
            );
          })}
          <line x1="236" y1="95" x2="270" y2="95" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
          <rect x="270" y="38" width="114" height="28" rx="2" fill="#0F1014" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <text x="327" y="56" textAnchor="middle" fill="#8E929B" fontSize="8.5" fontFamily="JetBrains Mono, monospace">WARDEN TIER</text>
          <rect x="270" y="81" width="114" height="28" rx="2" fill="#0F1014" stroke={secondary} strokeWidth="1" />
          <text x="327" y="99" textAnchor="middle" fill={secondary} fontSize="8.5" fontFamily="JetBrains Mono, monospace">DEAN ESCALATION</text>
          <rect x="270" y="124" width="114" height="28" rx="2" fill="#0F1014" stroke={primary} strokeWidth="1" />
          <text x="327" y="142" textAnchor="middle" fill={primary} fontSize="8.5" fontFamily="JetBrains Mono, monospace">DIRECTOR AUDIT</text>
          <line x1="327" y1="66" x2="327" y2="81" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <line x1="327" y1="109" x2="327" y2="124" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <text x="128" y="172" textAnchor="middle" fill="#8E929B" fontSize="8" fontFamily="JetBrains Mono, monospace">8 BLOCKS · 2 MESSES · 1,700+ RESIDENTS</text>
        </svg>
      )}
    </div>
  );
}
