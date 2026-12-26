import { useState } from "react";
import { calculatorApi } from "@/lib/api-client";
import { z } from "zod";
import {
  zakatCalculationInputSchema,
  netWorthCalculationInputSchema,
  financialHealthInputSchema,
  hajjCalculationInputSchema,
  zakatOutputSchema,
  netWorthOutputSchema,
  financialHealthOutputSchema,
  hajjOutputSchema,
} from "@/schemas/calculator.schemas";

type CalculatorHookReturn<TOutput> = {
  data: TOutput | null;
  loading: boolean;
  error: string | null;
  calculate: () => Promise<void>;
  reset: () => void;
};

export function useZakatCalculator(
  input: z.infer<typeof zakatCalculationInputSchema>
): CalculatorHookReturn<z.infer<typeof zakatOutputSchema>> {
  const [data, setData] = useState<z.infer<typeof zakatOutputSchema> | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const calculate = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await calculatorApi.calculateZakat(input);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setData(null);
    setError(null);
  };

  return { data, loading, error, calculate, reset };
}

export function useNetWorthCalculator(
  input: z.infer<typeof netWorthCalculationInputSchema>
): CalculatorHookReturn<z.infer<typeof netWorthOutputSchema>> {
  const [data, setData] = useState<z.infer<typeof netWorthOutputSchema> | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const calculate = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await calculatorApi.calculateNetWorth(input);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setData(null);
    setError(null);
  };

  return { data, loading, error, calculate, reset };
}

export function useFinancialHealthCalculator(
  input: z.infer<typeof financialHealthInputSchema>
): CalculatorHookReturn<z.infer<typeof financialHealthOutputSchema>> {
  const [data, setData] = useState<z.infer<typeof financialHealthOutputSchema> | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const calculate = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await calculatorApi.calculateFinancialHealth(input);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setData(null);
    setError(null);
  };

  return { data, loading, error, calculate, reset };
}

export function useHajjCalculator(
  input: z.infer<typeof hajjCalculationInputSchema>
): CalculatorHookReturn<z.infer<typeof hajjOutputSchema>> {
  const [data, setData] = useState<z.infer<typeof hajjOutputSchema> | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const calculate = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await calculatorApi.calculateHajj(input);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setData(null);
    setError(null);
  };

  return { data, loading, error, calculate, reset };
}