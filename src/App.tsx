import "./App.css";
import { useState } from "react";
import useCurrencies from "./hooks/useCurrencies.ts";
import CombinedInput from "./components/CombinedInput/CombinedInput.tsx";
import useConvert from "./hooks/useConvert.ts";

function App() {
  const [fromValue, setFromValue] = useState(0);
  const [toValue, setToValue] = useState(0);
  const [fromCurrency, setFromCurrency] = useState("");
  const [toCurrency, setToCurrency] = useState("");
  /**
   * Both custom hooks provide error/loading states and this can be used to show a loading spinner or error message.
   */
  const { data: currenciesData } = useCurrencies({
    setFromCurrency,
    setToCurrency,
  });

  useConvert({
    fromCurrency,
    toCurrency,
    fromValue,
    setToValue,
  });

  return (
    <>
      <h1 className="text-3xl font-bold text-center mb-4">
        Currency converter tool
      </h1>
      <div className="grid grid-cols-2 gap-4 w-[600px] m-auto">
        <CombinedInput
          id="combined-from"
          label="From"
          value={fromValue}
          currency={fromCurrency}
          onValueChange={setFromValue}
          onCurrencyChange={setFromCurrency}
          currencies={currenciesData}
        />
        <CombinedInput
          id="combined-to"
          label="To"
          value={toValue}
          currency={toCurrency}
          onValueChange={setToValue}
          onCurrencyChange={setToCurrency}
          currencies={currenciesData}
          inputPlaceholder
        />
      </div>
    </>
  );
}

export default App;
