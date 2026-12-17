import { useLanguage } from "../i18n/useLanguage";

const STACK = ["React 19", "Vite", "React Router", "Tailwind CSS", "daisyUI", "Lottie", "Open-Meteo API"];

const Aboutus = () => {
  const { t } = useLanguage();
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10">
      <section className="glass rise p-8">
        <div className="float mb-2 inline-block text-5xl">☂️</div>
        <h1 className="m-0 mb-4 text-3xl font-extrabold">
          <span className="text-gradient">{t("about.title")}</span>
        </h1>
        <p className="text-muted">{t("about.p1")}</p>
        <p className="text-muted">{t("about.p2")}</p>

        <h2 className="mb-3 mt-6 text-lg font-bold">{t("about.stack")}</h2>
        <div className="flex flex-wrap gap-2">
          {STACK.map((s) => (
            <span
              key={s}
              className="rounded-full border border-line bg-(--chip) px-3 py-1 text-sm font-medium"
            >
              {s}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a className="btn-brand" href="https://umbrella-app-rho.vercel.app" target="_blank" rel="noopener noreferrer">
            {t("about.live")}
          </a>
          <a className="btn-soft" href="https://github.com/TangkaGoswamiPuja/umbrella_app" target="_blank" rel="noopener noreferrer">
            {t("about.code")}
          </a>
        </div>
      </section>
    </div>
  );
};

export default Aboutus;
