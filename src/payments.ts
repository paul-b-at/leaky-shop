import { config } from "./config.ts";

// Headers for the (pretend) payment provider. No network call is made in this demo.
export function paymentHeaders(): Record<string, string> {
  return {
    Authorization: `Bearer ${config.paymentApiKey}`,
    "Content-Type": "application/json",
  };
}
