import type { SnapshotId } from './route'
import basket from '../assets/other-projects/snapshots/basket-full.webp'
import recipes from '../assets/other-projects/snapshots/recipes-full.webp'
import audio from '../assets/other-projects/snapshots/audio.webp'
import learn from '../assets/other-projects/snapshots/learn.webp'
import read from '../assets/other-projects/snapshots/read.webp'
import meal1 from '../assets/other-projects/snapshots/meal-1.webp'
import meal2 from '../assets/other-projects/snapshots/meal-2.webp'
import meal3 from '../assets/other-projects/snapshots/meal-3.webp'
import eventVenue from '../assets/other-projects/snapshots/event-screen-venue.webp'
import eventList from '../assets/other-projects/snapshots/event-screen-list.webp'
import eventHome from '../assets/other-projects/snapshots/event-screen-home.webp'
import eventDetail from '../assets/other-projects/snapshots/event-screen-detail.webp'
import eventDesktop from '../assets/other-projects/snapshots/event-desktop.webp'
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
  tags: string[]
  description: string
  task: string
  contribution: string
  outcome: string
  outcomeTitle?: string
  liveUrl?: string
  webPreviews?: Visual[]
  phoneVisuals?: Visual[]
  visuals?: Visual[]
}

export const snapshots: Record<SnapshotId, Snapshot> = {
  'sber-cib': {
    title: 'Sber CIB — Banking Analytics',
    company: 'Sber CIB',
    tags: ['FinTech', 'B2B', 'Enterprise'],
    description: 'An internal analytics platform designed to help banking analysts monitor and work with CIB performance indicators.',
    task: 'Make complex financial data easier for analysts to access, understand, and navigate.',
    contribution: 'Designed the UX/UI of the analytics platform from the ground up, structuring information and key analytical workflows.',
    outcome: "Designed an MVP that established the platform's core information architecture and analytical experience.",
    visuals: [
      { title: 'Ratio analysis', src: ratios, width: 2428, height: 1604 },
      { title: 'Integration log', src: integration, width: 2474, height: 1544 },
      { title: 'Ratios dashboard in English', src: dashboard, width: 2488, height: 1552 },
    ],
  },
  'heavy-item-delivery': {
    title: 'Heavy Item Delivery — Pyaterochka',
    company: 'Pyaterochka',
    tags: ['E-commerce', 'Last-Mile Delivery', 'B2C'],
    description: 'An in-app delivery experience allowing customers to shop in-store and have heavy purchases delivered to their homes.',
    task: 'Make it easier for customers to transport heavy groceries without carrying them home.',
    contribution: 'Designed the end-to-end UX/UI flow, covering delivery setup, address selection, order confirmation, and edge cases.',
    outcome: 'Completed the design of the delivery journey, including its main scenarios and exception states.',
    phoneVisuals: [
      { title: 'Delivery introduction', src: deliveryStart, width: 706, height: 1568 },
      { title: 'Pickup and delivery addresses', src: deliveryAddress, width: 706, height: 1568 },
      { title: 'Delivery time and order', src: deliveryTime, width: 706, height: 1568 },
      { title: 'Completed delivery and feedback', src: deliveryComplete, width: 706, height: 1568 },
    ],
  },
  'recipes-made-simple': {
    title: 'Recipes Made Simple',
    company: 'Vyruchaem Foundation',
    tags: ['Accessibility', 'Inclusive Design', 'FoodTech'],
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
  'weekly-meal-planner': {
    title: "Weekly Meal Planner — Food.ru",
    company: "Food.ru",
    tags: ["FoodTech","Personalization","B2C"],
    description: "A concept for expanding Food.ru’s existing weekly menu feature into a personalized meal planning service tailored to users’ preferences, goals, and daily routines.",
    task: "Explore new ways to attract users to Food.ru by offering a more personalized meal planning experience.",
    contribution: "Designed the end-to-end user flow, from calorie calculation and a preference questionnaire to a personalized weekly meal plan.",
    outcome: "Developed an interactive concept that could be integrated into Food.ru or launched as a standalone service.",
    webPreviews: [
      { title: 'Calorie calculator', src: meal1, width: 1440, height: 2567 },
      { title: 'Meal preferences', src: meal2, width: 1440, height: 2986 },
      { title: 'Weekly meal plan', src: meal3, width: 1440, height: 3924 },
    ],
  },
  'event-calendar': {
    title: "Event Calendar — Perekrestok",
    company: "Pyaterochka",
    tags: ["Retail","Event Discovery","B2C"],
    description: "A mobile-friendly event calendar helping customers discover culinary workshops, tastings, and other in-store experiences.",
    task: "Make it easy for customers to discover upcoming events and plan their store visits.",
    contribution: "Designed the UX/UI of the event calendar, including date selection, event filters, venue navigation, and event cards.",
    outcome: "Launched a digital event calendar for Perekrestok’s flagship supermarket at Afimall City.",
    phoneVisuals: [
      { title: 'Flagship store calendar', src: eventVenue, width: 450, height: 1002 },
      { title: 'Upcoming events list', src: eventList, width: 450, height: 1002 },
      { title: 'Calendar home and date filters', src: eventHome, width: 450, height: 1002 },
      { title: 'Event details', src: eventDetail, width: 450, height: 1002 },
    ],
    visuals: [
      { title: 'Event calendar on desktop', src: eventDesktop, width: 1280, height: 838 },
    ],
  },
  'market-basket-analysis': {
    title: 'Market Basket Analysis',
    company: 'X5 Group',
    tags: ['FoodTech', 'B2C', 'Web'],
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
