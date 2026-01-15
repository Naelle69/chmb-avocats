import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

type Option = {
  value: string;
  label: string;
};

type Props = {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
};

const CustomSelect: React.FC<Props> = ({ options, value, onChange }) => {
  const [open, setOpen] = useState(false);

  const selected = options.find(o => o.value === value);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full bg-gray-50 dark:bg-[#081120] border-b border-gray-200 
                   dark:border-white/10 py-4 px-2 flex justify-between items-center
                   focus:border-[#cb9966] transition-all"
      >
        <span className="text-gray-700 dark:text-gray-300">
          {selected?.label}
        </span>
        <ChevronDown size={16} />
      </button>

      {open && (
        <ul className="absolute z-50 w-full bg-white dark:bg-[#081120] shadow-xl mt-1 ">
          {options.map(option => (
            <li
              key={option.value}
              onClick={() => {
                onChange(option.value);
                setOpen(false);
              }}
              className="px-4 py-3 cursor-pointer 
                         hover:bg-[#cb9966] hover:text-white
                         text-gray-700 dark:text-gray-300"
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CustomSelect;
