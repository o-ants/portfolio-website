export type Box = readonly [x: number, y: number, width: number, height: number]
type TextTag = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'dt' | 'dd' | 'ul' | 'a'
export type Node = {
  box: Box
} & (
  | { kind: 'text'; tag: TextTag; text: string; font: readonly [size: number, lineHeight: number, weight: number]; color: string; serif?: boolean; center?: boolean; desktopText?: string; desktopTracking?: string; caption?: boolean; tagText?: boolean; link?: string; heading?: string }
  | { kind: 'group'; tag?: 'div' | 'dl'; mobileLayout?: 'tags' | 'meta' | 'metrics' | 'pairs'; children?: Node[]; bg?: string; stroke?: string; radius?: number; divider?: boolean; pressRule?: boolean }
  | { kind: 'image'; src: string; label: string }
  | { kind: 'meal'; label: string; bg: string; radius: number }
  | { kind: 'onboarding'; deviceBox: Box; detailsBox: Box; intro: Node }
  | { kind: 'back' }
)
export type Block = { id: string; kind: 'hero' | 'results' | 'chapter'; gap: number; height: number; nodes: Node[] }
