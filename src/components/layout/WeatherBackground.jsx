import { useScene } from "../../scene/useScene";
import { useMode } from "../../theme/useMode";
import { getScene } from "../../utils/scenes";

// Deterministic "random": render-e Math.random lagbe na, tai chobi lafalafi korbe na.
const rnd = (i, seed) => {
  const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
};
const range = (n) => Array.from({ length: n }, (_, i) => i);

const Rain = () =>
  range(70).map((i) => (
    <span
      key={i}
      className="fx-drop"
      style={{
        left: `${rnd(i, 1) * 100}%`,
        height: `${14 + rnd(i, 2) * 18}px`,
        opacity: 0.25 + rnd(i, 3) * 0.5,
        animationDuration: `${0.7 + rnd(i, 4) * 0.8}s`,
        animationDelay: `${-rnd(i, 5) * 2}s`,
      }}
    />
  ));

const Snow = () =>
  range(45).map((i) => {
    const size = 3 + rnd(i, 1) * 5;
    return (
      <span
        key={i}
        className="fx-flake"
        style={{
          left: `${rnd(i, 2) * 100}%`,
          width: size,
          height: size,
          opacity: 0.5 + rnd(i, 3) * 0.5,
          "--sway": `${(rnd(i, 4) - 0.5) * 60}px`,
          animationDuration: `${7 + rnd(i, 5) * 8}s`,
          animationDelay: `${-rnd(i, 6) * 10}s`,
        }}
      />
    );
  });

const Stars = () =>
  range(60).map((i) => {
    const size = 1 + rnd(i, 1) * 2.5;
    return (
      <span
        key={i}
        className="fx-star"
        style={{
          left: `${rnd(i, 2) * 100}%`,
          top: `${rnd(i, 3) * 80}%`,
          width: size,
          height: size,
          animationDuration: `${2 + rnd(i, 4) * 3}s`,
          animationDelay: `${-rnd(i, 5) * 4}s`,
        }}
      />
    );
  });

const Clouds = () =>
  range(4).map((i) => (
    <span
      key={i}
      className="fx-cloud"
      style={{
        top: `${4 + i * 14}%`,
        left: `${rnd(i, 1) * 60}%`,
        width: `${34 + rnd(i, 2) * 26}vw`,
        height: `${10 + rnd(i, 3) * 8}vh`,
        animationDuration: `${28 + rnd(i, 4) * 30}s`,
        animationDelay: `${-rnd(i, 5) * 20}s`,
      }}
    />
  ));

const Fog = () =>
  range(3).map((i) => (
    <span
      key={i}
      className="fx-fog"
      style={{
        top: `${15 + i * 25}%`,
        animationDuration: `${20 + i * 9}s`,
        animationDelay: `${-i * 6}s`,
      }}
    />
  ));

const Umbrellas = () =>
  range(8).map((i) => (
    <span
      key={i}
      className="fx-umb"
      style={{
        left: `${5 + rnd(i, 1) * 90}%`,
        fontSize: `${22 + rnd(i, 2) * 30}px`,
        animationDuration: `${22 + rnd(i, 3) * 20}s`,
        animationDelay: `${-rnd(i, 4) * 30}s`,
      }}
    >
      ☂️
    </span>
  ));

const EFFECTS = {
  rain: <Rain />,
  snow: <Snow />,
  stars: <Stars />,
  clouds: <Clouds />,
  fog: <Fog />,
  sun: <span className="fx-sun" />,
  lightning: <span className="fx-flash" />,
  umbrellas: <Umbrellas />,
};

// Peechhoner animated aakash: weather onujayi gradient + brishti/tushar/tara/megh.
const WeatherBackground = () => {
  const { scene } = useScene();
  const { mode } = useMode();
  const cfg = getScene(scene);

  return (
    <div className="fx-layer" aria-hidden="true">
      <div
        key={`${scene}-${mode}`}
        className="fade-in absolute inset-0"
        style={{ background: mode === "dark" ? cfg.dark : cfg.light }}
      />
      {cfg.fx.map((name) => (
        <div key={`${scene}-${name}`} className="absolute inset-0">
          {EFFECTS[name]}
        </div>
      ))}
    </div>
  );
};

export default WeatherBackground;
