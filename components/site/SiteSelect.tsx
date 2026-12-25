"use client";

import * as Select from "@radix-ui/react-select";
import { useState, type ReactNode } from "react";
import { FiCheck, FiChevronDown } from "react-icons/fi";

type SelectOption = { value: string; label: string };

type SiteSelectProps = {
  label: string;
  options: readonly SelectOption[];
  name?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  variant?: "field" | "inline";
  icon?: ReactNode;
  className?: string;
};

// Radix reserves the empty string for its placeholder.
const emptyOption = "__empty__";

export function SiteSelect({
  label,
  options,
  name,
  value,
  defaultValue = "",
  onValueChange,
  variant = "field",
  icon,
  className = "",
}: SiteSelectProps) {
  const [localValue, setLocalValue] = useState(defaultValue);
  const selected = value ?? localValue;

  function handleChange(next: string) {
    const selection = next === emptyOption ? "" : next;
    if (value === undefined) setLocalValue(selection);
    onValueChange?.(selection);
  }

  return (
    <>
      {name && <input type="hidden" name={name} value={selected} />}
      <Select.Root value={selected || emptyOption} onValueChange={handleChange}>
        <Select.Trigger
          aria-label={label}
          className={`group flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 text-left text-base font-medium text-navy outline-offset-2 focus-visible:outline-2 focus-visible:outline-navy ${variant === "inline" ? "min-h-11 bg-transparent" : "min-h-12 border border-sand bg-white px-3 hover:border-navy/45 data-[state=open]:border-navy/45"} ${className}`}
        >
          <span className="flex min-w-0 items-center gap-2">
            {icon}
            <span className="truncate"><Select.Value>{options.find((option) => option.value === selected)?.label}</Select.Value></span>
          </span>
          <Select.Icon asChild>
            <FiChevronDown className="size-4 shrink-0 group-data-[state=open]:rotate-180 motion-safe:transition-transform" />
          </Select.Icon>
        </Select.Trigger>

        <Select.Portal>
          <Select.Content
            position="popper"
            align="start"
            sideOffset={6}
            collisionPadding={10}
            className="site-dropdown-panel z-50 flex max-h-[min(19rem,var(--radix-select-content-available-height))] w-(--radix-select-trigger-width) max-w-(--radix-select-content-available-width) flex-col overflow-hidden"
          >
            <Select.Viewport className="min-h-0 p-1">
              {options.map(({ value, label }) => (
                <Select.Item key={value} value={value || emptyOption} className="site-dropdown-option cursor-pointer outline-none">
                  <Select.ItemText>{label}</Select.ItemText>
                  <Select.ItemIndicator><FiCheck className="size-4 shrink-0" /></Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </>
  );
}
