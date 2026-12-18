// Shop configuration.
export const config = {
  port: Number(process.env.PORT ?? 3000),
  allowedOrigins: ["http://localhost:5173"],
  // Set PAYMENT_API_KEY in the environment. The old key is still in git history: rotate it.
  paymentApiKey: process.env.PAYMENT_API_KEY ?? "",
};
