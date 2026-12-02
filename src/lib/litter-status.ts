import type { Litter } from '@wetnosellc/template-kit';

export type LitterStatus = "Planned" | "Upcoming" | "Current" | "Sold Out" | "Past" | "Unknown";

const SIX_MONTHS_MS = 6 * 30 * 24 * 60 * 60 * 1000;

export function getLitterStatus(litter: Litter): LitterStatus {
  const breeding = litter.breeding;
  const birthDate = litter.birthDate; // already a Date

  if (birthDate) {
    return birthDate < new Date(Date.now() - SIX_MONTHS_MS) ? "Past" : "Current";
  }

  if (breeding?.status === "Failed") return "Past";
  return breeding?.status === "Planned" ? "Planned" : "Upcoming";
}
