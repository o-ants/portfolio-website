const perspective = 1240
export const deckFoldAngle = 60
const cardBackAngle = -65

export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
export const mix = (from: number, to: number, amount: number) => from + (to - from) * amount

export function deckPose(index: number, position: number, selected: number | null, layer: number, last: number, height: number, cardHeight: number, topLimit: number, reduced: boolean) {
  const depth = layer / last
  const distance = index - position
  const step = Math.min(.092, .83 / last)
  const span = step * last
  let scale = mix(.62, .92, depth)
  let y = ((layer - position) * step + mix(-span / 2, span * .33, position / last)) * height
  let z = reduced ? 0 : mix(-125, 4, depth)
  let angle = reduced ? -34 : mix(-51, cardBackAngle, clamp(Math.abs(distance) / 2, 0, 1))
  let scaleY = scale * (reduced ? .77 : 1)

  if (selected !== null) {
    const previewTop = topLimit + height * .018
    const raisedY = -height * .062
    const previewScale = clamp(2 * (raisedY - previewTop) / Math.max(1, cardHeight), .78, 1)
    const previewY = Math.max(raisedY, previewTop + cardHeight * previewScale / 2)
    if (index === selected) return [previewY, 0, 0, previewScale, previewScale]

    // Keep the preview's projected width as the sheet slides under the folder lip.
    z = reduced ? 0 : mix(-120, -15, depth)
    angle = reduced ? 0 : -12
    const radians = angle * Math.PI / 180
    const topDepth = -cardHeight * Math.sin(radians) / (2 * perspective)
    scale = previewScale * (1 - z / perspective) / (1 + previewScale * topDepth)
    scaleY = scale
    const topEdge = -cardHeight * scaleY / 2
    const projectedY = height * (.52 + (last - layer) * .008)
    y = projectedY * (1 - (z + topEdge * Math.sin(radians)) / perspective) - topEdge * Math.cos(radians)
  }

  return [y, z, angle, scale, scaleY]
}

export function swipeSteps(delta: number, horizontal: number, height: number) {
  return Math.abs(delta) >= 36 && Math.abs(delta) > Math.abs(horizontal)
    ? Math.sign(delta) * (1 + Math.floor(Math.abs(delta) / Math.max(72, height * .23)))
    : 0
}
