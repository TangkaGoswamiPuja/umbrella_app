import { useEffect, useMemo, useState } from "react";
import { getDailyGuard } from "../services/getDaily";
import { getFloodRisk } from "../utils/riskEngine";

// Ajker data ane + flood risk hishab kore.
export function useDailyGuard(place) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!place) return;
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        setData(await getDailyGuard(place));
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [place]);

  const risk = useMemo(() => (data ? getFloodRisk(data) : null), [data]);

  return { data, risk, loading, error };
}
