import type { CSSProperties } from 'react'
import { illustrations, type IllustrationLayer } from './illustrations'

const assetRoot = import.meta.env.BASE_URL + 'random-recipe/v3/'

function mobileGroups(name: keyof typeof illustrations, layers: IllustrationLayer[]) {
  const content = layers.filter(layer => layer.text || layer.image?.endsWith('.webp'))
  const phone = (layer: IllustrationLayer) => layer.image && layer.height === 456
  if (name === 'anatomy') {
    const details = content.filter(layer => layer.x >= 486)
    return [
      content.filter(layer => layer.x < 486),
      ...[true, false].flatMap(firstRow => [true, false].map(firstColumn =>
        details.filter(layer => (layer.y < 300) === firstRow && (layer.x < 860) === firstColumn))),
    ]
  }
  if (name === 'vertical') {
    const cards = content.filter(phone).map((_, index) =>
      content.filter(layer => layer.x >= 120 + index * 354 && layer.x < 470 + index * 354))
    return [...cards, content.filter(layer => layer.x < 120)]
  }
  const dividingX = 600
  return [content.filter(layer => layer.x < dividingX), content.filter(layer => layer.x >= dividingX)].map(group =>
    [...group.filter(phone), ...group.filter(layer => !phone(layer))])
}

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
    <div className={'rr-mobile-illustration rr-mobile-' + name}>
      {mobileGroups(name, layers.slice(1)).map((group, index) => <div key={index}>
        {group.map((layer, itemIndex) => {
          if (layer.image) return <img key={itemIndex} src={assetRoot + layer.image} alt={layer.alt || ''} width={layer.width} height={layer.height} loading="lazy" />
          return layer.weight && layer.weight >= 500
            ? <h4 key={itemIndex}>{layer.text}</h4>
            : <p key={itemIndex}>{layer.text}</p>
        })}
      </div>)}
    </div>
  </figure>
}
