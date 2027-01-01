import { returnToWork } from './workReturn'
export function CaseBackArrow() {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697M20.5019 12H3.67188" stroke="currentColor"
        strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
}

export function CaseBackLink() {
  return <a className="case-back-link" href={import.meta.env.BASE_URL + '#work'} aria-label="Back to Projects" onClick={returnToWork}>
    <CaseBackArrow />
    <span className="case-back-label">Back to Projects</span>
  </a>
}
