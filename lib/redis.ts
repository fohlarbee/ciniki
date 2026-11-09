import { Redis } from "@upstash/redis";

// One Upstash client for the server. Null in local development when no credentials are set.
const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
export const redis = url && token ? new Redis({ url, token }) : null;
export const isProd = process.env.NODE_ENV === "production";
// Keep local development data apart from production's.
export const ns = process.env.VERCEL_ENV || (isProd ? "production" : "development");
