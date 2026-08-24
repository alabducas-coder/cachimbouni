import { classNames } from "../../lib/format";

type Props = {
  className?: string;
  glowing?: boolean;
};

const RING =
  "UNIVERSIDAD NACIONAL DE INGENIERÍA  ·  LIMA  ·  PERÚ  ·  UNI  ·  ";

export const UniSeal = ({ className, glowing }: Props) => {
  return (
    <svg
      viewBox="0 0 320 320"
      className={classNames("uni-seal", glowing && "is-glowing", className)}
      role="img"
      aria-label="Escudo de la Universidad Nacional de Ingeniería del Perú"
    >
      <defs>
        <linearGradient id="uni-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f4e3b2" />
          <stop offset="38%" stopColor="#c9a227" />
          <stop offset="70%" stopColor="#8a6a12" />
          <stop offset="100%" stopColor="#e8c96a" />
        </linearGradient>
        <linearGradient id="uni-blue-face" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a5fd0" />
          <stop offset="55%" stopColor="#003891" />
          <stop offset="100%" stopColor="#061433" />
        </linearGradient>
        <radialGradient id="uni-center" cx="50%" cy="42%" r="62%">
          <stop offset="0%" stopColor="#0c2a73" />
          <stop offset="70%" stopColor="#061433" />
          <stop offset="100%" stopColor="#030712" />
        </radialGradient>
        <path
          id="uni-text-path"
          d="M160,160 m-126,0 a126,126 0 1,1 252,0 a126,126 0 1,1 -252,0"
        />
      </defs>

      <circle cx="160" cy="160" r="158" fill="#07090f" />
      <circle cx="160" cy="160" r="154" fill="url(#uni-blue-face)" />
      <circle
        cx="160"
        cy="160"
        r="148"
        fill="none"
        stroke="url(#uni-metal)"
        strokeWidth="3"
      />
      <circle
        cx="160"
        cy="160"
        r="138"
        fill="none"
        stroke="rgba(244,241,234,0.18)"
        strokeWidth="10"
      />
      <circle
        cx="160"
        cy="160"
        r="132"
        fill="none"
        stroke="url(#uni-metal)"
        strokeWidth="2"
      />

      {Array.from({ length: 48 }).map((_, index) => {
        const angle = (index / 48) * Math.PI * 2;
        const inner = 141;
        const outer = 147;
        const x1 = 160 + Math.cos(angle) * inner;
        const y1 = 160 + Math.sin(angle) * inner;
        const x2 = 160 + Math.cos(angle) * outer;
        const y2 = 160 + Math.sin(angle) * outer;
        return (
          <line
            key={index}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#e8c96a"
            strokeWidth="1.4"
          />
        );
      })}

      <text
        fill="#f4f1ea"
        fontSize="13.2"
        fontFamily="Manrope, sans-serif"
        fontWeight="700"
        letterSpacing="2.4"
      >
        <textPath href="#uni-text-path" startOffset="0%">
          {RING.repeat(2)}
        </textPath>
      </text>

      <circle cx="160" cy="160" r="108" fill="url(#uni-center)" />
      <circle
        cx="160"
        cy="160"
        r="106"
        fill="none"
        stroke="url(#uni-metal)"
        strokeWidth="2.2"
      />

      {Array.from({ length: 16 }).map((_, index) => {
        const angle = (index / 16) * Math.PI * 2 - Math.PI / 2;
        const x = 160 + Math.cos(angle) * 98;
        const y = 160 + Math.sin(angle) * 98;
        return (
          <circle key={`dot-${index}`} cx={x} cy={y} r="2.1" fill="#c9a227" />
        );
      })}

      <g transform="translate(160 168)" fill="none" stroke="#e8c96a" strokeWidth="3.2">
        <circle cx="0" cy="18" r="26" strokeWidth="2.4" opacity="0.85" />
        {Array.from({ length: 10 }).map((_, index) => {
          const angle = (index / 10) * Math.PI * 2;
          const x = Math.cos(angle) * 26;
          const y = 18 + Math.sin(angle) * 26;
          return (
            <rect
              key={`gear-${index}`}
              x={x - 3}
              y={y - 4.5}
              width="6"
              height="9"
              rx="1"
              transform={`rotate(${(angle * 180) / Math.PI} ${x} ${y})`}
              fill="#c9a227"
              stroke="none"
            />
          );
        })}
      </g>

      <g fill="#f4f1ea">
        <path d="M146 96c0-10 6.2-16 14-16s14 6 14 16c0 7-3.4 11.5-7 14.2V122h-14v-11.8c-3.6-2.7-7-7.2-7-14.2z" />
        <path d="M132 124h56c3 0 6 3 6 7v10H126v-10c0-4 3-7 6-7z" />
        <path d="M130 141h60l4 62c0 8-8 16-20 16h-28c-12 0-20-8-20-16l4-62z" />
        <rect x="148" y="154" width="24" height="38" rx="3" fill="#061433" />
        <path d="M138 204h44l6 18H132z" fill="#c9a227" />
      </g>

      <g
        fill="none"
        stroke="#e8c96a"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M108 198 L152 150" />
        <path d="M100 190 h18 v18" />
        <path d="M212 198 L168 150" />
        <path d="M228 176 c-10 0-16 8-16 16 0 10 8 14 16 14 6 0 10-2 14-6" />
      </g>

      <path
        d="M118 232c14 14 28 20 42 20s28-6 42-20"
        fill="none"
        stroke="#86a2da"
        strokeWidth="2"
      />
      <text
        x="160"
        y="252"
        textAnchor="middle"
        fill="#e8c96a"
        fontFamily="Syne, sans-serif"
        fontSize="18"
        fontWeight="800"
        letterSpacing="6"
      >
        UNI
      </text>
      <text
        x="160"
        y="270"
        textAnchor="middle"
        fill="rgba(244,241,234,0.72)"
        fontFamily="Manrope, sans-serif"
        fontSize="8"
        letterSpacing="3.4"
      >
        1876
      </text>
    </svg>
  );
};
