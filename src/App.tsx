import { lazy, Suspense } from 'react'
import { getNutritionLanguage } from './nutrition/route'
import { getSnapshotId } from './snapshots/route'
import InkFlowField from './InkFlowField'
import SelectedWork from './SelectedWork'
import OtherProjects from './OtherProjects'
import { PortfolioHeader,PortfolioHero,PortfolioAbout,WorkExperience,PortfolioFooter } from './PortfolioSections'
import './style.css'
import './portfolio-layout.css'
const RandomRecipeCase = lazy(() => import('./random-recipe/RandomRecipeCase'))
const RuStoreCase = lazy(() => import('./rustore/RuStoreCase'))
const ProjectSnapshot = lazy(() => import('./snapshots/ProjectSnapshot'))
const DesktopCase = lazy(() => import('./nutrition/DesktopCase'))
const NutritionCase = lazy(() => import('./nutrition/NutritionCase'))

export default function App(){
  const projectParam = new URLSearchParams(window.location.search).get('project')
  if (projectParam === 'random-recipe') return <Suspense fallback={null}><RandomRecipeCase /></Suspense>
  if (projectParam === 'rustore') return <Suspense fallback={null}><RuStoreCase /></Suspense>
  const language = getNutritionLanguage(window.location.search)
  if (language === 'en') return <Suspense fallback={null}><DesktopCase /></Suspense>
  if (language === 'ru') return <Suspense fallback={null}><NutritionCase language={language} /></Suspense>
  const project = getSnapshotId(window.location.search)
  if (project) return <Suspense fallback={null}><ProjectSnapshot id={project} /></Suspense>
  return <><InkFlowField/><a className="skip-link" href="#main">Skip to content</a><div className="page portfolio-home" id="page-top"><PortfolioHeader/><main id="main"><PortfolioHero/><SelectedWork language="en"/><OtherProjects/><PortfolioAbout/><WorkExperience/></main><PortfolioFooter omitTerminalPeriod /></div></>}
