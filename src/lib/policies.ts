// My policies, which are pulled in from https://github.com/bsoyka/policy. Each key
// is the file's name there, and `slug` is its address here.
export const policies = {
  "privacy-policy": {
    slug: "privacy",
    icon: "lock",
    summary: "What personal information I collect, why, and who else handles it",
  },
  "security-policy": {
    slug: "security",
    icon: "shield",
    summary: "How to report a vulnerability, and what to expect when you do",
  },
  "code-of-conduct": {
    slug: "conduct",
    icon: "users",
    summary: "How everyone taking part in my projects should treat each other",
  },
} as const;

export type PolicyId = keyof typeof policies;
