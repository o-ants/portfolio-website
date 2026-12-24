import meal_planning from './assets/selected-work/meal-planning.webp'
import { nutritionUrl } from './nutrition/route'
import x5_blogger from './assets/selected-work/x5-blogger.webp'
import romb_finance from './assets/selected-work/romb-finance.webp'
import random_recipe from './assets/selected-work/random-recipe.webp'
import rustore from './assets/selected-work/rustore.webp'

export const selectedProjects = [
  {
    title: "Meal Planning Assistant",
    category: "Personalized Nutrition",
    description: "A personalized meal-planning service that helps users build a weekly nutrition plan based on their goals, preferences, and calorie needs. I designed the end-to-end experience from onboarding and plan generation to daily meals, shopping, and plan management",
    image: meal_planning,
    caseHref: nutritionUrl(),
    glow: "#c2f8c6",
  },
  {
    title: "X5 Blogger",
    comingSoon: true,
    category: "Creator Platform",
    description: "A B2B platform designed to connect content creators with brands and streamline their collaboration. I led the UX/UI design of the creator and advertiser experiences, shaping complex workflows into a cohesive product from concept to MVP",
    image: x5_blogger,
    glow: "#dbc9ff",
  },
  {
    title: "Romb Finance",
    category: "Crypto Wallet",
    description: "A Web3 platform for managing and exchanging cryptocurrencies across multiple blockchains. I led the UX/UI design of its web experience, focusing on simplifying complex crypto transactions for both beginners and experienced users",
    image: romb_finance,
    caseHref: "?project=romb-finance",
    glow: "#8edfe9",
  },
  {
    title: "Random Recipe",
    category: "Recipe Discovery",
    description: "Designed the first gamified discovery mechanic for Food.ru, a major recipe media platform within X5 Group's retail ecosystem. Solved user decision fatigue through a quick-spin \"Random Recipe\" experience, boosting daily timespent by +174% across 100k+ mobile users.",
    image: random_recipe,
    caseHref: "?project=random-recipe",
    glow: "#f5e5ad",
  },
  {
    title: "RuStore",
    category: "Mobile Payments",
    description: "A new payment experience for an Android app marketplace with 20M+ MAU. I designed the carrier billing flow from research and benchmarking to launch, simplifying how users pay for apps and in-app purchases with their mobile number",
    image: rustore,
    caseHref: "?project=rustore",
    glow: "#68a5ff",
  },
]

