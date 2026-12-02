"use client";

import React, { Fragment, useState, useMemo } from "react";
import { Popover, PopoverButton, PopoverPanel, Transition } from "@headlessui/react";
import {
  CalendarDaysIcon,
  ClockIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";

export interface DateTimePickerProps {
  value: string;
  onChange: (value: string) => void;
  mode?: "datetime" | "date" | "time";
  placeholder?: string;
  className?: string;
  buttonClassName?: string;
  disabled?: boolean;
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const HOURS_12 = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];
const MINUTES_STEP_5 = ["00", "05", "10", "15", "20", "25", "30", "35", "40", "45", "50", "55"];

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function parseDateTime(value: string, mode: "datetime" | "date" | "time") {
  const now = new Date();
  let year = now.getFullYear();
  let month = now.getMonth();
  let day = now.getDate();
  let hour24 = now.getHours();
  let minute = Math.floor(now.getMinutes() / 5) * 5;

  if (mode === "time" && /^\d{2}:\d{2}/.test(value)) {
    const [h, m] = value.split(":").map(Number);
    if (!isNaN(h) && !isNaN(m)) {
      hour24 = h;
      minute = m;
    }
  } else if (value) {
    const [datePart, timePart] = value.split("T");
    if (datePart && /^\d{4}-\d{2}-\d{2}$/.test(datePart)) {
      const [y, m, d] = datePart.split("-").map(Number);
      year = y;
      month = m - 1;
      day = d;
    }
    if (timePart && /^\d{2}:\d{2}/.test(timePart)) {
      const [h, m] = timePart.split(":").map(Number);
      if (!isNaN(h) && !isNaN(m)) {
        hour24 = h;
        minute = m;
      }
    }
  }

  return { year, month, day, hour24, minute };
}

function formatDisplay(value: string, mode: "datetime" | "date" | "time", placeholder?: string): string {
  if (!value) return placeholder || (mode === "time" ? "Select time" : "Select date");
  const { year, month, day, hour24, minute } = parseDateTime(value, mode);
  const ampm = hour24 >= 12 ? "PM" : "AM";
  const h12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  const dateStr = `${pad(day)} ${MONTHS[month].slice(0, 3)} ${year}`;
  const timeStr = `${pad(h12)}:${pad(minute)} ${ampm}`;

  if (mode === "date") return dateStr;
  if (mode === "time") return timeStr;
  return `${dateStr} • ${timeStr}`;
}

export default function DateTimePicker({
  value,
  onChange,
  mode = "datetime",
  placeholder,
  className = "",
  buttonClassName = "",
  disabled = false,
}: DateTimePickerProps) {
  const parsed = useMemo(() => parseDateTime(value, mode), [value, mode]);
  const [viewYear, setViewYear] = useState(parsed.year);
  const [viewMonth, setViewMonth] = useState(parsed.month);

  const daysInMonth = useMemo(() => new Date(viewYear, viewMonth + 1, 0).getDate(), [viewYear, viewMonth]);
  const firstDayOfWeek = useMemo(() => new Date(viewYear, viewMonth, 1).getDay(), [viewYear, viewMonth]);

  const ampm = parsed.hour24 >= 12 ? "PM" : "AM";
  const currentHour12 = pad(parsed.hour24 % 12 === 0 ? 12 : parsed.hour24 % 12);
  const currentMinute = pad(parsed.minute);

  const emitChange = (y: number, m: number, d: number, h24: number, min: number) => {
    if (mode === "date") {
      onChange(`${y}-${pad(m + 1)}-${pad(d)}`);
    } else if (mode === "time") {
      onChange(`${pad(h24)}:${pad(min)}`);
    } else {
      onChange(`${y}-${pad(m + 1)}-${pad(d)}T${pad(h24)}:${pad(min)}`);
    }
  };

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleHourSelect = (h12Str: string) => {
    let h12 = Number(h12Str);
    if (ampm === "AM") {
      h12 = h12 === 12 ? 0 : h12;
    } else {
      h12 = h12 === 12 ? 12 : h12 + 12;
    }
    emitChange(parsed.year, parsed.month, parsed.day, h12, parsed.minute);
  };

  const handleMinuteSelect = (minStr: string) => {
    emitChange(parsed.year, parsed.month, parsed.day, parsed.hour24, Number(minStr));
  };

  const handleAmPmToggle = (nextAmPm: "AM" | "PM") => {
    if (nextAmPm === ampm) return;
    const nextH24 = nextAmPm === "PM" ? (parsed.hour24 % 12) + 12 : parsed.hour24 % 12;
    emitChange(parsed.year, parsed.month, parsed.day, nextH24, parsed.minute);
  };

  const handleToday = () => {
    const now = new Date();
    setViewYear(now.getFullYear());
    setViewMonth(now.getMonth());
    emitChange(now.getFullYear(), now.getMonth(), now.getDate(), parsed.hour24, parsed.minute);
  };

  const Icon = mode === "time" ? ClockIcon : CalendarDaysIcon;

  return (
    <Popover className={`relative ${className}`}>
      {({ close }) => (
        <>
          <PopoverButton
            disabled={disabled}
            className={`w-full flex items-center justify-between gap-2 text-left rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 px-3.5 py-2.5 text-neutral-900 dark:text-white font-medium outline-none transition-colors hover:border-neutral-300 dark:hover:border-neutral-600 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 disabled:opacity-50 ${buttonClassName}`}
          >
            <span className={`truncate ${!value ? "text-neutral-400" : ""}`}>
              {formatDisplay(value, mode, placeholder)}
            </span>
            <Icon className="w-4 h-4 flex-shrink-0 text-neutral-400" />
          </PopoverButton>

          <Transition
            as={Fragment}
            enter="transition ease-out duration-150"
            enterFrom="opacity-0 translate-y-1 scale-95"
            enterTo="opacity-100 translate-y-0 scale-100"
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100 translate-y-0 scale-100"
            leaveTo="opacity-0 translate-y-1 scale-95"
          >
            <PopoverPanel className="absolute left-0 z-[110] mt-2 w-[min(92vw,320px)] sm:w-auto rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 shadow-2xl p-4 text-xs">
              <div className={`flex flex-col ${mode === "datetime" ? "sm:flex-row gap-4" : ""}`}>
                {/* Calendar Grid */}
                {(mode === "date" || mode === "datetime") && (
                  <div className="w-full sm:w-60">
                    <div className="flex items-center justify-between mb-3">
                      <button
                        type="button"
                        onClick={handlePrevMonth}
                        className="p-1.5 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-300 transition"
                      >
                        <ChevronLeftIcon className="w-4 h-4" />
                      </button>
                      <span className="font-extrabold text-neutral-900 dark:text-white text-xs">
                        {MONTHS[viewMonth]} {viewYear}
                      </span>
                      <button
                        type="button"
                        onClick={handleNextMonth}
                        className="p-1.5 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-300 transition"
                      >
                        <ChevronRightIcon className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
                      {WEEKDAYS.map((d) => (
                        <span key={d} className="text-[10px] font-bold text-neutral-400 py-1">
                          {d}
                        </span>
                      ))}
                    </div>

                    <div className="grid grid-cols-7 gap-1 text-center">
                      {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
                        <span key={`empty-${idx}`} />
                      ))}
                      {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((d) => {
                        const isSelected =
                          parsed.year === viewYear && parsed.month === viewMonth && parsed.day === d;
                        return (
                          <button
                            key={d}
                            type="button"
                            onClick={() => {
                              emitChange(viewYear, viewMonth, d, parsed.hour24, parsed.minute);
                              if (mode === "date") close();
                            }}
                            className={`h-8 rounded-xl font-bold transition-all ${
                              isSelected
                                ? "bg-primary-6000 text-white shadow-md shadow-primary-6000/30"
                                : "text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                            }`}
                          >
                            {d}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-neutral-100 dark:border-neutral-800">
                      <button
                        type="button"
                        onClick={handleToday}
                        className="text-[11px] font-bold text-primary-6000 dark:text-primary-400 hover:underline"
                      >
                        Today
                      </button>
                      <button
                        type="button"
                        onClick={() => close()}
                        className="px-3 py-1 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 font-bold text-[11px] hover:bg-neutral-200 dark:hover:bg-neutral-700"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                )}

                {/* Time Selector */}
                {(mode === "time" || mode === "datetime") && (
                  <div
                    className={`${
                      mode === "datetime"
                        ? "sm:border-l border-t sm:border-t-0 pt-3 sm:pt-0 sm:pl-4 border-neutral-100 dark:border-neutral-800"
                        : "w-56"
                    } flex flex-col justify-between`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">
                          Time
                        </span>
                        <div className="inline-flex rounded-xl bg-neutral-100 dark:bg-neutral-800 p-0.5">
                          {(["AM", "PM"] as const).map((period) => (
                            <button
                              key={period}
                              type="button"
                              onClick={() => handleAmPmToggle(period)}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                                ampm === period
                                  ? "bg-primary-6000 text-white shadow-sm"
                                  : "text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
                              }`}
                            >
                              {period}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <span className="block text-[10px] font-semibold text-neutral-400 mb-1 text-center">
                            Hour
                          </span>
                          <div className="max-h-40 overflow-y-auto space-y-1 pr-1">
                            {HOURS_12.map((h) => (
                              <button
                                key={h}
                                type="button"
                                onClick={() => handleHourSelect(h)}
                                className={`w-full py-1.5 rounded-xl font-bold transition-colors ${
                                  currentHour12 === h
                                    ? "bg-primary-6000 text-white"
                                    : "text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                                }`}
                              >
                                {h}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <span className="block text-[10px] font-semibold text-neutral-400 mb-1 text-center">
                            Min
                          </span>
                          <div className="max-h-40 overflow-y-auto space-y-1 pr-1">
                            {MINUTES_STEP_5.map((m) => (
                              <button
                                key={m}
                                type="button"
                                onClick={() => handleMinuteSelect(m)}
                                className={`w-full py-1.5 rounded-xl font-bold transition-colors ${
                                  currentMinute === m
                                    ? "bg-primary-6000 text-white"
                                    : "text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                                }`}
                              >
                                {m}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {mode === "time" && (
                      <button
                        type="button"
                        onClick={() => close()}
                        className="mt-3 w-full py-1.5 rounded-xl bg-primary-6000 text-white font-bold text-[11px]"
                      >
                        Done
                      </button>
                    )}
                  </div>
                )}
              </div>
            </PopoverPanel>
          </Transition>
        </>
      )}
    </Popover>
  );
}
