import type { CSSProperties } from 'react'
import { illustrations, type IllustrationLayer } from './illustrations'

const assetRoot = import.meta.env.BASE_URL + 'random-recipe/v3/'

export function RecipeIllustration({ name, label }: { name: keyof typeof illustrations; label: string }) {
  const layers: IllustrationLayer[] = illustrations[name]
  const canvas = layers[0]
  return <figure className="rr-illustration" aria-label={label} tabIndex={0}>
    <div className="rr-board" style={{ aspectRatio: canvas.width + ' / ' + canvas.height, backgroundColor: canvas.fill }}>
      {layers.slice(1).map((layer, index) => {
        const position: CSSProperties = {
          left: layer.x / canvas.width * 100 + '%',
          top: layer.y / canvas.height * 100 + '%',
          width: layer.width / canvas.width * 100 + '%',
          height: layer.height / canvas.height * 100 + '%',
        }
        if (layer.image) return <img key={index} style={position} src={assetRoot + layer.image} alt={layer.alt || ''} loading="lazy" decoding="async" />
        if (layer.text) return <span key={index} style={{
          ...position, color: layer.color,
          fontSize: (layer.size || 16) / canvas.width * 100 + 'cqw',
          fontWeight: layer.weight, lineHeight: layer.line,
          textAlign: layer.align as CSSProperties['textAlign'],
          justifyContent: layer.vertical === 'center' ? 'center' : layer.vertical === 'bottom' ? 'end' : 'start',
        }}>{layer.text}</span>
        return <i key={index} aria-hidden="true" style={{
          ...position, backgroundColor: layer.fill,
          borderRadius: (layer.radius || 0) / canvas.width * 100 + 'cqw',
        }} />
      })}
    </div>
  </figure>
}
