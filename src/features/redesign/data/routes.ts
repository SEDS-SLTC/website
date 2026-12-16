import { SITE_CONFIG } from "@/data/site";

export interface RedesignRouteEntry {
  label: string;
  href: string;
}

/**
 * Canonical route list derived from SITE_CONFIG so no duplicate navigation
 * data is introduced.
 */
export const REDESIGN_ROUTES: RedesignRouteEntry[] = SITE_CONFIG.navigation
  .filter((item) => !item.isCta)
  .map(({ label, href }) => ({ label, href }));

