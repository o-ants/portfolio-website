import InkFlowField from './InkFlowField'
import SelectedWork from './SelectedWork'
import OtherProjects from './OtherProjects'
import { PortfolioHeader,PortfolioHero,PortfolioAbout,WorkExperience,PortfolioFooter } from './PortfolioSections'
import './style.css'
import './portfolio-layout.css'
export default function App(){return <><InkFlowField/><a className="skip-link" href="#main">Skip to content</a><div className="page" id="page-top"><PortfolioHeader/><main id="main"><PortfolioHero/><SelectedWork language="en"/><OtherProjects language="en" onOpen={()=>{}}/><PortfolioAbout/><WorkExperience/></main><PortfolioFooter/></div></>}
