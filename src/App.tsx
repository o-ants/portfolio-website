import { lazy, Suspense, type ReactNode } from 'react'
import { getNutritionLanguage } from './nutrition/route'
import { getSnapshotId } from './snapshots/route'
import InkFlowField from './InkFlowField'
import SelectedWork from './SelectedWork'
import OtherProjects from './OtherProjects'
import { PortfolioHeader,PortfolioHero,PortfolioAbout,WorkExperience,PortfolioFooter } from './PortfolioSections'
import './style.css'
import './portfolio-layout.css'
import './case-responsive.css'
const RandomRecipeCase = lazy(() => import('./random-recipe/RandomRecipeCase'))
const RuStoreCase = lazy(() => import('./rustore/RuStoreCase'))
const RombFinanceCase = lazy(() => import('./romb-finance/RombFinanceCase'))
const ProjectSnapshot = lazy(() => import('./snapshots/ProjectSnapshot'))
const NutritionV3Case = lazy(() => import('./nutrition/v3/NutritionV3Case'))
const NutritionCase = lazy(() => import('./nutrition/NutritionCase'))

function CasePage({ children, language = 'en' }: { children: ReactNode; language?: 'en' | 'ru' }) {
  return <>
    <div className="page case-header-shell">
      <PortfolioHeader homeUrl={import.meta.env.BASE_URL} language={language} />
    </div>
    <Suspense fallback={null}>{children}</Suspense>
  </>
}

export default function App(){
  const projectParam = new URLSearchParams(window.location.search).get('project')
  if (projectParam === 'random-recipe') return <Suspense fallback={null}><RandomRecipeCase /></Suspense>
  if (projectParam === 'rustore') return <Suspense fallback={null}><RuStoreCase /></Suspense>
  if (projectParam === 'romb-finance') return <Suspense fallback={null}><RombFinanceCase /></Suspense>
  const language = getNutritionLanguage(window.location.search)
  if (language === 'en') return <Suspense fallback={null}><NutritionV3Case /></Suspense>
  if (language === 'ru') return <CasePage language={language}><NutritionCase language={language} /></CasePage>
  const project = getSnapshotId(window.location.search)
  if (project) return <CasePage><ProjectSnapshot id={project} /></CasePage>
  return <><InkFlowField/><a className="skip-link" href="#main">Skip to content</a><div className="page portfolio-home" id="page-top"><PortfolioHeader/><main id="main"><PortfolioHero/><SelectedWork language="en"/><OtherProjects/><PortfolioAbout/><WorkExperience/></main><PortfolioFooter omitTerminalPeriod /></div></>}
