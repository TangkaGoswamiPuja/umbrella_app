import { X } from "lucide-react";
import LocationSearch from "./LocationSearch";
import { useLanguage } from "../../i18n/useLanguage";

const LocationModal = ({ onClose }) => {
  const { t } = useLanguage();
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={t("modal.title")}
      onClick={onClose}
    >
      <div
        className="glass pop w-full max-w-lg bg-surface-solid p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="m-0 text-xl font-bold">{t("modal.title")}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("modal.close")}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-(--chip) cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>
        <LocationSearch autoFocus />
      </div>
    </div>
  );
};

export default LocationModal;
