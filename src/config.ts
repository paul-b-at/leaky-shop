// Shop configuration.
export const config = {
  port: Number(process.env.PORT ?? 3000),
  allowedOrigins: ["http://localhost:5173"],
  // Loaded from the environment (see .env.example). The old key is in git history: rotate it.
  paymentApiKey: process.env.PAYMENT_API_KEY ?? "",
};
