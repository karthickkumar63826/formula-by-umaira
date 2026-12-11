import { StandardCheckoutClient, Env } from "@phonepe-pg/pg-sdk-node";

const clientId = process.env.PHONEPE_CLIENT_ID;
const clientSecret = process.env.PHONEPE_CLIENT_SECRET;
const clientVersion = Number(process.env.PHONEPE_CLIENT_VERSION);

const environment =
  process.env.PHONEPE_ENV === "PRODUCTION" ? Env.PRODUCTION : Env.SANDBOX;

if (!clientId) {
  throw new Error("PHONEPE_CLIENT_ID is not configured");
}

if (!clientSecret) {
  throw new Error("PHONEPE_CLIENT_SECRET is not configured");
}

if (!clientVersion) {
  throw new Error("PHONEPE_CLIENT_VERSION is not configured");
}

export const phonePeClient = StandardCheckoutClient.getInstance(
  clientId,
  clientSecret,
  clientVersion,
  environment,
);
