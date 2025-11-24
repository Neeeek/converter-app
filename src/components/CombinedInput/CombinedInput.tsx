import type { ChangeEvent } from "react";

type Props = {
  id: string;
  label: string;
  value: number;
  inputPlaceholder?: boolean;
  currency: string;
  onValueChange: (value: number) => void;
  onCurrencyChange: (currency: string) => void;
  currencies: string[];
};

const CombinedInput = (props: Props) => {
  const {
    id,
    label,
    value,
    inputPlaceholder,
    currency,
    onValueChange,
    onCurrencyChange,
    currencies,
  } = props;

  const handleValueChange = (event: ChangeEvent) => {
    const value = parseFloat((event.target as HTMLInputElement).value);

    if (isNaN(value) || value < 0) return onValueChange(0);

    onValueChange(Number(value));
  };

  return (
    <div className="flex flex-col items-center gap-1 p-2 bg-gray-100 rounded-md shadow-md border border-gray-300">
      <label className="uppercase font-bold" htmlFor={id}>
        {label}
      </label>
      <div className="flex text-2xl">
        {inputPlaceholder ? (
          <span className="pr-4">{value}</span>
        ) : (
          <input
            className="flex-1 border-gray-300 border-b-2 max-w-[100px] text-right"
            id={id}
            type="number"
            value={value}
            min={0}
            onChange={handleValueChange}
          />
        )}
        <select
          className="border-2 border-gray-300 rounded-md rounded-l-none"
          value={currency}
          onChange={(e) => onCurrencyChange(e.target.value)}
        >
          {currencies.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default CombinedInput;
