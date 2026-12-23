import type { ReactNode } from 'react'
import { CaseNavigation } from '../CaseNavigation'
import { PortfolioFooter } from '../PortfolioSections'
import { ChapterMenu } from './ChapterMenu'
import { chapters } from './content'
import { RecipeIllustration } from './RecipeIllustration'
import './random-recipe.css'

const assets = import.meta.env.BASE_URL + 'random-recipe/v3/'

function Chapter({ index, title, lead, children }: { index: number; title: string; lead?: ReactNode; children: ReactNode }) {
  const chapter = chapters[index]
  return <section className="rr-chapter" id={chapter.id} tabIndex={-1} aria-labelledby={chapter.id + '-title'}>
    <header className="rr-inset rr-introduction"><span className="rr-label">{chapter.label}</span>
      <div className={lead ? 'rr-columns' : undefined}><h2 id={chapter.id + '-title'}>{title}</h2>{lead && <div className="rr-copy">{lead}</div>}</div>
    </header>{children}
  </section>
}

function TextGroup({ title, children }: { title: string; children: ReactNode }) {
  return <div className="rr-text-group"><h3>{title}</h3>{children}</div>
}

function Fact({ title, children }: { title: string; children: ReactNode }) {
  return <div className="rr-fact"><h3>{title}</h3><p>{children}</p></div>
}

function Callout({ title, children }: { title: string; children: ReactNode }) {
  return <aside className="rr-callout rr-inset"><h3>{title}</h3><p>{children}</p></aside>
}

export default function RandomRecipeCase() {
  return <main className="rr-page" id="main">
    <article className="rr-article">
      <ChapterMenu />
      <header className="rr-hero">
        <div className="rr-inset rr-hero-copy">
          <a className="rr-back" href={import.meta.env.BASE_URL + '#work'}><span aria-hidden="true">←</span> Back to Projects</a>
          <p className="rr-kicker">Food.ru / Random Recipe</p>
          <ul className="rr-tags">{["FoodTech","Gamification","B2C","User Engagement"].map(tag => <li key={tag}>{tag}</li>)}</ul>
          <h1>Turning recipe discovery into a game</h1><p>I designed a cross-platform recipe discovery experience for Food.ru that reached 100K+ users and increased engagement and time spent in the app</p>
          <dl className="rr-meta"><div><dt>Role</dt><dd>Product designer</dd></div>
          <div><dt>Year</dt><dd>2025</dd></div>
          <div><dt>Company</dt><dd>X5 Group</dd></div>
          <div><dt>Platform</dt><dd>Web, iOS, Android</dd></div>
          <div><dt>Scope</dt><dd>Recipe discovery</dd></div>
          <div><dt>Status</dt><dd>Released on iOS & Android</dd></div></dl>
        </div>
        <img className="rr-cover" src={assets + 'hero.webp'} alt="Three Food.ru recipe discovery screens on a food photography background" width="1280" height="552" fetchPriority="high" />
        <div className="rr-results"><h2 className="rr-inset">Key results</h2><dl className="rr-metrics">
          <div><dt>Feature users since launch</dt><dd>~100K</dd></div>
          <div><dt>Feature engagement on iOS / Android</dt><dd>82% / 61%</dd></div>
          <div><dt>Daily time spent vs. the app average</dt><dd>+174%</dd></div>
        </dl><p className="rr-source rr-inset">Source: Food.ru mobile team’s annual results.</p></div>
      </header>
      <Chapter index={0} title="About the project">
        <div className="rr-facts rr-inset"><Fact title="Overview">Food.ru is a recipe and culinary media platform within X5 Group, one of Russia’s largest retail companies. Random Recipe was designed to help users discover new dishes when they don’t know what to cook.</Fact>
          <Fact title="Challenge">Make recipe discovery more engaging without adding complexity to the existing user experience.</Fact>
          <Fact title="My role">I explored different interaction mechanics and designed the recipe discovery experience, from initial concepts to the button-based and swipe-based flows.</Fact>
          <Fact title="Outcome">The feature reached around 100,000 users and showed strong engagement across iOS and Android.</Fact></div>
      </Chapter>
      <Chapter index={1} title="Making recipe discovery more engaging">
        <div className="rr-problems rr-inset"><TextGroup title="User Problem"><p>When users don’t know what to cook, browsing a large recipe catalogue can require too much time and effort</p></TextGroup>
          <TextGroup title="Business Problem"><p>Search and categories primarily serve users who already know what they want, limiting opportunities to engage those looking for inspiration.</p></TextGroup></div>
        <div className="rr-facts rr-inset"><Fact title="Business goals">Increase engagement and time spent while creating more opportunities to connect recipe discovery with grocery shopping within X5’s retail ecosystem.</Fact>
          <Fact title="Design task">Explore different interaction mechanics and design a simple, engaging way to discover new recipes.</Fact></div>
        <Callout title="Product hypothesis">If we make recipe discovery easier and introduce an element of surprise, users may explore more recipes and spend more time interacting with the product.</Callout>
      </Chapter>
      <Chapter index={2} title={'Turning discovery into\na playful experience'} lead={<p>Instead of creating a separate game, I introduced an element of surprise into recipe discovery, making it easier and more engaging to explore new dishes.</p>}>
        <div className="rr-principles rr-inset"><h3>Design principles</h3><ol>
          <li><img src={assets + 'surprise.webp'} alt="" loading="lazy" /><span className="rr-label">01</span><h4>Surprise</h4><p>A new recipe with every interaction.</p></li>
          <li><img src={assets + 'low-effort.webp'} alt="" loading="lazy" /><span className="rr-label">02</span><h4>Low effort</h4><p>One action to discover the next dish.</p></li>
          <li><img src={assets + 'practical-value.webp'} alt="" loading="lazy" /><span className="rr-label">03</span><h4>Practical value</h4><p>Discover recipes worth cooking.</p></li>
        </ol></div>
      </Chapter>
      <Chapter index={3} title="Finding the right interaction model" lead={<p>I explored different ways to make recipe discovery simple and engaging, from button-based navigation to swipe-based interactions.</p>}>
        <div className="rr-iteration">
          <div className="rr-inset"><TextGroup title="Iteration 01 / Building the Initial Experience"><p>The initial concept introduced random recipe discovery within a familiar recipe card. Users could discover a new dish, return to a previous suggestion, explore recipes within a category, or open the full recipe.</p></TextGroup></div>
          <RecipeIllustration name="anatomy" label="Anatomy of the recipe card" />
        </div>
        <div className="rr-inset"><TextGroup title="Design constraints"><p>The initial concept allowed users to discover more recipes within a selected category. Due to backend limitations, this interaction was removed, and category labels became informational only.</p></TextGroup></div>
        <div className="rr-inset"><TextGroup title="Iteration 02 / Exploring swipe-based interactions"><p>The product team later wanted to explore new interaction patterns to engage younger audiences, who were considered more likely to shop for groceries online.</p></TextGroup></div>
        <Callout title="Iteration Hypothesis">Familiar swipe-based interactions could make recipe discovery more appealing to younger users and encourage further exploration.</Callout>
        <div className="rr-models"><h3 className="rr-display rr-inset">Exploring three interaction models</h3>
        <section className="rr-model"><header className="rr-inset"><h4>01. Full-screen vertical slider</h4><p>Immersive, photo-led discovery inspired by familiar social media interactions.</p><p>A full-screen canvas gives food photography more room, but requires a broader redesign. People may also need a cue to discover the vertical gesture.</p></header>
          <RecipeIllustration name="vertical" label="Full-screen vertical slider" /></section>
        <section className="rr-model"><header className="rr-inset"><h4>02. Image-based slider</h4><p>An incremental approach that introduces swipe navigation while preserving the existing recipe layout.</p></header>
          <RecipeIllustration name="imageSlider" label="Image-based slider" /><p className="rr-inset">This approach preserves the existing layout but requires recipe imagery, nutritional information, and the recipe link to update in sync.</p></section>
        <section className="rr-model"><header className="rr-inset"><h4>03. Full-card swipe</h4><p>Recipe imagery, information and the primary action move together as a single interactive object.</p></header>
          <RecipeIllustration name="cardSwipe" label="Full-card swipe" /><p className="rr-inset">This approach preserves the existing card structure but requires careful handling of swipe gestures and interactive elements within the card.</p></section>
        </div>
      </Chapter>
      <Chapter index={4} title="Adapting the experience to platform constraints" lead={<p>Together with the product and engineering teams, I adapted the interaction model to the technical capabilities and available resources of each platform.</p>}>
        <div className="rr-releases"><figure><figcaption><span className="rr-label">Android · Released</span><h3>Button-based navigation</h3></figcaption><img src={assets + 'android.webp'} alt="Android recipe discovery screen" width="220" height="456" loading="lazy" /></figure>
          <figure><figcaption><span className="rr-label">iOS · Released</span><h3>Horizontal card swipes</h3></figcaption><img src={assets + 'ios.webp'} alt="iOS recipe discovery screen" width="220" height="456" loading="lazy" /></figure></div>
      </Chapter>
      <Chapter index={5} title={'Measuring the impact\nof playful discovery'} lead={<p>According to the mobile team’s annual results, Random Recipe reached approximately 100,000 users. Daily time spent among feature users was 174% higher than the app average.</p>}>
        <div className="rr-performance"><table><caption>Platform performance</caption><thead><tr><th scope="col"><span className="rr-sr">Stage</span></th><th scope="col">iOS · Swipes<br />37% of feature users</th><th scope="col">Android · Buttons<br />63% of feature users</th></tr></thead>
          <tbody>{performanceRows.map(([name, ios, android]) => <tr key={name}><th scope="row">{name}</th>{[ios, android].map(rate => <td key={rate}>{rate}<span className="rr-bar"><i style={{ width: rate }} /></span></td>)}</tr>)}</tbody>
        </table><p className="rr-source">Source: Food.ru mobile team’s annual results presentation.</p></div>
        <aside className="rr-insight"><TextGroup title="What the data tells us"><div className="rr-copy"><p>Engagement was higher on iOS, where users interacted with recipes through swipes rather than buttons. However, differences between platform audiences and implementations make it difficult to attribute this result to the interaction model alone.</p><p>A controlled experiment would help determine whether swipe-based navigation increases engagement. Conversion from recipe discovery to grocery purchases would be another important metric to explore.</p></div></TextGroup></aside>
      </Chapter>
      <Chapter index={6} title="Small interactions can create meaningful product value" lead={<><p>This project taught me that making an existing experience more engaging doesn’t necessarily require a major redesign. A simple interaction can create a new way to explore content.</p><p>I also learned how to balance interaction design with technical constraints while preserving the core value of the feature.</p></>}>
        <div className="rr-next rr-inset"><h3>What I would explore next</h3><ul><li><h4>Validate the interaction model</h4><p>Run a controlled experiment to compare button-based and swipe-based navigation under similar conditions.</p></li>
          <li><h4>Measure recipe discovery conversion</h4><p>Track how often users open a full recipe after discovering it through the feature.</p></li>
          <li><h4>Evaluate the impact on grocery shopping</h4><p>Explore whether random recipe discovery leads to grocery purchases within X5’s retail ecosystem.</p></li>
          <li><h4>Understand long-term engagement</h4><p>Measure repeat usage and explore how different audience segments interact with the feature.</p></li></ul></div>
      </Chapter>
      <CaseNavigation previousLabel="‹ BACK" nextLabel="NEXT ›" previous={{ title: 'RuStore', project: 'rustore' }} next={{ title: 'X5 Blogger', project: 'x5-blogger' }} />
    </article>
    <div className="rr-inset rr-footer"><PortfolioFooter omitTerminalPeriod /></div>
  </main>
}

const performanceRows = [
  [
    "Recipes tab",
    "44%",
    "16%"
  ],
  [
    "Tapped roulette",
    "12%",
    "7%"
  ],
  [
    "Engaged with feature",
    "82%",
    "61%"
  ]
] as const
