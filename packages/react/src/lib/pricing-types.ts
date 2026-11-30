export interface PricingPlanData {
  id: string;
  name: string;
  /** Monthly price in whole currency units. */
  monthly: number;
  /** Monthly price when billed yearly. Defaults to monthly. */
  yearly?: number;
  description?: string;
  features: string[];
}
