import { useEffect, useState } from "react";
import useDebounced from "./useDebounced.ts";

type HookProps = {
  fromCurrency: string;
  toCurrency: string;
  fromValue: number;
  setToValue: (value: number) => void;
};

type HookReturn = {
  loading: boolean;
  error: unknown;
};

const useConvert = ({
  fromCurrency,
  toCurrency,
  fromValue,
  setToValue,
}: HookProps): HookReturn => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<unknown | null>(null);
  const debouncedAmount = useDebounced(fromValue, 300);

  useEffect(() => {
    if (!fromCurrency || !toCurrency || !debouncedAmount) return;
    if (debouncedAmount === 0 || isNaN(debouncedAmount)) {
      setToValue(0);

      return;
    }

    const controller = new AbortController();
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        /**
         * Hardcoded API endpoint can be modev into env variables
         */
        const url = `${import.meta.env.VITE_PROXY_API}/convert?from=${fromCurrency}&to=${toCurrency}&amount=${debouncedAmount}`;
        const res = await fetch(url, { signal: controller.signal });

        if (!res.ok) throw new Error("Failed to fetch currencies");

        const data = await res.json();
        /**
         * Not the best option to round the value. Not all currencies have cents.
         */
        const rounded =
          Math.round((data.response.value + Number.EPSILON) * 100) / 100;

        setToValue(rounded);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => controller.abort();
  }, [fromCurrency, toCurrency, debouncedAmount, setToValue]);

  return { loading, error };
};

export default useConvert;
