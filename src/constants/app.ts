/**
 * Web3Forms access key — public by design (it can only submit to our inbox),
 * so it's safe to ship in client code. Used as a fallback when
 * NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY isn't set (e.g. missed on a new deploy).
 */
export const WEB3FORMS_ACCESS_KEY_FALLBACK = "1dd9e825-5002-4f92-af63-17a591f82d34";

/** Env var first, constant second. */
export const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY_FALLBACK;
