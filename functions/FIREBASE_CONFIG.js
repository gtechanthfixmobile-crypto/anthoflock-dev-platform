/**
 * Server-Side Only Module: functions/FIREBASE_CONFIG.js
 *
 * Security Rules:
 * - No onRequest / onRequestGet export: visiting /FIREBASE_CONFIG in a browser
 *   returns 404 and never exposes your keys.
 * - No console.log output of any credentials or parsed JSON.
 * - Reads your 5 distinct JSON environment variables directly from Cloudflare `env`.
 */

const ENV_KEY_MAP = {
  anthocode: "FIREBASE_ANTHOCODE_CONFIG",
  gomution: "FIREBASE_GOMUTION_CONFIG",
  genius_hgma: "FIREBASE_GENIUS_HGM_CONFIG",
  anthoflock: "FIREBASE_ANTHOFLOCK_CONFIG",
  anthoflock_ai: "FIREBASE_ANTHOFLOCK_AI_CONFIG"
};

function parseConfig(raw) {
  if (!raw || typeof raw !== "string") return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/**
 * Returns the parsed Firebase config object for a single project key.
 * Valid keys: "anthocode" | "gomution" | "genius_hgma" | "anthoflock" | "anthoflock_ai"
 */
export function getFirebaseConfig(env, projectKey) {
  if (!env || !projectKey) return null;
  const envName = ENV_KEY_MAP[projectKey.toLowerCase()];
  if (!envName) return null;
  return parseConfig(env[envName]);
}

/**
 * Returns all 5 parsed Firebase configs as one keyed object for server-side syncing.
 */
export function getAllFirebaseConfigs(env) {
  if (!env) return {};
  return {
    anthocode: parseConfig(env.FIREBASE_ANTHOCODE_CONFIG),
    gomution: parseConfig(env.FIREBASE_GOMUTION_CONFIG),
    genius_hgma: parseConfig(env.FIREBASE_GENIUS_HGM_CONFIG),
    anthoflock: parseConfig(env.FIREBASE_ANTHOFLOCK_CONFIG),
    anthoflock_ai: parseConfig(env.FIREBASE_ANTHOFLOCK_AI_CONFIG)
  };
}

/**
 * Helper to check which projects are properly loaded (returns booleans only, never keys).
 */
export function getFirebaseConfigStatus(env) {
  const all = getAllFirebaseConfigs(env);
  return Object.fromEntries(
    Object.entries(all).map(([key, value]) => [key, Boolean(value)])
  );
}
