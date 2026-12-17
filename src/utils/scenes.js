// Background scene: weather icon key -> gradient (light/dark) + kon effect cholbe.
export const SCENES = {
  default: {
    light: "linear-gradient(160deg,#e0f2fe 0%,#ede9fe 55%,#fce7f3 100%)",
    dark: "linear-gradient(160deg,#0b1220 0%,#1e1b4b 60%,#312e81 100%)",
    fx: ["umbrellas"],
  },
  clear: {
    light: "linear-gradient(160deg,#7dd3fc 0%,#bae6fd 45%,#fde68a 100%)",
    dark: "linear-gradient(160deg,#0c2a4d 0%,#1e3a5f 55%,#5b3a14 100%)",
    fx: ["sun"],
  },
  clear_night: {
    light: "linear-gradient(160deg,#1e1b4b 0%,#312e81 60%,#4338ca 100%)",
    dark: "linear-gradient(160deg,#020617 0%,#1e1b4b 60%,#312e81 100%)",
    fx: ["stars"],
  },
  partly_cloudy: {
    light: "linear-gradient(160deg,#bae6fd 0%,#e0f2fe 55%,#fef3c7 100%)",
    dark: "linear-gradient(160deg,#0f2742 0%,#1e3a5f 60%,#3b3220 100%)",
    fx: ["sun", "clouds"],
  },
  cloudy: {
    light: "linear-gradient(160deg,#cbd5e1 0%,#e2e8f0 60%,#f1f5f9 100%)",
    dark: "linear-gradient(160deg,#111827 0%,#1f2937 60%,#374151 100%)",
    fx: ["clouds"],
  },
  fog: {
    light: "linear-gradient(160deg,#e2e8f0 0%,#f1f5f9 60%,#ffffff 100%)",
    dark: "linear-gradient(160deg,#1f2937 0%,#334155 60%,#475569 100%)",
    fx: ["fog"],
  },
  rain: {
    light: "linear-gradient(160deg,#94a3b8 0%,#7dd3fc 60%,#bfdbfe 100%)",
    dark: "linear-gradient(160deg,#0b1220 0%,#16294a 60%,#1e3a8a 100%)",
    fx: ["clouds", "rain"],
  },
  snow: {
    light: "linear-gradient(160deg,#e0f2fe 0%,#f0f9ff 60%,#ffffff 100%)",
    dark: "linear-gradient(160deg,#1e293b 0%,#334155 60%,#64748b 100%)",
    fx: ["snow"],
  },
  storm: {
    light: "linear-gradient(160deg,#475569 0%,#6b21a8 70%,#4c1d95 100%)",
    dark: "linear-gradient(160deg,#020617 0%,#2e1065 70%,#3b0764 100%)",
    fx: ["clouds", "rain", "lightning"],
  },
};

export const getScene = (key) => SCENES[key] || SCENES.default;
