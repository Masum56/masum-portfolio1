import type { ExplorationPlate, ProjectItem } from "../data/portfolio";

interface ProjectArtworkProps {
  artworkId: ProjectItem["artworkId"];
}

export function ProjectArtwork({ artworkId }: ProjectArtworkProps) {
  switch (artworkId) {
    case "bakihisab":
      return (
        <svg
          viewBox="0 0 800 480"
          className="h-full w-full object-cover"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="bh-accent" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#89AACC" />
              <stop offset="100%" stopColor="#4E85BF" />
            </linearGradient>
            <linearGradient id="bh-surface" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#161616" />
              <stop offset="100%" stopColor="#0C0C0C" />
            </linearGradient>
          </defs>
          <rect width="800" height="480" fill="#0B0B0B" />
          {/* Architectural grid */}
          <g stroke="#1C1C1C" strokeWidth="1">
            <line x1="160" y1="0" x2="160" y2="480" />
            <line x1="320" y1="0" x2="320" y2="480" />
            <line x1="480" y1="0" x2="480" y2="480" />
            <line x1="640" y1="0" x2="640" y2="480" />
            <line x1="0" y1="120" x2="800" y2="120" />
            <line x1="0" y1="240" x2="800" y2="240" />
            <line x1="0" y1="360" x2="800" y2="360" />
          </g>
          {/* Abstract ledger cards */}
          <rect
            x="92"
            y="72"
            width="368"
            height="336"
            rx="16"
            fill="url(#bh-surface)"
            stroke="#262626"
            strokeWidth="1.2"
          />
          <rect x="120" y="106" width="112" height="10" rx="5" fill="#2A2A2A" />
          <rect x="120" y="132" width="196" height="24" rx="6" fill="#F5F5F5" fillOpacity="0.9" />
          <rect x="120" y="180" width="312" height="1" fill="#222222" />
          {/* Ledger rows */}
          <g>
            <rect x="120" y="206" width="144" height="10" rx="5" fill="#525252" />
            <rect x="352" y="206" width="80" height="10" rx="5" fill="url(#bh-accent)" />
            <rect x="120" y="248" width="168" height="10" rx="5" fill="#404040" />
            <rect x="366" y="248" width="66" height="10" rx="5" fill="#737373" />
            <rect x="120" y="290" width="128" height="10" rx="5" fill="#404040" />
            <rect x="358" y="290" width="74" height="10" rx="5" fill="#737373" />
            <rect x="120" y="332" width="156" height="10" rx="5" fill="#404040" />
            <rect x="348" y="332" width="84" height="10" rx="5" fill="url(#bh-accent)" fillOpacity="0.7" />
          </g>
          {/* Secondary stacked card */}
          <rect
            x="496"
            y="120"
            width="216"
            height="240"
            rx="16"
            fill="#121212"
            stroke="#262626"
            strokeWidth="1.2"
          />
          <circle cx="540" cy="172" r="18" fill="url(#bh-accent)" fillOpacity="0.22" stroke="url(#bh-accent)" strokeWidth="1.2" />
          <rect x="524" y="214" width="120" height="12" rx="6" fill="#F5F5F5" fillOpacity="0.82" />
          <rect x="524" y="238" width="156" height="8" rx="4" fill="#3A3A3A" />
          <rect x="524" y="292" width="160" height="36" rx="18" fill="url(#bh-accent)" fillOpacity="0.16" stroke="url(#bh-accent)" strokeWidth="1" />
        </svg>
      );

    case "editorial-system":
      return (
        <svg
          viewBox="0 0 600 640"
          className="h-full w-full object-cover"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="es-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#89AACC" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#4E85BF" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <rect width="600" height="640" fill="#0C0C0C" />
          <circle cx="300" cy="300" r="188" fill="none" stroke="#222222" strokeWidth="1" />
          <circle cx="300" cy="300" r="136" fill="url(#es-grad)" stroke="#2C2C2C" strokeWidth="1" />
          <line x1="72" y1="300" x2="528" y2="300" stroke="#242424" strokeWidth="1" />
          <line x1="300" y1="64" x2="300" y2="576" stroke="#242424" strokeWidth="1" />
          <rect x="132" y="132" width="336" height="336" rx="8" fill="none" stroke="#2A2A2A" strokeWidth="1" strokeDasharray="4 6" />
          <text
            x="300"
            y="318"
            textAnchor="middle"
            fill="#F5F5F5"
            fillOpacity="0.88"
            fontFamily="Georgia, serif"
            fontStyle="italic"
            fontSize="74"
          >
            Aa
          </text>
        </svg>
      );

    case "growth-playbook":
      return (
        <svg
          viewBox="0 0 640 420"
          className="h-full w-full object-cover"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="gp-line" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#89AACC" />
              <stop offset="100%" stopColor="#4E85BF" />
            </linearGradient>
            <linearGradient id="gp-area" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#89AACC" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0A0A0A" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="640" height="420" fill="#0B0B0B" />
          <g stroke="#1C1C1C" strokeWidth="1">
            <line x1="0" y1="105" x2="640" y2="105" />
            <line x1="0" y1="210" x2="640" y2="210" />
            <line x1="0" y1="315" x2="640" y2="315" />
            <line x1="160" y1="0" x2="160" y2="420" />
            <line x1="320" y1="0" x2="320" y2="420" />
            <line x1="480" y1="0" x2="480" y2="420" />
          </g>
          <path
            d="M 48 332 C 156 320, 210 252, 312 224 C 402 198, 470 132, 592 96 L 592 380 L 48 380 Z"
            fill="url(#gp-area)"
          />
          <path
            d="M 48 332 C 156 320, 210 252, 312 224 C 402 198, 470 132, 592 96"
            fill="none"
            stroke="url(#gp-line)"
            strokeWidth="2.5"
          />
          <circle cx="312" cy="224" r="5" fill="#F5F5F5" />
          <circle cx="592" cy="96" r="6" fill="#89AACC" />
        </svg>
      );

    case "prompt-studio":
      return (
        <svg
          viewBox="0 0 640 420"
          className="h-full w-full object-cover"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="ps-accent" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#89AACC" />
              <stop offset="100%" stopColor="#4E85BF" />
            </linearGradient>
          </defs>
          <rect width="640" height="420" fill="#0B0B0B" />
          <g stroke="#242424" strokeWidth="1.2">
            <line x1="140" y1="210" x2="320" y2="120" />
            <line x1="140" y1="210" x2="320" y2="300" />
            <line x1="320" y1="120" x2="500" y2="210" />
            <line x1="320" y1="300" x2="500" y2="210" />
            <line x1="320" y1="120" x2="320" y2="300" />
          </g>
          <rect x="88" y="182" width="104" height="56" rx="12" fill="#141414" stroke="#2D2D2D" />
          <rect x="268" y="92" width="104" height="56" rx="12" fill="#141414" stroke="#2D2D2D" />
          <rect x="268" y="272" width="104" height="56" rx="12" fill="#141414" stroke="#2D2D2D" />
          <rect x="448" y="182" width="104" height="56" rx="12" fill="#141414" stroke="url(#ps-accent)" strokeWidth="1.5" />
          <circle cx="140" cy="210" r="6" fill="#858585" />
          <circle cx="320" cy="120" r="6" fill="#89AACC" />
          <circle cx="320" cy="300" r="6" fill="#4E85BF" />
          <circle cx="500" cy="210" r="7" fill="#F5F5F5" />
        </svg>
      );
  }
}

interface ExplorationArtworkProps {
  artworkId: ExplorationPlate["artworkId"];
}

export function ExplorationArtwork({ artworkId }: ExplorationArtworkProps) {
  switch (artworkId) {
    case "signal-grid":
      return (
        <svg viewBox="0 0 600 720" className="h-full w-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="sg-wave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#89AACC" />
              <stop offset="100%" stopColor="#4E85BF" />
            </linearGradient>
          </defs>
          <rect width="600" height="720" fill="#0E0E0E" />
          <g stroke="#1B1B1B" strokeWidth="1">
            {Array.from({ length: 11 }).map((_, idx) => {
              const y = 60 + idx * 60;
              return <line key={y} x1="40" y1={y} x2="560" y2={y} />;
            })}
            {Array.from({ length: 9 }).map((_, idx) => {
              const x = 60 + idx * 60;
              return <line key={x} x1={x} y1="40" x2={x} y2="680" />;
            })}
          </g>
          <path
            d="M 40 360 Q 110 200, 180 360 T 320 360 T 460 360 T 560 360"
            fill="none"
            stroke="url(#sg-wave)"
            strokeWidth="2.4"
          />
          <path
            d="M 40 360 Q 110 460, 180 360 T 320 360 T 460 360 T 560 360"
            fill="none"
            stroke="#F5F5F5"
            strokeOpacity="0.3"
            strokeWidth="1.2"
          />
        </svg>
      );

    case "serif-study":
      return (
        <svg viewBox="0 0 600 720" className="h-full w-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="ss-accent" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#89AACC" />
              <stop offset="100%" stopColor="#4E85BF" />
            </linearGradient>
          </defs>
          <rect width="600" height="720" fill="#111111" />
          <rect x="48" y="48" width="504" height="624" rx="12" fill="none" stroke="#232323" />
          <text
            x="300"
            y="340"
            textAnchor="middle"
            fill="#F5F5F5"
            fontFamily="Georgia, serif"
            fontSize="168"
          >
            M.
          </text>
          <text
            x="300"
            y="436"
            textAnchor="middle"
            fill="url(#ss-accent)"
            fontFamily="Georgia, serif"
            fontStyle="italic"
            fontSize="44"
          >
            editorial form
          </text>
          <line x1="140" y1="490" x2="460" y2="490" stroke="#262626" strokeWidth="1" />
        </svg>
      );

    case "ledger-geometry":
      return (
        <svg viewBox="0 0 600 720" className="h-full w-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="lg-bar" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#89AACC" />
              <stop offset="100%" stopColor="#4E85BF" />
            </linearGradient>
          </defs>
          <rect width="600" height="720" fill="#0D0D0D" />
          <rect x="76" y="104" width="448" height="512" rx="14" fill="#141414" stroke="#252525" />
          <rect x="116" y="156" width="180" height="12" rx="6" fill="#F5F5F5" fillOpacity="0.85" />
          <rect x="116" y="188" width="368" height="2" fill="#222222" />
          {[0, 1, 2, 3, 4, 5].map((row) => (
            <g key={row} transform={`translate(116, ${226 + row * 56})`}>
              <rect width={120 + (row % 3) * 32} height="10" rx="5" fill="#323232" />
              <rect
                x="276"
                width="92"
                height="10"
                rx="5"
                fill={row === 1 || row === 4 ? "url(#lg-bar)" : "#454545"}
              />
            </g>
          ))}
        </svg>
      );

    case "horizon-gradient":
      return (
        <svg viewBox="0 0 600 720" className="h-full w-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="hg-sky" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#89AACC" stopOpacity="0.45" />
              <stop offset="52%" stopColor="#4E85BF" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0A0A0A" />
            </linearGradient>
          </defs>
          <rect width="600" height="720" fill="#0A0A0A" />
          <rect x="48" y="48" width="504" height="360" rx="12" fill="url(#hg-sky)" />
          <line x1="48" y1="408" x2="552" y2="408" stroke="#89AACC" strokeOpacity="0.45" strokeWidth="1.5" />
          <rect x="48" y="424" width="504" height="248" rx="12" fill="#111111" stroke="#222222" />
          <circle cx="300" cy="240" r="84" fill="none" stroke="#F5F5F5" strokeOpacity="0.25" />
        </svg>
      );

    case "prompt-lattice":
      return (
        <svg viewBox="0 0 600 720" className="h-full w-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="pl-node" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#89AACC" />
              <stop offset="100%" stopColor="#4E85BF" />
            </linearGradient>
          </defs>
          <rect width="600" height="720" fill="#0C0C0C" />
          <g stroke="#242424" strokeWidth="1.2">
            <polygon points="300,120 470,220 470,420 300,520 130,420 130,220" fill="none" />
            <polygon points="300,190 408,255 408,385 300,450 192,385 192,255" fill="none" />
            <line x1="300" y1="120" x2="300" y2="520" />
            <line x1="130" y1="220" x2="470" y2="420" />
            <line x1="470" y1="220" x2="130" y2="420" />
          </g>
          <circle cx="300" cy="320" r="20" fill="url(#pl-node)" fillOpacity="0.25" stroke="url(#pl-node)" strokeWidth="1.5" />
          <circle cx="300" cy="120" r="7" fill="#F5F5F5" />
          <circle cx="470" cy="220" r="7" fill="#89AACC" />
          <circle cx="130" cy="420" r="7" fill="#4E85BF" />
        </svg>
      );

    case "kinetic-frame":
      return (
        <svg viewBox="0 0 600 720" className="h-full w-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="kf-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#89AACC" />
              <stop offset="100%" stopColor="#4E85BF" />
            </linearGradient>
          </defs>
          <rect width="600" height="720" fill="#0D0D0D" />
          <rect x="72" y="100" width="456" height="520" rx="8" fill="none" stroke="#222222" />
          <rect x="116" y="148" width="368" height="424" rx="6" fill="none" stroke="#2D2D2D" />
          <rect x="160" y="196" width="280" height="328" rx="4" fill="#141414" stroke="url(#kf-stroke)" strokeOpacity="0.65" />
          <line x1="276" y1="360" x2="324" y2="360" stroke="#F5F5F5" strokeWidth="1.5" />
          <line x1="300" y1="336" x2="300" y2="384" stroke="#F5F5F5" strokeWidth="1.5" />
        </svg>
      );
  }
}
