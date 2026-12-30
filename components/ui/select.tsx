"use client";

import * as React from "react";
import { IconCheck } from "@/components/ui/Icons";

interface SelectContextValue {
  value?: string;
  onValueChange?: (value: string) => void;
  open?: boolean;
  setOpen?: (open: boolean) => void;
  labels?: Record<string, string>;
  registerLabel?: (value: string, label: string) => void;
}

const SelectContext = React.createContext<SelectContextValue>({});

export function Select({
  value,
  onValueChange,
  children,
}: {
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);
  const [labels, setLabels] = React.useState<Record<string, string>>({});

  const registerLabel = React.useCallback((val: string, label: string) => {
    setLabels((prev) => {
      if (prev[val] === label) return prev;
      return { ...prev, [val]: label };
    });
  }, []);

  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <SelectContext.Provider
      value={{ value, onValueChange, open, setOpen, labels, registerLabel }}
    >
      <div ref={ref} className="relative w-full">
        {children}
      </div>
    </SelectContext.Provider>
  );
}

export function SelectTrigger({
  className = "",
  children,
  ...props
}: React.HTMLAttributes<HTMLButtonElement>) {
  const context = React.useContext(SelectContext);
  return (
    <button
      type="button"
      onClick={() => context.setOpen?.(!context.open)}
      className={`flex h-10 w-full cursor-pointer items-center justify-between rounded-[10px] border bg-[#101629] px-3.5 py-2 text-sm text-white transition-colors focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${
        context.open ? "border-[#0EA5E9]/75" : "border-[#3B4D7A]/40"
      } ${className}`}
      {...props}
    >
      {children}
      <svg
        className={`ml-2 h-4 w-4 text-[#0EA5E9] transition-transform ${
          context.open ? "rotate-180" : ""
        }`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </button>
  );
}

export function SelectValue({ placeholder }: { placeholder?: string }) {
  const context = React.useContext(SelectContext);
  const displayValue =
    context.value && context.labels && context.labels[context.value]
      ? context.labels[context.value]
      : placeholder;

  return (
    <span className={displayValue === placeholder ? "text-[#F1F4F9]/55" : "text-white"}>
      {displayValue}
    </span>
  );
}

export function SelectContent({
  className = "",
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const context = React.useContext(SelectContext);
  if (!context.open) return null;

  return (
    <div
      className={`absolute z-50 mt-1.5 w-full min-w-[8rem] overflow-hidden rounded-xl border border-[#3B4D7A]/35 bg-[#12182B] p-1 shadow-xl ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function SelectItem({
  className = "",
  value,
  children,
  ...props
}: { value: string } & React.HTMLAttributes<HTMLDivElement>) {
  const context = React.useContext(SelectContext);
  const selected = context.value === value;
  const registerLabel = context.registerLabel;

  React.useEffect(() => {
    if (registerLabel && typeof children === "string") {
      registerLabel(value, children);
    }
  }, [value, children, registerLabel]);

  const handleClick = () => {
    if (context.onValueChange) {
      context.onValueChange(value);
    }
    context.setOpen?.(false);
  };

  return (
    <div
      onClick={handleClick}
      className={`relative flex w-full cursor-pointer select-none items-center rounded-lg py-2 pr-3 pl-8 text-sm transition-colors hover:bg-[#151B30] ${
        selected ? "bg-[#0EA5E9]/15 font-semibold text-[#0EA5E9]" : "text-[#F1F4F9]"
      } ${className}`}
      {...props}
    >
      {selected && (
        <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center text-[#0EA5E9]">
          <IconCheck className="h-3.5 w-3.5" />
        </span>
      )}
      {children}
    </div>
  );
}
