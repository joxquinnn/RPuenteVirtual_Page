import styles from '../styles/Snowfall.module.css';

type SnowLayer = 'near' | 'mid' | 'far';

interface Snowflake {
  id: number;
  layer: SnowLayer;
  left: string;
  size: string;
  duration: string;
  delay: string;
  opacity: number;
  drift: string;
  char: string;
}

const SNOW_CHARS = ['❄', '❅', '❆', '•'];

const LAYER_CONFIG: Record<
  SnowLayer,
  { minSize: number; sizeStep: number; minDur: number; durSpan: number; minOpacity: number; opacityStep: number }
> = {
  near: { minSize: 1.0, sizeStep: 0.06, minDur: 7, durSpan: 3, minOpacity: 0.76, opacityStep: 0.04 },
  mid: { minSize: 0.72, sizeStep: 0.04, minDur: 10, durSpan: 4, minOpacity: 0.5, opacityStep: 0.05 },
  far: { minSize: 0.45, sizeStep: 0.03, minDur: 15, durSpan: 5, minOpacity: 0.25, opacityStep: 0.04 },
};

const LAYERS: SnowLayer[] = ['near', 'mid', 'far'];

// Generación determinística fuera del render para evitar problemas de pureza e hidratación
const snowflakes: Snowflake[] = Array.from({ length: 54 }, (_, i) => {
  const seed1 = (i * 37 + 13) % 100;
  const seed2 = (i * 53 + 7) % 100;
  const seed3 = (i * 29 + 19) % 100;
  const layer = LAYERS[i % LAYERS.length];
  const cfg = LAYER_CONFIG[layer];

  return {
    id: i,
    layer,
    left: `${seed1}%`,
    size: `${(cfg.minSize + (seed2 % 8) * cfg.sizeStep).toFixed(2)}rem`,
    duration: `${cfg.minDur + (seed3 % cfg.durSpan)}s`,
    delay: `-${seed2 % 14}s`, // Delay negativo para que ya haya nieve cayendo al cargar
    opacity: Number((cfg.minOpacity + (seed1 % 5) * cfg.opacityStep).toFixed(2)),
    drift: `${(seed3 % 2 === 0 ? 1 : -1) * (18 + (seed2 % 42))}px`,
    char: layer === 'far' ? '•' : SNOW_CHARS[i % SNOW_CHARS.length],
  };
});

export const Snowfall = () => {
  return (
    <div className={styles.snowContainer} aria-hidden="true">
      {snowflakes.map((flake) => (
        <span
          key={flake.id}
          className={`${styles.snowflake} ${styles[flake.layer]}`}
          style={
            {
              left: flake.left,
              fontSize: flake.size,
              opacity: flake.opacity,
              '--duration': flake.duration,
              '--delay': flake.delay,
              '--drift': flake.drift,
            } as React.CSSProperties
          }
        >
          {flake.char}
        </span>
      ))}
    </div>
  );
};
