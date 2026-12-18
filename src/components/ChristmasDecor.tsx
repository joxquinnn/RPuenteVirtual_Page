import styles from '../styles/ChristmasDecor.module.css';

interface LightBulb {
  cx: number;
  cy: number;
  warm: boolean;
  delay: string;
  duration: string;
}

// Bombillas distribuidas a lo largo de las ondas del cable (viewBox 1440x56)
const BULBS: LightBulb[] = [
  { cx: 55, cy: 18, warm: true, delay: '0s', duration: '2.4s' },
  { cx: 120, cy: 28, warm: false, delay: '0.7s', duration: '2.8s' },
  { cx: 190, cy: 24, warm: true, delay: '1.3s', duration: '2.2s' },
  { cx: 265, cy: 14, warm: false, delay: '0.4s', duration: '2.6s' },
  { cx: 345, cy: 24, warm: true, delay: '1.6s', duration: '2.5s' },
  { cx: 425, cy: 30, warm: false, delay: '0.9s', duration: '2.3s' },
  { cx: 505, cy: 21, warm: true, delay: '0.2s', duration: '2.7s' },
  { cx: 585, cy: 15, warm: false, delay: '1.4s', duration: '2.4s' },
  { cx: 665, cy: 26, warm: true, delay: '0.6s', duration: '2.9s' },
  { cx: 745, cy: 29, warm: false, delay: '1.1s', duration: '2.2s' },
  { cx: 825, cy: 19, warm: true, delay: '0.3s', duration: '2.6s' },
  { cx: 905, cy: 16, warm: false, delay: '1.7s', duration: '2.5s' },
  { cx: 985, cy: 27, warm: true, delay: '0.8s', duration: '2.3s' },
  { cx: 1065, cy: 28, warm: false, delay: '0.1s', duration: '2.8s' },
  { cx: 1145, cy: 17, warm: true, delay: '1.2s', duration: '2.4s' },
  { cx: 1225, cy: 18, warm: false, delay: '0.5s', duration: '2.7s' },
  { cx: 1305, cy: 28, warm: true, delay: '1.5s', duration: '2.2s' },
  { cx: 1385, cy: 20, warm: false, delay: '0.9s', duration: '2.6s' },
];

function PineBranchSvg() {
  return (
    <svg viewBox="0 0 260 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.pineSvg}>
      {/* Rama principal trasera */}
      <path
        d="M-10 8 C52 24, 118 46, 198 102"
        stroke="#0F2E1E"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M28 18 C46 58, 62 104, 86 154"
        stroke="#133824"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Agujas de pino - capa oscura */}
      <g stroke="#143D27" strokeWidth="3.2" strokeLinecap="round">
        <path d="M18 14 L42 6 M24 16 L54 12 M34 20 L62 18 M48 24 L78 24 M64 29 L96 31 M82 36 L114 40 M102 44 L132 50 M122 54 L152 62 M142 66 L172 76 M164 80 L190 92" />
        <path d="M18 16 L12 42 M28 20 L20 48 M42 26 L32 56 M58 32 L46 64 M76 40 L64 72 M96 48 L82 80 M116 58 L102 88 M136 70 L122 98 M156 82 L144 108" />
        <path d="M36 42 L14 62 M44 58 L20 82 M52 76 L28 102 M62 96 L38 122 M72 116 L50 140" />
        <path d="M40 44 L68 54 M48 62 L78 72 M58 82 L88 94 M68 104 L96 116 M78 124 L104 138" />
      </g>

      {/* Agujas de pino - capa media */}
      <g stroke="#1E5638" strokeWidth="2.6" strokeLinecap="round">
        <path d="M10 10 L36 2 M32 18 L66 10 M58 26 L92 22 M88 38 L122 36 M118 52 L152 54 M148 70 L182 74 M174 88 L204 98" />
        <path d="M22 18 L10 46 M46 28 L34 62 M74 38 L60 76 M104 52 L90 88 M134 68 L120 102 M162 84 L152 114" />
        <path d="M38 48 L10 72 M50 74 L22 104 M64 102 L38 132 M78 128 L58 156" />
      </g>

      {/* Agujas de pino - capa luminosa */}
      <g stroke="#2C744C" strokeWidth="2" strokeLinecap="round">
        <path d="M20 12 L48 8 M50 22 L84 18 M84 34 L118 32 M116 48 L148 48 M146 66 L178 68" />
        <path d="M36 24 L26 52 M68 36 L58 68 M102 50 L92 82 M136 68 L128 96" />
        <path d="M44 58 L68 68 M58 88 L84 100 M72 118 L96 130" />
      </g>

      {/* Detalles sutiles de nieve ligera */}
      <g stroke="rgba(255, 255, 255, 0.85)" strokeWidth="2.2" strokeLinecap="round">
        <path d="M42 12 L60 12 M86 24 L104 26 M132 46 L148 50 M168 72 L182 78" />
        <path d="M24 58 L36 52 M40 94 L52 88 M62 126 L74 120" />
      </g>

      {/* Bayas rojas con brillo */}
      <g>
        <circle cx="64" cy="36" r="6" fill="#9E0B22" stroke="#FFFFFF" strokeWidth="1.2" />
        <circle cx="62" cy="34" r="1.8" fill="#FF8FA3" />
        <circle cx="74" cy="44" r="5.5" fill="#B8102A" stroke="#FFFFFF" strokeWidth="1.2" />
        <circle cx="72" cy="42" r="1.6" fill="#FF8FA3" />
        <circle cx="58" cy="48" r="5" fill="#9E0B22" stroke="#FFFFFF" strokeWidth="1.1" />

        <circle cx="132" cy="64" r="5.5" fill="#9E0B22" stroke="#FFFFFF" strokeWidth="1.2" />
        <circle cx="130" cy="62" r="1.6" fill="#FF8FA3" />
        <circle cx="142" cy="72" r="5" fill="#B8102A" stroke="#FFFFFF" strokeWidth="1.1" />

        <circle cx="56" cy="108" r="5" fill="#9E0B22" stroke="#FFFFFF" strokeWidth="1.1" />
        <circle cx="54" cy="106" r="1.5" fill="#FF8FA3" />
        <circle cx="66" cy="116" r="4.5" fill="#B8102A" stroke="#FFFFFF" strokeWidth="1.1" />
      </g>
    </svg>
  );
}

export default function ChristmasDecor() {
  return (
    <div className={styles.decorRoot} aria-hidden="true">
      {/* Ramas de pino en esquinas superiores */}
      <div className={`${styles.pineCorner} ${styles.pineLeft}`}>
        <PineBranchSvg />
      </div>
      <div className={`${styles.pineCorner} ${styles.pineRight}`}>
        <PineBranchSvg />
      </div>

      {/* Guirnalda de luces cálidas bajo la navbar */}
      <div className={styles.fairyLights}>
        <svg
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          className={styles.lightsSvg}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,4 Q120,42 240,12 Q360,44 480,14 Q600,42 720,12 Q840,44 960,14 Q1080,42 1200,12 Q1320,44 1440,8"
            fill="none"
            stroke="#1a1a1a"
            strokeWidth="2.4"
          />
        </svg>

        <div className={styles.bulbsLayer}>
          {BULBS.map((bulb, idx) => (
            <span
              key={idx}
              className={`${styles.bulb} ${bulb.warm ? styles.bulbWarm : styles.bulbGold}`}
              style={
                {
                  left: `${(bulb.cx / 1440) * 100}%`,
                  top: `${(bulb.cy / 56) * 100}%`,
                  animationDelay: bulb.delay,
                  animationDuration: bulb.duration,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}
