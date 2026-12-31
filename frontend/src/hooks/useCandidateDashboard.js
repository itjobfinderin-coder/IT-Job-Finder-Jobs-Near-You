import { useCallback, useEffect, useState } from "react";
import { getCandidateDashboard } from "../services/candidateService";
import { getErrorMessage } from "../services/authService";

const FALLBACK_ERROR = "We couldn't load your dashboard. Please try again.";

function fetchDashboard() {
  return getCandidateDashboard()
    .then((data) => ({ data, error: "" }))
    .catch((err) => ({ data: null, error: getErrorMessage(err, FALLBACK_ERROR) }));
}

// Loads the candidate dashboard. `reload` re-fetches after an error (or on demand).
export function useCandidateDashboard() {
  const [state, setState] = useState({ data: null, loading: true, error: "" });

  useEffect(() => {
    let active = true;
    fetchDashboard().then((result) => {
      if (active) setState({ ...result, loading: false });
    });
    return () => {
      active = false;
    };
  }, []);

  const reload = useCallback(() => {
    setState((prev) => ({ ...prev, loading: true, error: "" }));
    fetchDashboard().then((result) => setState({ ...result, loading: false }));
  }, []);

  return { ...state, reload };
}
