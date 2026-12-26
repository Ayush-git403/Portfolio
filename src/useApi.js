import { useEffect, useState } from "react";

export default function useApi(url) {
  const [state, set] = useState({ data: null, loading: true });
  useEffect(() => {
    fetch(url)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => set({ data, loading: false }))
      .catch(() => set({ data: null, loading: false }));
  }, [url]);
  return state;
}
