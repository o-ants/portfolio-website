import meal_planning from './assets/selected-work/meal-planning.webp'
import { nutritionUrl } from './nutrition/route'
import x5_blogger from './assets/selected-work/x5-blogger.webp'
import romb_finance from './assets/selected-work/romb-finance.webp'
import random_recipe from './assets/selected-work/random-recipe.webp'
import rustore from './assets/selected-work/rustore.webp'

export const selectedProjects = [
  {
    title: "Meal Planning Assistant",
    coverHeading: "Connecting meal planning with grocery shopping",
    category: "Personalized Nutrition",
    description: "A personalized meal-planning service that helps users build a weekly nutrition plan based on their goals, preferences, and calorie needs. I designed the end-to-end experience from onboarding and plan generation to daily meals, shopping, and plan management",
    coverDescription: { compact: true, top: 397, originalHeight: 111, text: "I led the end-to-end design of a personalized meal planning experience for one of Russia’s largest supermarket chains, connecting weekly meal plans with online grocery shopping" },
    coverMetrics: { top: 541, bottom: 605 },
    mobileCard: {
      category: 'Grocery Retail',
      tags: ['FoodTech', 'B2C', 'Personalization'],
      metrics: [['28k', 'Users'], ['17k', 'Questionnaires completed']],
    },
    image: meal_planning,
    caseHref: nutritionUrl(),
    glow: "#c2f8c6",
  },
  {
    title: "RuStore",
    category: "Mobile Payments",
    description: "A new payment experience for an Android app marketplace with 20M+ MAU. I designed the carrier billing flow from research and benchmarking to launch, simplifying how users pay for apps and in-app purchases with their mobile number",
    coverDescription: { top: 308, originalHeight: 87, text: "I designed and shipped a carrier billing experience for an Android app marketplace with 20M+ monthly active users, enabling card-free app and in-app purchases" },
    mobileCard: {
      category: 'App marketplace',
      tags: ['Fintech', 'B2C', 'Payment'],
      heading: 'Paying for apps with a mobile balance',
    },
    image: rustore,
    caseHref: "?project=rustore",
    glow: "#68a5ff",
  },
  {
    title: "Random Recipe",
    category: "Recipe Discovery",
    description: "Designed the first gamified discovery mechanic for Food.ru, a major recipe media platform within X5 Group's retail ecosystem. Solved user decision fatigue through a quick-spin \"Random Recipe\" experience, boosting daily timespent by +174% across 100k+ mobile users.",
    coverDescription: { compact: true, top: 352, originalHeight: 87, text: "I designed an interactive recipe discovery experience for Food.ru, helping users decide what to cook while increasing engagement and time spent on the platform" },
    coverMetrics: { top: 482, bottom: 546 },
    mobileCard: {
      category: 'Recipe Platform',
      tags: ['FoodTech', 'B2C', 'Gamification'],
      heading: 'Turning everyday recipe discovery into a playful experience',
      metrics: [['100k', 'Users reached'], ['72%', 'Average engagement rate'], ['174%', 'Retention growth']],
    },
    image: random_recipe,
    caseHref: "?project=random-recipe",
    glow: "#f5e5ad",
  },
  {
    title: "X5 Blogger",
    coverHeading: "Connecting brands and creators",
    comingSoon: true,
    category: "Creator Platform",
    description: "A B2B platform designed to connect content creators with brands and streamline their collaboration. I led the UX/UI design of the creator and advertiser experiences, shaping complex workflows into a cohesive product from concept to MVP",
    coverDescription: { compact: true, top: 397, originalHeight: 87, text: "I designed an influencer marketing platform for X5 Group, one of Russia’s largest retailers, helping brands and creators collaborate and manage campaigns in one place" },
    coverMetrics: { top: 519, bottom: 582 },
    mobileCard: {
      category: 'Marketing Platform',
      tags: ['MarTech', 'B2B', 'Automation'],
      metrics: [['+10%', 'Campaign growth'], ['7%', 'Faster internal workflows'], ['70%', 'Data centralized']],
    },
    image: x5_blogger,
    glow: "#dbc9ff",
  },
  {
    title: "Romb Finance",
    category: "Crypto Wallet",
    description: "A Web3 platform for managing and exchanging cryptocurrencies across multiple blockchains. I led the UX/UI design of its web experience, focusing on simplifying complex crypto transactions for both beginners and experienced users",
    coverDescription: { top: 352, originalHeight: 87, text: "I designed a web exchange experience for a multi-chain crypto platform, simplifying complex transactions and refining the core flow through usability testing" },
    mobileCard: {
      category: 'Web3 Platform',
      tags: ['Fintech', 'B2C', 'Crypto'],
      heading: 'Making crypto exchange easier to understand',
    },
    image: romb_finance,
    caseHref: "?project=romb-finance",
    glow: "#8edfe9",
  },
]
