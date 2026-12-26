"use client";
import React from "react";
import { CalculatorAccordion } from "./CalculatorAccordion";
import { CalculatorForm } from "./CalculatorForm";
import ItemCard from "./item";

interface CalculatorSectionProps<T> {
  title: React.ReactNode;
  subtitle?: string;
  expanded: boolean;
  onToggle: (panel: string) => void;
  onClose: () => void;
  onUpdate: () => void;
  data: T[];
  onDelete: (index: number) => void;
  children: React.ReactNode; // Form fields
  itemTitle?: string | ((item: T) => string);
  itemAmountKey: keyof T;
  panelId: string;
  mobile?: boolean;
  buttonLabel?: string;
}

export function CalculatorSection<T>({
  title,
  subtitle,
  expanded,
  onToggle,
  onClose,
  onUpdate,
  data,
  onDelete,
  children,
  itemTitle,
  itemAmountKey,
  panelId,
  mobile = false,
  buttonLabel = "Add",
}: CalculatorSectionProps<T>) {
  return (
    <CalculatorAccordion
      title={title}
      subtitle={subtitle}
      expanded={expanded}
      onChange={() => onToggle(panelId)}
      items={data.map((item, index) => (
        <ItemCard
          mobile={mobile}
          key={index}
          amount={Number(item[itemAmountKey])}
          title={
            typeof itemTitle === "function"
              ? itemTitle(item)
              : itemTitle || title
          }
          onDelete={() => onDelete(index)}
        />
      ))}
      mobile={mobile}
    >
      <CalculatorForm
        onClose={onClose}
        onUpdate={onUpdate}
        mobile={mobile}
        buttonLabel={buttonLabel}
      >
        {children}
      </CalculatorForm>
    </CalculatorAccordion>
  );
}
