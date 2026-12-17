import { useState } from "react";
import LocationSearch from "../components/common/LocationSearch";
import UmbrellaMascot from "../components/common/UmbrellaMascot";
import { useLanguage } from "../i18n/useLanguage";

const FEATURES = [
  { n: 1, emoji: "🌤️" },
  { n: 2, emoji: "💡" },
  { n: 3, emoji: "🛡️" },
  { n: 4, emoji: "📓" },
];

const Home = () => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(true);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <section className="grid items-center gap-10 lg:grid-cols-2">
        <div className="rise">
          <h1 className="m-0 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            {t("home.pre")} <span className="text-gradient">{t("home.mid")}</span> {t("home.post")} 🌤️
          </h1>
          <p className="mb-6 mt-4 text-lg text-muted">{t("home.sub")}</p>
          <div className="glass p-5">
            <LocationSearch />
          </div>
        </div>

        <div className="rise flex justify-center" style={{ "--d": "0.15s" }}>
          <div className="relative flex items-center justify-center">
            <span className="absolute h-72 w-72 rounded-full bg-linear-to-br from-sky-400/40 to-violet-500/40 blur-3xl" />
            <div className="float relative">
              <UmbrellaMascot
                open={open}
                size={260}
                onClick={() => setOpen((o) => !o)}
                label="Umbrella"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="mb-6 text-center text-2xl font-bold">{t("hf.title")}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <article
              key={f.n}
              className="glass rise p-5 transition-transform hover:-translate-y-1"
              style={{ "--d": `${0.1 * i}s` }}
            >
              <div className="mb-3 text-3xl">{f.emoji}</div>
              <h3 className="m-0 mb-1 text-lg font-bold">{t(`hf.${f.n}.t`)}</h3>
              <p className="m-0 text-sm text-muted">{t(`hf.${f.n}.d`)}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
