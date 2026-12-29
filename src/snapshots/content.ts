import type { SnapshotId } from './route'
import basket from '../assets/other-projects/snapshots/basket-full.webp'
import recipes from '../assets/other-projects/snapshots/recipes-full.webp'
import audio from '../assets/other-projects/snapshots/audio.webp'
import learn from '../assets/other-projects/snapshots/learn.webp'
import read from '../assets/other-projects/snapshots/read.webp'
import ratios from '../assets/other-projects/snapshots/banking-ratios.webp'
import integration from '../assets/other-projects/snapshots/banking-integration.webp'
import dashboard from '../assets/other-projects/snapshots/banking-dashboard.webp'
import deliveryStart from '../assets/other-projects/snapshots/delivery-start.webp'
import deliveryAddress from '../assets/other-projects/snapshots/delivery-address.webp'
import deliveryTime from '../assets/other-projects/snapshots/delivery-time.webp'
import deliveryComplete from '../assets/other-projects/snapshots/delivery-complete.webp'

type Visual = {
  title: string
  src: string
  width: number
  height: number
}

type Snapshot = {
  title: string
  company: string
  tags: [label: string, width: number][]
  description: string
  task: string
  contribution: string
  outcome: string
  outcomeTitle?: string
  liveUrl?: string
  webPreviews?: Visual[]
  visuals?: Visual[]
}

export const snapshots: Record<SnapshotId, Snapshot> = {
  'sber-cib': {
    title: 'Sber CIB — Banking Analytics',
    company: 'Sber CIB',
    tags: [['FinTech', 70], ['B2B', 50], ['Enterprise', 83]],
    description: 'An internal analytics platform designed to help banking analysts monitor and work with CIB performance indicators.',
    task: 'Make complex financial data easier for analysts to access, understand, and navigate.',
    contribution: 'Designed the UX/UI of the analytics platform from the ground up, structuring information and key analytical workflows.',
    outcome: "Designed an MVP that established the platform's core information architecture and analytical experience.",
    visuals: [
      { title: 'Ratio analysis', src: ratios, width: 1280, height: 838 },
      { title: 'Integration log', src: integration, width: 1280, height: 838 },
      { title: 'Ratios dashboard in English', src: dashboard, width: 1280, height: 838 },
    ],
  },
  'heavy-item-delivery': {
    title: 'Heavy Item Delivery — Pyaterochka',
    company: 'Pyaterochka',
    tags: [['E-commerce', 99], ['Last-Mile Delivery', 125], ['B2C', 50]],
    description: 'An in-app delivery experience allowing customers to shop in-store and have heavy purchases delivered to their homes.',
    task: 'Make it easier for customers to transport heavy groceries without carrying them home.',
    contribution: 'Designed the end-to-end UX/UI flow, covering delivery setup, address selection, order confirmation, and edge cases.',
    outcome: 'Completed the design of the delivery journey, including its main scenarios and exception states.',
    visuals: [
            { title: 'Delivery introduction', src: deliveryStart, width: 706, height: 1568 },
      { title: 'Pickup and delivery addresses', src: deliveryAddress, width: 706, height: 1568 },
      { title: 'Delivery time and order', src: deliveryTime, width: 706, height: 1568 },
      { title: 'Completed delivery and feedback', src: deliveryComplete, width: 706, height: 1568 },
    ],
  },
  'recipes-made-simple': {
    title: 'Recipes Made Simple',
    company: 'Vyruchaem Foundation',
    tags: [['Accessibility', 96], ['Inclusive Design', 117], ['FoodTech', 81]],
    description: 'An inclusive recipe website for people with disabilities, featuring plain-language instructions, audio support, and adjustable difficulty levels.',
    task: 'Make cooking instructions easier to understand and follow for people with different accessibility needs.',
    contribution: 'Led the UX/UI design from scratch, creating a simple recipe experience with step-by-step guidance and accessible content.',
    outcome: 'Delivered the product design from initial concept to MVP.',
    liveUrl: 'https://prosto.food.ru/',
    webPreviews: [
      { title: 'Recipes Made Simple', src: recipes, width: 1440, height: 3480 },
      { title: 'Audio recipe', src: audio, width: 1248, height: 4872 },
      { title: 'Learn to cook', src: learn, width: 1248, height: 2181 },
      { title: 'How to read a recipe', src: read, width: 1248, height: 5193 },
    ],
  },
  'market-basket-analysis': {
    title: 'Market Basket Analysis',
    company: 'X5 Group',
    tags: [['FoodTech', 81], ['B2C', 48], ['Web', 51]],
    description: "A web service that analyzes users' grocery purchases and helps them understand their eating habits through personalized nutrition recommendations.",
    task: 'Turn grocery purchase data into useful, easy-to-understand insights about nutrition.',
    contribution: 'Designed the UX/UI experience for reviewing grocery basket analysis and exploring nutrition recommendations.',
    outcomeTitle: 'Product launched',
    outcome: 'The grocery basket analysis service was released to users.',
    webPreviews: [
      { title: 'Market Basket Analysis', src: basket, width: 1440, height: 8974 },
    ],
  },
}
