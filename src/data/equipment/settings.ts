/**
 * Catalog-wide flags. Keep independent rental off until the business confirms it.
 */
export const equipmentCatalogSettings = {
  /** When false, rental notes are never shown — even if an item defines them. */
  independentRentalEnabled: false,
} as const;
