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

type ApiResponse<T> = {
  success: true;
  data: T;
} | {
  success: false;
  error: string;
  details?: unknown;
  message?: string;
};

class CalculatorApiClient {
  private baseUrl = "/api/calculate";

  private async makeRequest<TInput, TOutput>(
    endpoint: string,
    data: TInput,
    outputSchema: z.ZodSchema<TOutput>
  ): Promise<TOutput> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result: ApiResponse<TOutput> = await response.json();

    if (!result.success) {
      throw new Error(result.error || "API request failed");
    }

    return outputSchema.parse(result.data);
  }

  async calculateZakat(
    input: z.infer<typeof zakatCalculationInputSchema>
  ) {
    return this.makeRequest("/zakat", input, zakatOutputSchema);
  }

  async calculateNetWorth(
    input: z.infer<typeof netWorthCalculationInputSchema>
  ) {
    return this.makeRequest("/net-worth", input, netWorthOutputSchema);
  }

  async calculateFinancialHealth(
    input: z.infer<typeof financialHealthInputSchema>
  ) {
    return this.makeRequest("/financial-health", input, financialHealthOutputSchema);
  }

  async calculateHajj(
    input: z.infer<typeof hajjCalculationInputSchema>
  ) {
    return this.makeRequest("/hajj", input, hajjOutputSchema);
  }
}

export const calculatorApi = new CalculatorApiClient();