import type { Language } from '../content'

const caseId = 'nutrition-assistant'

export function nutritionUrl(language: Language = 'en') {
  return `?case=${caseId}${language === 'ru' ? '&lang=ru' : ''}`
}

export function getNutritionLanguage(search: string): Language | null {
  const params = new URLSearchParams(search)
  if (params.get('case') !== caseId) return null
  return params.get('lang') === 'ru' ? 'ru' : 'en'
}
