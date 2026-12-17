import { Link } from "react-router";
import { ArrowLeft, MapPin } from "lucide-react";
import { useLanguage } from "../../i18n/useLanguage";

const GuardHeader = ({ place }) => {
  const { t } = useLanguage();
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 py-4">
      <Link className="btn-soft" to="/weather" state={{ location: place }}>
        <ArrowLeft size={16} /> {t("guard.back")}
      </Link>
      <h1 className="m-0 text-2xl font-extrabold">
        <span className="text-gradient">{t("guard.title")}</span> 🛡️
      </h1>
      <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-(--chip) px-3 py-1.5 text-sm font-medium">
        <MapPin size={15} className="text-brand" /> {place.name}
      </span>
    </header>
  );
};

export default GuardHeader;