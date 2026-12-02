"use client";

import React, { Fragment } from "react";
import { Listbox, ListboxButton, ListboxOption, ListboxOptions, Transition } from "@headlessui/react";
import { CheckIcon, ChevronDownIcon } from "@heroicons/react/24/outline";

export interface SelectDropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectDropdownProps {
  value: string;
  onChange: (value: string) => void;
  options: Array<SelectDropdownOption | string>;
  placeholder?: string;
  className?: string;
  buttonClassName?: string;
  optionsClassName?: string;
  disabled?: boolean;
  "aria-label"?: string;
}

export default function SelectDropdown({
  value,
  onChange,
  options,
  placeholder = "Select an option",
  className = "",
  buttonClassName = "",
  optionsClassName = "",
  disabled = false,
  "aria-label": ariaLabel,
}: SelectDropdownProps) {
  const normalized: SelectDropdownOption[] = options.map((opt) =>
    typeof opt === "string" ? { value: opt, label: opt } : opt
  );

  const selected = normalized.find((o) => o.value === value);

  return (
    <div className={`relative ${className}`}>
      <Listbox value={value} onChange={onChange} disabled={disabled}>
        {({ open }) => (
          <>
            <ListboxButton
              aria-label={ariaLabel}
              className={`w-full flex items-center justify-between gap-2 text-left rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 px-3.5 py-2.5 text-neutral-900 dark:text-white font-medium outline-none transition-colors hover:border-neutral-300 dark:hover:border-neutral-600 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 disabled:opacity-50 disabled:cursor-not-allowed ${buttonClassName}`}
            >
              <span className={`truncate ${!selected ? "text-neutral-400" : ""}`}>
                {selected ? selected.label : placeholder}
              </span>
              <ChevronDownIcon
                className={`w-4 h-4 flex-shrink-0 text-neutral-400 transition-transform duration-150 ${
                  open ? "rotate-180 text-primary-500" : ""
                }`}
              />
            </ListboxButton>

            <Transition
              as={Fragment}
              leave="transition ease-in duration-100"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <ListboxOptions
                className={`absolute left-0 right-0 z-[100] mt-1.5 max-h-60 overflow-auto rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 shadow-2xl p-1.5 text-xs focus:outline-none ${optionsClassName}`}
              >
                {normalized.map((opt) => (
                  <ListboxOption
                    key={opt.value}
                    value={opt.value}
                    disabled={opt.disabled}
                    className={({ focus, selected: isSelected }) =>
                      `relative flex items-center justify-between gap-2 cursor-pointer select-none rounded-xl px-3 py-2 transition-colors ${
                        opt.disabled
                          ? "opacity-40 cursor-not-allowed"
                          : focus
                          ? "bg-primary-6000/10 text-primary-700 dark:bg-primary-500/20 dark:text-primary-300"
                          : isSelected
                          ? "bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white font-semibold"
                          : "text-neutral-700 dark:text-neutral-200"
                      }`
                    }
                  >
                    {({ selected: isSelected }) => (
                      <>
                        <span className={`block truncate ${isSelected ? "font-bold" : "font-medium"}`}>
                          {opt.label}
                        </span>
                        {isSelected && (
                          <CheckIcon className="w-4 h-4 flex-shrink-0 text-primary-6000 dark:text-primary-400" />
                        )}
                      </>
                    )}
                  </ListboxOption>
                ))}
              </ListboxOptions>
            </Transition>
          </>
        )}
      </Listbox>
    </div>
  );
}
