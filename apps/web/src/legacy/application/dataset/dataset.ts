/** a generic dataloader that assumes ASAM OpenLABEL annotation scheme. */
export const Dataset = {
  openLabel: 'openLabel',
} as const

export type DatasetKey = keyof typeof Dataset
export type DatasetValue = (typeof Dataset)[DatasetKey]
