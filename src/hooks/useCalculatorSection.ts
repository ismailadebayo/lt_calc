"use client";
import { useState } from "react";
import { useCalculatorStore } from "./useCalculators";
import { CalculatorItem } from "@/types/calculator";

interface UseCalculatorSectionProps<T extends CalculatorItem> {
  storageKey: string;
  initialFormValues: T;
  validate?: (values: T) => boolean;
}

export function useCalculatorSection<T extends CalculatorItem>({
  storageKey,
  initialFormValues,
  validate,
}: UseCalculatorSectionProps<T>) {
  const { storage, setData: setStoreData } = useCalculatorStore();
  const data = (storage[storageKey] || []) as T[];
  const [formValues, setFormValues] = useState<T>(initialFormValues);

  const handleInputChange = (field: keyof T, value: T[keyof T]) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleUpdate = () => {
    if (validate ? validate(formValues) : true) {
      const newData = [...data, formValues];
      setStoreData(storageKey, newData);
      setFormValues(initialFormValues);
      return true;
    }
    return false;
  };

  const handleDelete = (index: number) => {
    const newData = data.filter((_, i) => i !== index);
    setStoreData(storageKey, newData);
  };

  const setData = (newData: T[] | ((prev: T[]) => T[])) => {
    const nextValue = typeof newData === "function" ? newData(data) : newData;
    setStoreData(storageKey, nextValue);
  };

  return {
    data,
    formValues,
    handleInputChange,
    handleUpdate,
    handleDelete,
    setFormValues,
    setData,
  };
}
