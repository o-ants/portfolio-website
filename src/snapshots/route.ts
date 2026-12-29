export const snapshotIds = [
  'market-basket-analysis',
  'heavy-item-delivery',
  'sber-cib',
  'recipes-made-simple',
] as const

export type SnapshotId = (typeof snapshotIds)[number]

export function snapshotUrl(id: SnapshotId) {
  return `?project=${id}`
}

export function getSnapshotId(search: string): SnapshotId | undefined {
  const project = new URLSearchParams(search).get('project')
  return snapshotIds.find(id => id === project)
}
