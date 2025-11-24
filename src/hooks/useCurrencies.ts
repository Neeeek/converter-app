import { useEffect, useState } from "react";

type HookProps = {
  setFromCurrency: (currency: string) => void;
  setToCurrency: (currency: string) => void;
};

type HookReturn = {
  data: string[];
  loading: boolean;
  error: unknown;
};

const useCurrencies = ({
  setFromCurrency,
  setToCurrency,
}: HookProps): HookReturn => {
  const [data, setData] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const url = `${import.meta.env.VITE_PROXY_API}/currencies`;
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error("Failed to fetch currencies");

        const json = await res.json();
        const list = json.currencies ?? [];

        setData(list);
        if (list.length > 0) setFromCurrency(list[0]);
        if (list.length > 1) setToCurrency(list[1]);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => controller.abort();
  }, [setFromCurrency, setToCurrency]);

  return { data, loading, error };
};

export default useCurrencies;
