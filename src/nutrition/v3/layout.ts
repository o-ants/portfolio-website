import type { Block } from './layoutTypes'

// Measurements and copy from Nutrition Assistant — V3-En (1440 px).
export const blocks: Block[] = [
  { id: "hero", kind: "hero", gap: 48, height: 1151.14, nodes: [
    { box: [0, 0, 1280, 1151.14], kind: "group", children: [
      { box: [0, 0, 1280, 550], kind: "group", children: [
        { box: [40, 0, 1200, 550], kind: "group", children: [
          { box: [0, 0, 1200, 50], kind: "back" },
          { box: [0, 82, 248, 23], kind: "text", text: "Perekrestok / Nutrition Assistant", tag: "p", font: [16, 23, 500], color: "#b8e6c8" },
          { box: [0, 137, 326, 41], kind: "group", children: [
            { box: [0, 0, 92, 41], kind: "group", bg: "#121212", stroke: "#262626", radius: 20, children: [
              { box: [9, 9, 74, 23], kind: "text", text: "FoodTech", tag: "p", font: [16, 23, 400], color: "#ffffff", tagText: true }
            ] },
            { box: [104, 0, 94, 41], kind: "group", bg: "#121212", stroke: "#262626", radius: 20, children: [
              { box: [9, 9, 76, 23], kind: "text", text: "E-grocery", tag: "p", font: [16, 23, 400], color: "#ffffff", tagText: true }
            ] },
            { box: [210, 0, 49, 41], kind: "group", bg: "#121212", stroke: "#262626", radius: 20, children: [
              { box: [9, 9, 31, 23], kind: "text", text: "B2C", tag: "p", font: [16, 23, 400], color: "#ffffff", tagText: true }
            ] },
            { box: [271, 0, 55, 41], kind: "group", bg: "#121212", stroke: "#262626", radius: 20, children: [
              { box: [9, 9, 37, 23], kind: "text", text: "0 → 1", tag: "p", font: [16, 23, 400], color: "#ffffff", tagText: true }
            ] }
          ] },
          { box: [0, 210, 1200, 124], kind: "text", text: "Bringing personalized nutrition into everyday grocery shopping", tag: "h1", font: [54, 62, 400], color: "#ffffff", serif: true, desktopText: "Bringing personalized nutrition into everyday\ngrocery shopping" },
          { box: [0, 366, 1200, 68], kind: "text", text: "I designed Nutrition Assistant from concept through post-launch expansion so Perekrestok shoppers could plan meals and buy the ingredients in the app.", tag: "p", font: [24, 34, 400], color: "#b0b0b0" },
          { box: [0, 466, 1200, 84], kind: "group", children: [
            { box: [0, 0, 1200, 1], kind: "group", bg: "#262626", divider: true },
            { box: [0, 25, 1200, 59], kind: "group", tag: "dl", children: [
              { box: [0, 0, 163, 59], kind: "group", tag: "div", children: [
                { box: [0, 0, 163, 23], kind: "text", text: "Role", tag: "dt", font: [16, 23, 400], color: "#b0b0b0" },
                { box: [0, 31, 163, 28], kind: "text", text: "Product designer", tag: "dd", font: [20, 28, 400], color: "#ffffff" }
              ] },
              { box: [223.8, 0, 110, 59], kind: "group", tag: "div", children: [
                { box: [0.0, 0, 110, 23], kind: "text", text: "Year", tag: "dt", font: [16, 23, 400], color: "#b0b0b0" },
                { box: [0.0, 31, 110, 28], kind: "text", text: "2025–2026", tag: "dd", font: [20, 28, 400], color: "#ffffff" }
              ] },
              { box: [394.6, 0, 89, 59], kind: "group", tag: "div", children: [
                { box: [0.0, 0, 89, 23], kind: "text", text: "Company", tag: "dt", font: [16, 23, 400], color: "#b0b0b0" },
                { box: [0.0, 31, 89, 28], kind: "text", text: "X5 Group", tag: "dd", font: [20, 28, 400], color: "#ffffff" }
              ] },
              { box: [544.4, 0, 266, 59], kind: "group", tag: "div", children: [
                { box: [0.0, 0, 266, 23], kind: "text", text: "Platform", tag: "dt", font: [16, 23, 400], color: "#b0b0b0" },
                { box: [0.0, 31, 266, 28], kind: "text", text: "iOS, Android · in-app service", tag: "dd", font: [20, 28, 400], color: "#ffffff" }
              ] },
              { box: [871.2, 0, 173, 59], kind: "group", tag: "div", children: [
                { box: [0.0, 0, 173, 23], kind: "text", text: "Scope", tag: "dt", font: [16, 23, 400], color: "#b0b0b0" },
                { box: [0.0, 31, 173, 28], kind: "text", text: "End-to-end UX/UI", tag: "dd", font: [20, 28, 400], color: "#ffffff" }
              ] },
              { box: [1105, 0, 95, 59], kind: "group", tag: "div", children: [
                { box: [0, 0, 95, 23], kind: "text", text: "Status", tag: "dt", font: [16, 23, 400], color: "#b0b0b0" },
                { box: [0, 31, 95, 28], kind: "text", text: "Launched", tag: "dd", font: [20, 28, 400], color: "#ffffff" }
              ] }
            ] }
          ] }
        ] }
      ] },
      { box: [0, 598, 1280, 553.14], kind: "image", src: "hero.webp", label: "Three Nutrition Assistant screens showing onboarding, a personalized meal plan, and a recipe" }
    ] }
  ] },
  { id: "key-results", kind: "results", gap: 48.0, height: 237.0, nodes: [
    { box: [0, 0.0, 1280, 237], kind: "group", children: [
      { box: [0, 0.0, 1280, 65], kind: "group", children: [
        { box: [40, 0.0, 1200, 65], kind: "text", text: "Key results", tag: "h2", font: [54, 65, 400], color: "#ffffff", serif: true }
      ] },
      { box: [0, 89.0, 1280, 148], kind: "group", tag: "dl", children: [
        { box: [0, 0.0, 628, 148], kind: "group", bg: "#121212", stroke: "#262626", radius: 24, tag: "div", children: [
          { box: [24, 97.0, 580, 34], kind: "text", text: "Users", tag: "dt", font: [24, 34, 400], color: "#b0b0b0", center: true },
          { box: [24, 17.0, 580, 60], kind: "text", text: "28K", tag: "dd", font: [56, 60, 400], color: "#ffffff", center: true }
        ] },
        { box: [652, 0.0, 628, 148], kind: "group", bg: "#121212", stroke: "#262626", radius: 24, tag: "div", children: [
          { box: [25, 97.0, 580, 34], kind: "text", text: "Questionnaires completed", tag: "dt", font: [24, 34, 400], color: "#b0b0b0", center: true },
          { box: [25, 17.0, 580, 60], kind: "text", text: "17K", tag: "dd", font: [56, 60, 400], color: "#ffffff", center: true }
        ] }
      ] }
    ] }
  ] },
  { id: "project-overview", kind: "chapter", gap: 112.0, height: 858.0, nodes: [
    { box: [0, 0.0, 1280, 858], kind: "group", children: [
      { box: [0, 0.0, 1280, 23], kind: "group", children: [
        { box: [40, 0.0, 1200, 23], kind: "text", text: "01 / Project overview", tag: "p", font: [16, 23, 500], color: "#b8e6c8" }
      ] },
      { box: [0, 47.0, 1280, 811], kind: "group", children: [
        { box: [0, 0.0, 1280, 65], kind: "group", children: [
          { box: [40, 0.0, 1200, 65], kind: "text", text: "About the project", tag: "h2", font: [54, 65, 400], color: "#ffffff", serif: true, heading: "project-overview-heading" }
        ] },
        { box: [0, 121.0, 1280, 690], kind: "group", children: [
          { box: [0, 0.0, 1280, 163], kind: "group", children: [
            { box: [40, 0.0, 1200, 163], kind: "group", tag: "div", children: [
              { box: [0, 0.0, 256, 45], kind: "text", text: "Overview", tag: "dt", font: [32, 45, 500], color: "#ffffff" },
              { box: [304, 0.0, 896, 170], kind: "text", text: "Nutrition Assistant is a personalized meal planning service integrated into the mobile app of Perekrestok, a major Russian supermarket chain and part of X5 Group. It connects healthy eating recommendations with grocery shopping, allowing users to plan meals and order ingredients in one experience. The menus were reviewed by nutrition specialists", tag: "dd", font: [24, 34, 400], color: "#b0b0b0" }
            ] }
          ] },
          { box: [0, 187.0, 1280, 129], kind: "group", children: [
            { box: [40, 0.0, 1200, 129], kind: "group", tag: "div", children: [
              { box: [0, 0.0, 256, 45], kind: "text", text: "Challenge", tag: "dt", font: [32, 45, 500], color: "#ffffff" },
              { box: [304, 0.0, 896, 68], kind: "text", text: "Bridge the gap between the intention to eat healthier and the everyday effort of planning meals and shopping for groceries", tag: "dd", font: [24, 34, 400], color: "#b0b0b0" }
            ] }
          ] },
          { box: [0, 340.0, 1280, 163], kind: "group", children: [
            { box: [40, 0.0, 1200, 163], kind: "group", tag: "div", children: [
              { box: [0, 0.0, 256, 45], kind: "text", text: "My Role", tag: "dt", font: [32, 45, 500], color: "#ffffff" },
              { box: [304, 0.0, 896, 102], kind: "text", text: "As the sole product designer, I designed Nutrition Assistant from scratch. I owned the end-to-end experience, from onboarding and meal planning to recipe exploration, grocery ordering, and post-launch expansion.", tag: "dd", font: [24, 34, 400], color: "#b0b0b0" }
            ] }
          ] },
          { box: [0, 527.0, 1280, 163], kind: "group", children: [
            { box: [40, 0.0, 1200, 163], kind: "group", children: [
              { box: [0, 0.0, 256, 45], kind: "text", text: "Outcome", tag: "dt", font: [32, 45, 500], color: "#ffffff" },
              { box: [304, 0.0, 896, 102], kind: "group", children: [
                { box: [0, 0.0, 896, 102], kind: "text", text: "The service launched in April 2026 and was later expanded to support ready-to-eat meals and Perekrestok’s Green Line private-label range, creating additional opportunities for product discovery and grocery shopping", tag: "dd", font: [24, 34, 400], color: "#b0b0b0" }
              ] }
            ] }
          ] }
        ] }
      ] }
    ] }
  ] },
  { id: "product-context", kind: "chapter", gap: 112.0, height: 780.0, nodes: [
    { box: [0, 0.0, 1280, 780], kind: "group", children: [
      { box: [0, 0.0, 1280, 291], kind: "group", children: [
        { box: [0, 0.0, 1280, 72], kind: "group", children: [
          { box: [0, 0.0, 1280, 1], kind: "group", children: [
            { box: [40, 0.0, 1200, 1], kind: "group", bg: "#262626", divider: true }
          ] },
          { box: [0, 49.0, 1280, 23], kind: "group", children: [
            { box: [40, 0.0, 1200, 23], kind: "text", text: "02 / Product context", tag: "p", font: [16, 23, 500], color: "#b8e6c8" }
          ] }
        ] },
        { box: [0, 96.0, 1280, 195], kind: "group", children: [
          { box: [40, 0.0, 1200, 195], kind: "group", children: [
            { box: [0, 0.0, 560, 195], kind: "text", text: "From interest in healthy eating to everyday action", tag: "h2", font: [54, 65, 400], color: "#ffffff", serif: true, heading: "product-context-heading", desktopText: "From interest in\nhealthy eating to\neveryday action" },
            { box: [608, 0.0, 592, 136], kind: "text", text: "Perekrestok’s customer research pointed to interest in personalized nutrition. A meal plan could make it easier to decide what to eat and help shoppers find products beyond their usual searches", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
          ] }
        ] }
      ] },
      { box: [0, 339.0, 1280, 214], kind: "group", children: [
        { box: [40, 0.0, 1200, 214], kind: "group", children: [
          { box: [0, 0.0, 576, 214], kind: "group", children: [
            { box: [0, 0.0, 584, 1], kind: "group", bg: "#262626", divider: true },
            { box: [0, 17.0, 576, 45], kind: "text", text: "User Problems", tag: "h3", font: [32, 45, 500], color: "#ffffff" },
            { box: [0, 78.0, 576, 136], kind: "text", text: "•  Overwhelming nutrition information\n•  Time-consuming meal planning\n•  Lack of personalization\n•  Disconnected planning and shopping", tag: "ul", font: [24, 34, 400], color: "#b0b0b0" }
          ] },
          { box: [624, 0.0, 576, 180], kind: "group", children: [
            { box: [0, 0.0, 584, 1], kind: "group", bg: "#262626", divider: true },
            { box: [0, 17.0, 576, 45], kind: "text", text: "Business Goals", tag: "h3", font: [32, 45, 500], color: "#ffffff" },
            { box: [0, 78.0, 576, 102], kind: "text", text: "•  Validate demand for personalized nutrition\n•  Give customers a reason to return to the app\n•  Grow grocery orders and product discovery", tag: "ul", font: [24, 34, 400], color: "#b0b0b0" }
          ] }
        ] }
      ] },
      { box: [0, 601.0, 1280, 179], kind: "group", bg: "#121212", stroke: "#b8e6c8", radius: 16, children: [
        { box: [41, 25.0, 430, 45], kind: "text", text: "Product hypothesis", tag: "h3", font: [32, 45, 500], color: "#ffffff" },
        { box: [41, 86.0, 1198, 68], kind: "text", text: "If we connect personalized meal planning with grocery shopping, users can spend less time deciding what to eat and move more easily from planning to purchasing.", tag: "p", font: [24, 34, 400], color: "#ffffff" }
      ] }
    ] }
  ] },
  { id: "product-design", kind: "chapter", gap: 112.0, height: 8146.0, nodes: [
    { box: [0, 0.0, 1280, 1241], kind: "group", children: [
      { box: [0, 0.0, 1280, 335], kind: "group", children: [
        { box: [0, 0.0, 1280, 23], kind: "group", children: [
          { box: [40, 0.0, 1200, 23], kind: "text", text: "03 / Product design", tag: "p", font: [16, 23, 500], color: "#b8e6c8" }
        ] },
        { box: [0, 47.0, 1280, 288], kind: "group", children: [
          { box: [40, 0.0, 1200, 288], kind: "group", children: [
            { box: [0, 0.0, 560, 130], kind: "text", text: "From requirements to a product experience", tag: "h2", font: [54, 65, 400], color: "#ffffff", serif: true, heading: "product-design-heading", desktopText: "From requirements to\na product experience" },
            { box: [608, 0.0, 592, 288], kind: "group", children: [
              { box: [0, 0.0, 592, 170], kind: "text", text: "I worked with the project lead to translate the brief and nutrition specialists’ recommendations into user flows and information architecture. I collaborated with the external engineering team throughout implementation.", tag: "p", font: [24, 34, 400], color: "#b0b0b0" },
              { box: [0, 186.0, 592, 102], kind: "text", text: "The experience was designed to take users from personalized nutritional recommendations to grocery shopping without leaving the retailer’s app.", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
            ] }
          ] }
        ] }
      ] },
      { box: [0, 383.0, 1280, 268], kind: "image", src: "core-journey.svg", label: "Core user journey: onboarding, questionnaire, meal plan, recipe details, and grocery cart. The full plan can also be ordered directly from the meal plan." },
      { box: [0, 699.0, 1280, 542], kind: "group", bg: "#141414", radius: 24, children: [
        { box: [530, 42.0, 220, 456], kind: "onboarding" },
        { box: [72, 192.54, 330, 242], kind: "group", children: [
          { box: [0, 0.0, 330, 90], kind: "text", text: "Introducing the experience", tag: "h3", font: [32, 45, 500], color: "#ffffff" },
          { box: [0, 106.0, 330, 136], kind: "text", text: "Communicating the product’s value before asking users to complete a detailed questionnaire", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
        ] },
        { box: [868, 192.86, 340, 256], kind: "group", children: [
          { box: [0, 0, 340, 192], kind: "group", children: [
            { box: [0, 0, 340, 24], kind: "text", text: "01/ 05", tag: "p", font: [16, 24, 500], color: "#b8e6c8" },
            { box: [0, 40, 340, 152], kind: "group", children: [
              { box: [0, 0, 340, 80], kind: "text", text: "A small time investment", tag: "h3", font: [32, 40, 500], color: "#ffffff" },
              { box: [0, 88, 340, 64], kind: "text", text: "A 5-minute questionnaire to save hours of meal planning", tag: "p", font: [24, 32, 400], color: "#b0b0b0" }
            ] }
          ] }
        ] }
      ] }
    ] },
    { box: [0, 1353.0, 1280, 6793], kind: "group", children: [
      { box: [0, 0.0, 1280, 2972], kind: "group", children: [
        { box: [0, 0.0, 1280, 170], kind: "group", children: [
          { box: [40, 0.0, 1200, 170], kind: "group", children: [
            { box: [0, 0.0, 560, 130], kind: "text", text: "Designing the core experience", tag: "h3", font: [54, 65, 400], color: "#ffffff", serif: true, desktopText: "Designing the core\nexperience" },
            { box: [608, 0.0, 592, 170], kind: "group", children: [
              { box: [0, 0.0, 592, 170], kind: "text", text: "The main design challenge was to make a highly personalized experience feel simple and manageable, from collecting detailed user preferences to presenting nutritional recommendations and helping users act on them.", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
            ] }
          ] }
        ] },
        { box: [0, 218.0, 1280, 2754], kind: "group", children: [
          { box: [0, 0.0, 1280, 946], kind: "group", children: [
            { box: [0, 0.0, 1280, 255], kind: "group", children: [
              { box: [40, 0.0, 1200, 45], kind: "text", text: "Personalization without unnecessary complexity", tag: "h3", font: [32, 45, 500], color: "#ffffff" },
              { box: [40, 69.0, 1200, 186], kind: "group", children: [
                { box: [0, 0.0, 1200, 102], kind: "text", text: "The questionnaire needed to collect personal information, dietary preferences, lifestyle habits, and a daily food budget. Nutrition specialists defined the questions, while business requirements limited the questionnaire to two main steps.", tag: "p", font: [24, 34, 400], color: "#b0b0b0" },
                { box: [0, 118.0, 1200, 68], kind: "text", text: "My challenge was to make a lengthy form manageable through clear grouping, visual hierarchy, contextual guidance, and predictable interactions.", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
              ] }
            ] },
            { box: [0, 287.0, 1280, 659], kind: "group", bg: "#141414", radius: 24, children: [
              { box: [24, 32.0, 1232, 595], kind: "group", children: [
                { box: [186, 0.0, 260, 595], kind: "group", children: [
                  { box: [20, 0.0, 220, 456], kind: "image", src: "medical-screening.webp", label: "Health contraindications screening" },
                  { box: [0, 468.0, 260, 23], kind: "text", text: "Medical screening", tag: "p", font: [16, 23, 500], color: "#b0b0b0", caption: true, center: true },
                  { box: [0, 503.0, 260, 92], kind: "text", text: "If users select “Yes,” the button stays disabled and they can’t continue. This was a legal requirement.", tag: "p", font: [16, 23, 500], color: "#b0b0b0", caption: true, center: true }
                ] },
                { box: [486, 0.0, 260, 491], kind: "group", children: [
                  { box: [20, 0.0, 220, 456], kind: "image", src: "personal-details.webp", label: "Two-step questionnaire: personal data, allergens, meal format & budget" },
                  { box: [0, 468.0, 260, 23], kind: "text", text: "Personal details", tag: "p", font: [16, 23, 500], color: "#b0b0b0", caption: true, center: true }
                ] },
                { box: [786, 0.0, 260, 491], kind: "group", children: [
                  { box: [20, 0.0, 220, 456], kind: "image", src: "meal-preferences.webp", label: "Step 2" },
                  { box: [0, 468.0, 260, 23], kind: "text", text: "Meal preferences", tag: "p", font: [16, 23, 500], color: "#b0b0b0", caption: true, center: true }
                ] }
              ] }
            ] }
          ] },
          { box: [0, 986.0, 1280, 935], kind: "group", children: [
            { box: [0, 0.0, 1280, 221], kind: "group", children: [
              { box: [40, 0.0, 1200, 45], kind: "text", text: "Designing the meal plan around user and business needs", tag: "h3", font: [32, 45, 500], color: "#ffffff" },
              { box: [40, 69.0, 1200, 152], kind: "group", children: [
                { box: [0, 0.0, 1200, 68], kind: "text", text: "The meal plan was the most complex screen to design, bringing together nutritional targets, daily meals, recipes, and grocery ordering.", tag: "p", font: [24, 34, 400], color: "#b0b0b0" },
                { box: [0, 84.0, 1200, 68], kind: "text", text: "I used visual hierarchy, color coding, and progressive disclosure to organize information, helping users understand their plan before making purchasing decisions.", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
              ] }
            ] },
            { box: [0, 253.0, 1280, 682], kind: "meal", label: "Scrollable meal plan", bg: "#141414", radius: 24 }
          ] },
          { box: [0, 1961.0, 1280, 793], kind: "group", children: [
            { box: [0, 0.0, 1280, 171], kind: "group", children: [
              { box: [40, 0.0, 1200, 45], kind: "text", text: "Making personalization transparent", tag: "h3", font: [32, 45, 500], color: "#ffffff" },
              { box: [40, 69.0, 1200, 102], kind: "text", text: "To make personalized recommendations more transparent, I designed contextual explanations of calorie calculations and physical activity levels. Expandable sections made complex nutritional information accessible without overwhelming the main meal plan", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
            ] },
            { box: [0, 203.0, 1280, 590], kind: "group", bg: "#141414", radius: 24, children: [
              { box: [83, 18.0, 208, 456], kind: "image", src: "formula-initial.webp", label: "Initial bottom sheet" },
              { box: [62, 486.0, 250, 31], kind: "text", text: "Initial bottom sheet", tag: "p", font: [22, 31, 500], color: "#ffffff", caption: true, center: true },
              { box: [62, 520.0, 250, 46], kind: "text", text: "The two formula sections are collapsed", tag: "p", font: [16, 23, 400], color: "#b0b0b0", caption: true, center: true },
              { box: [383, 18.0, 208, 456], kind: "image", src: "formula-expanded.webp", label: "Expanded formula" },
              { box: [362, 486.0, 250, 31], kind: "text", text: "Expanded formula", tag: "p", font: [22, 31, 500], color: "#ffffff", caption: true, center: true },
              { box: [362, 520.0, 250, 46], kind: "text", text: "Opening an accordion expands the sheet", tag: "p", font: [16, 23, 400], color: "#b0b0b0", caption: true, center: true },
              { box: [683, 18.0, 208, 456], kind: "image", src: "formula-details.webp", label: "Calculation details" },
              { box: [662, 486.0, 250, 31], kind: "text", text: "Calculation details", tag: "p", font: [22, 31, 500], color: "#ffffff", caption: true, center: true },
              { box: [662, 520.0, 250, 46], kind: "text", text: "Definitions and a worked calorie example", tag: "p", font: [16, 23, 400], color: "#b0b0b0", caption: true, center: true },
              { box: [983, 24.0, 208, 456], kind: "image", src: "physical-activity.webp", label: "Physical activity" },
              { box: [962, 486.0, 250, 31], kind: "text", text: "Physical activity", tag: "p", font: [22, 31, 500], color: "#ffffff", caption: true, center: true },
              { box: [962, 520.0, 250, 46], kind: "text", text: "Expanded level, examples and multiplier", tag: "p", font: [16, 23, 400], color: "#b0b0b0", caption: true, center: true }
            ] }
          ] }
        ] }
      ] },
      { box: [0, 3084.0, 1280, 3709], kind: "group", children: [
        { box: [0, 0.0, 1280, 3709], kind: "group", children: [
          { box: [0, 0.0, 1280, 228], kind: "group", children: [
            { box: [0, 0.0, 1280, 1], kind: "group", bg: "#262626", divider: true },
            { box: [0, 33.0, 1280, 195], kind: "group", children: [
              { box: [40, 0.0, 1200, 195], kind: "group", children: [
                { box: [0, 0.0, 560, 195], kind: "text", text: "Why we deferred choosing an order period", tag: "h3", font: [54, 65, 400], color: "#ffffff", serif: true, desktopText: "Why we deferred\nchoosing an order\nperiod" },
                { box: [616, 0.0, 584, 102], kind: "text", text: "Meal plans covered three, five, or seven days. I explored four ways to let users choose how many days they wanted to order groceries for", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
              ] }
            ] }
          ] },
          { box: [0, 276.0, 1280, 3433], kind: "group", children: [
            { box: [0, 0.0, 1280, 1211], kind: "group", children: [
              { box: [0, 0.0, 1280, 640], kind: "group", children: [
                { box: [0, 0.0, 1280, 464], kind: "group", children: [
                  { box: [0, 0.0, 1280, 464], kind: "group", bg: "#141414", radius: 24, children: [
                    { box: [24, 20.0, 650, 24], kind: "text", text: "Explored concepts · choosing an order period", tag: "p", font: [16, 24, 500], color: "#b0b0b0" },
                    { box: [24, 60.0, 1232, 384], kind: "group", children: [
                      { box: [0, 0.0, 290, 384], kind: "group", children: [
                        { box: [0, 0.0, 290, 28], kind: "text", text: "Separate purchase buttons", tag: "h4", font: [20, 28, 500], color: "#ffffff" },
                        { box: [0, 40.0, 290, 284], kind: "image", src: "order-separate.webp", label: "Bottom-aligned original component" },
                        { box: [0, 336.0, 290, 48], kind: "text", text: "Both options visible\nCompeting order buttons", tag: "p", font: [16, 24, 400], color: "#fff", caption: true }
                      ] },
                      { box: [314, 0.0, 290, 384], kind: "group", children: [
                        { box: [0, 0.0, 290, 28], kind: "text", text: "Bottom sheet", tag: "h4", font: [20, 28, 500], color: "#ffffff" },
                        { box: [0, 40.0, 290, 284], kind: "image", src: "order-sheet.webp", label: "Bottom-aligned original component" },
                        { box: [0, 336.0, 290, 48], kind: "text", text: "One primary action\nExtra confirmation step", tag: "p", font: [16, 24, 400], color: "#fff", caption: true }
                      ] },
                      { box: [628, 0.0, 290, 384], kind: "group", children: [
                        { box: [0, 0.0, 290, 28], kind: "text", text: "Dropdown", tag: "h4", font: [20, 28, 500], color: "#ffffff" },
                        { box: [0, 40.0, 290, 284], kind: "image", src: "order-dropdown.webp", label: "Bottom-aligned original component" },
                        { box: [0, 336.0, 290, 48], kind: "text", text: "Compact control\nOptions hidden until opened", tag: "p", font: [16, 24, 400], color: "#fff", caption: true }
                      ] },
                      { box: [942, 0.0, 290, 384], kind: "group", children: [
                        { box: [0, 0.0, 290, 28], kind: "text", text: "Segmented control", tag: "h4", font: [20, 28, 500], color: "#ffffff" },
                        { box: [0, 40.0, 290, 284], kind: "image", src: "order-segmented.webp", label: "Bottom-aligned original component" },
                        { box: [0, 336.0, 290, 48], kind: "text", text: "Selection visible\nExtra control on screen", tag: "p", font: [16, 24, 400], color: "#fff", caption: true }
                      ] }
                    ] }
                  ] }
                ] },
                { box: [0, 488.0, 1280, 152], kind: "group", children: [
                  { box: [40, 0.0, 552, 152], kind: "group", children: [
                    { box: [0, 0.0, 552, 34], kind: "text", text: "Trade-off", tag: "h4", font: [24, 34, 500], color: "#b8e6c8" },
                    { box: [0, 50.0, 552, 102], kind: "text", text: "Ordering groceries for multiple days would give users more flexibility but require additional development", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
                  ] },
                  { box: [640, 0.0, 600, 152], kind: "group", children: [
                    { box: [0, 0.0, 600, 34], kind: "text", text: "Decision", tag: "h4", font: [24, 34, 500], color: "#b8e6c8" },
                    { box: [0, 50.0, 600, 102], kind: "text", text: "Due to technical limitations, we kept two ordering options: groceries for an entire day or ingredients for an individual dish", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
                  ] }
                ] }
              ] },
              { box: [0, 672.0, 1280, 539], kind: "group", bg: "#141414", radius: 24, children: [
                { box: [32, 171.0, 400, 197], kind: "group", children: [
                  { box: [0, 0.0, 400, 45], kind: "text", text: "Final ordering experience", tag: "h3", font: [32, 45, 500], color: "#ffffff" },
                  { box: [0, 61.0, 400, 136], kind: "text", text: "Users could order groceries for an entire day or add ingredients for an individual dish directly to their existing shopping cart", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
                ] },
                { box: [464, 32.0, 784, 475], kind: "group", children: [
                  { box: [20, 0.0, 356, 475], kind: "group", children: [
                    { box: [38, 0.0, 280, 440], kind: "image", src: "order-day.webp", label: "Implemented results screen" },
                    { box: [10, 452.0, 336, 23], kind: "text", text: "Order groceries for the day", tag: "p", font: [16, 23, 400], color: "#b0b0b0", caption: true, center: true }
                  ] },
                  { box: [408, 0.0, 356, 475], kind: "group", children: [
                    { box: [38, 0.0, 280, 440], kind: "image", src: "order-dish.webp", label: "Implemented results screen" },
                    { box: [10, 452.0, 336, 23], kind: "text", text: "Order ingredients for a dish", tag: "p", font: [16, 23, 400], color: "#b0b0b0", caption: true, center: true }
                  ] }
                ] }
              ] }
            ] },
            { box: [0, 1259.0, 1280, 726], kind: "group", children: [
              { box: [0, 0.0, 1280, 153], kind: "group", children: [
                { box: [40, 0.0, 1200, 45], kind: "text", text: "Exploring individual recipes", tag: "h3", font: [32, 45, 500], color: "#ffffff" },
                { box: [40, 69.0, 1200, 84], kind: "group", children: [
                  { box: [0, 0.0, 1200, 34], kind: "text", text: "Each recipe includes nutritional information, ingredients, and step-by-step cooking instructions.", tag: "p", font: [24, 34, 400], color: "#b0b0b0" },
                  { box: [0, 50.0, 1200, 34], kind: "text", text: "I separated ingredients and cooking instructions into two tabs to keep the recipe page easy to navigate", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
                ] }
              ] },
              { box: [0, 185.0, 1280, 541], kind: "group", children: [
                { box: [0, 0.0, 1280, 541], kind: "group", bg: "#141414", stroke: "#262626", radius: 24, children: [
                  { box: [24, 25.0, 1232, 491], kind: "group", children: [
                    { box: [238, 0.0, 756, 491], kind: "group", children: [
                      { box: [0, 0.0, 220, 491], kind: "group", children: [
                        { box: [0, 0.0, 220, 456], kind: "image", src: "recipe-overview.webp", label: "7-day meal plan overview & day switcher" },
                        { box: [0, 468.0, 220, 23], kind: "text", text: "Recipe overview", tag: "p", font: [16, 23, 500], color: "#b0b0b0", caption: true, center: true }
                      ] },
                      { box: [268, 0.0, 220, 491], kind: "group", children: [
                        { box: [0, 0.0, 220, 456], kind: "image", src: "recipe-ingredients.webp", label: "Zucchini omelet: ingredients & step-by-step tabs" },
                        { box: [0, 468.0, 220, 23], kind: "text", text: "Ingredients", tag: "p", font: [16, 23, 500], color: "#b0b0b0", caption: true, center: true }
                      ] },
                      { box: [536, 0.0, 220, 491], kind: "group", children: [
                        { box: [0, 0.0, 220, 456], kind: "image", src: "recipe-instructions.webp", label: "Recipe" },
                        { box: [0, 468.0, 220, 23], kind: "text", text: "Cooking instructions", tag: "p", font: [16, 23, 500], color: "#b0b0b0", caption: true, center: true }
                      ] }
                    ] }
                  ] }
                ] }
              ] }
            ] },
            { box: [0, 2033.0, 1280, 1400], kind: "group", children: [
              { box: [0, 0.0, 1280, 187], kind: "group", children: [
                { box: [40, 0.0, 1200, 45], kind: "text", text: "Turning expert knowledge into an interactive experience", tag: "h3", font: [32, 45, 500], color: "#ffffff" },
                { box: [40, 69.0, 1200, 118], kind: "group", children: [
                  { box: [0, 0.0, 1200, 34], kind: "text", text: "Beyond meal planning, the service offered personalized nutrition advice and practical cooking guidance.", tag: "p", font: [24, 34, 400], color: "#b0b0b0" },
                  { box: [0, 50.0, 1200, 68], kind: "text", text: "I organized expert content into interactive guides, using color coding to distinguish calorie ranges and expandable sections to make detailed recommendations easier to explore on mobile.", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
                ] }
              ] },
              { box: [0, 219.0, 1280, 542], kind: "group", bg: "#121212", stroke: "#262626", radius: 24, children: [
                { box: [33, 25.0, 1214, 492], kind: "group", children: [
                  { box: [0, 216.0, 260, 60], kind: "text", text: "One visual structure, \nfour personalized guides", tag: "p", font: [22, 30, 400], color: "#ffffff" },
                  { box: [274, 0.0, 940, 492], kind: "group", children: [
                    { box: [0, 0.0, 220, 492], kind: "group", children: [
                      { box: [0, 0.0, 220, 456], kind: "image", src: "guide-1200.webp", label: "1200–1500 kcal" },
                      { box: [0, 472.0, 220, 20], kind: "text", text: "1200–1500 kcal", tag: "p", font: [12, 20, 400], color: "#f9db86", caption: true, center: true }
                    ] },
                    { box: [240, 0.0, 220, 492], kind: "group", children: [
                      { box: [0, 0.0, 220, 456], kind: "image", src: "guide-1500.webp", label: "1500–1800 kcal" },
                      { box: [0, 472.0, 220, 20], kind: "text", text: "1500–1800 kcal", tag: "p", font: [12, 20, 400], color: "#d9b6f4", caption: true, center: true }
                    ] },
                    { box: [480, 0.0, 220, 492], kind: "group", children: [
                      { box: [0, 0.0, 220, 456], kind: "image", src: "guide-1800.webp", label: "1800–2200 kcal" },
                      { box: [0, 472.0, 220, 20], kind: "text", text: "1800–2200 kcal", tag: "p", font: [12, 20, 400], color: "#a6c8f6", caption: true, center: true }
                    ] },
                    { box: [720, 0.0, 220, 492], kind: "group", children: [
                      { box: [0, 0.0, 220, 456], kind: "image", src: "guide-2200.webp", label: "2200–2500 kcal" },
                      { box: [0, 472.0, 220, 20], kind: "text", text: "2200–2500 kcal", tag: "p", font: [12, 20, 400], color: "#b8e59c", caption: true, center: true }
                    ] }
                  ] }
                ] }
              ] },
              { box: [0, 793.0, 1280, 607], kind: "group", children: [
                { box: [0, 0.0, 624, 607], kind: "group", bg: "#121212", stroke: "#262626", radius: 24, children: [
                  { box: [56.5, 33.0, 511, 541], kind: "group", children: [
                    { box: [0.0, 0.0, 335, 61], kind: "group", children: [
                      { box: [0.0, 0.0, 254, 30], kind: "text", text: "Interactive Healthy Plate", tag: "p", font: [22, 30, 400], color: "#ffffff" },
                      { box: [0.0, 38.0, 335, 23], kind: "text", text: "Detailed nutrition advice for each food group", tag: "p", font: [16, 23, 400], color: "#b0b0b0" }
                    ] },
                    { box: [0.0, 85.0, 511, 456], kind: "image", src: "healthy-plate.webp", label: "Interactive and practical guidance" }
                  ] }
                ] },
                { box: [656, 0.0, 624, 607], kind: "group", bg: "#121212", stroke: "#262626", radius: 24, children: [
                  { box: [56.5, 33.0, 511, 541], kind: "group", children: [
                    { box: [0.0, 0.0, 511, 61], kind: "group", children: [
                      { box: [0.0, 0.0, 505, 30], kind: "text", text: "Meal-specific guidance", tag: "p", font: [22, 30, 400], color: "#ffffff" },
                      { box: [0.0, 38.0, 511, 23], kind: "text", text: "Nutrition recommendations organized by meal type", tag: "p", font: [16, 23, 400], color: "#b0b0b0" }
                    ] },
                    { box: [0.0, 85.0, 511, 456], kind: "image", src: "meal-guide.webp", label: "Interactive and practical guidance" }
                  ] }
                ] }
              ] }
            ] }
          ] }
        ] }
      ] }
    ] }
  ] },
  { id: "usability-testing", kind: "chapter", gap: 112.0, height: 2324.0, nodes: [
    { box: [0, 0.0, 1280, 2324], kind: "group", children: [
      { box: [0, 0.0, 1280, 1], kind: "group", children: [
        { box: [40, 0.0, 1200, 1], kind: "group", bg: "#262626", divider: true }
      ] },
      { box: [0, 49.0, 1280, 230], kind: "group", children: [
        { box: [0, 0.0, 1280, 23], kind: "group", children: [
          { box: [40, 0.0, 1200, 23], kind: "text", text: "04 / Usability testing", tag: "p", font: [16, 23, 500], color: "#b8e6c8" }
        ] },
        { box: [0, 47.0, 1280, 183], kind: "group", children: [
          { box: [40, 0.0, 1200, 183], kind: "group", children: [
            { box: [0, 0.0, 560, 130], kind: "text", text: "What usability testing revealed", tag: "h2", font: [54, 65, 400], color: "#ffffff", serif: true, heading: "usability-testing-heading", desktopText: "What usability testing\nrevealed" },
            { box: [608, 0.0, 584, 170], kind: "text", text: "After expert review and functional testing, we refined the experience. Before launch, the research team ran moderated usability sessions to understand whether users found the service useful and could complete key tasks", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
          ] }
        ] }
      ] },
      { box: [0, 327.0, 1280, 171], kind: "group", children: [
        { box: [40, 0.0, 1200, 171], kind: "group", children: [
          { box: [0, 0.0, 1200, 45], kind: "text", text: "Key Insight", tag: "h3", font: [32, 45, 500], color: "#ffffff" },
          { box: [0, 69.0, 1200, 102], kind: "text", text: "Participants valued the time saved on meal planning and grocery shopping. However, they wanted more flexibility to personalize their meal plans, replace individual dishes without generating a new plan, and adjust meals to their daily routines", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
        ] }
      ] },
      { box: [0, 546.0, 1280, 314], kind: "group", children: [
        { box: [40, 0.0, 1200, 314], kind: "group", children: [
          { box: [0, 0.0, 584, 314], kind: "group", children: [
            { box: [0, 0.0, 584, 1], kind: "group", bg: "#262626", divider: true },
            { box: [0, 17.0, 584, 45], kind: "text", text: "What worked", tag: "h3", font: [32, 45, 500], color: "#ffffff" },
            { box: [0, 78.0, 584, 236], kind: "group", children: [
              { box: [0, 0.0, 584, 68], kind: "text", text: "•  Users quickly understood the purpose of the service", tag: "ul", font: [24, 34, 400], color: "#b0b0b0" },
              { box: [0, 84.0, 584, 68], kind: "text", text: "•  Onboarding and authorization were straightforward", tag: "ul", font: [24, 34, 400], color: "#b0b0b0" },
              { box: [0, 168.0, 584, 68], kind: "text", text: "•  Ready-made meal plans helped users make everyday food decisions", tag: "ul", font: [24, 34, 400], color: "#b0b0b0" }
            ] }
          ] },
          { box: [616, 0.0, 584, 246], kind: "group", children: [
            { box: [0, 0.0, 584, 1], kind: "group", bg: "#262626", divider: true },
            { box: [0, 17.0, 584, 45], kind: "text", text: "What needed improvement", tag: "h3", font: [32, 45, 500], color: "#ffffff" },
            { box: [0, 78.0, 584, 168], kind: "group", children: [
              { box: [0, 0.0, 584, 34], kind: "text", text: "•  Service entry points were difficult to find", tag: "ul", font: [24, 34, 400], color: "#b0b0b0" },
              { box: [0, 50.0, 584, 68], kind: "text", text: "•  Recipes did not always match everyday cooking habits", tag: "ul", font: [24, 34, 400], color: "#b0b0b0" },
              { box: [0, 134.0, 584, 34], kind: "text", text: "•  The service did not support family meal planning", tag: "ul", font: [24, 34, 400], color: "#b0b0b0" }
            ] }
          ] }
        ] }
      ] },
      { box: [0, 908.0, 1280, 799], kind: "group", children: [
        { box: [0, 0.0, 1280, 623], kind: "group", children: [
          { box: [0, 0.0, 1280, 221], kind: "group", children: [
            { box: [40, 0.0, 560, 45], kind: "text", text: "Visibility vs. purchase intent", tag: "h3", font: [32, 45, 500], color: "#ffffff" },
            { box: [40, 69.0, 1200, 152], kind: "group", children: [
              { box: [0, 0.0, 1200, 68], kind: "text", text: "Business stakeholders wanted to make the order button more visible by moving it to the top of the meal plan, hoping to encourage more purchases.", tag: "p", font: [24, 34, 400], color: "#b0b0b0" },
              { box: [0, 84.0, 1200, 68], kind: "text", text: "I questioned whether visibility was the main problem. Users needed to review their meals before deciding whether to order groceries.", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
            ] }
          ] },
          { box: [0, 245.0, 1280, 378], kind: "image", src: "order-comparison.svg", label: "Order button placement in the original design and in the stakeholder proposal." }
        ] },
        { box: [0, 647.0, 1280, 152], kind: "group", children: [
          { box: [40, 0.0, 552, 152], kind: "group", children: [
            { box: [0, 0.0, 552, 34], kind: "text", text: "Research findings", tag: "h4", font: [24, 34, 500], color: "#b8e6c8" },
            { box: [0, 50.0, 552, 102], kind: "text", text: "Users felt confused and sometimes frustrated when asked to place an order before reviewing their meals", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
          ] },
          { box: [648, 0.0, 600, 118], kind: "group", children: [
            { box: [0, 0.0, 600, 34], kind: "text", text: "Design decision", tag: "h4", font: [24, 34, 500], color: "#b8e6c8" },
            { box: [0, 50.0, 600, 68], kind: "text", text: "We agreed to return the button to its original position and added the change to the development backlog", desktopText: "We agreed to return the button to its original position\nand added the change to the development backlog", desktopTracking: "-.012em", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
          ] }
        ] }
      ] },
      { box: [0, 1755.0, 1280, 569], kind: "group", children: [
        { box: [0, 0.0, 1280, 427], kind: "group", children: [
          { box: [0, 0.0, 1280, 171], kind: "group", children: [
            { box: [40, 0.0, 560, 45], kind: "text", text: "What I would explore next", tag: "h3", font: [32, 45, 500], color: "#ffffff" },
            { box: [40, 69.0, 1200, 102], kind: "group", children: [
              { box: [0, 0.0, 1200, 102], kind: "text", text: "The research revealed a usability issue but left the original business question unanswered. I would analyze the purchase funnel to understand where users drop off and what might prevent them from completing a purchase", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
            ] }
          ] },
          { box: [0, 195.0, 1280, 232], kind: "image", src: "purchase-funnel.svg", label: "Proposed funnel from meal plan to grocery cart and completed purchase." }
        ] },
        { box: [0, 451.0, 1280, 118], kind: "group", children: [
          { box: [40, 0.0, 552, 118], kind: "group", children: [
            { box: [0, 0.0, 552, 34], kind: "text", text: "Potential barriers", tag: "h4", font: [24, 34, 500], color: "#b8e6c8" },
            { box: [0, 50.0, 552, 68], kind: "text", text: "Button visibility, meal preferences, grocery prices, and product availability", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
          ] },
          { box: [648, 0.0, 600, 118], kind: "group", children: [
            { box: [0, 0.0, 600, 34], kind: "text", text: "Success metrics", tag: "h4", font: [24, 34, 500], color: "#b8e6c8" },
            { box: [0, 50.0, 600, 68], kind: "text", text: "Conversion from meal plan to cart and from meal plan to purchase, rather than button clicks alone", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
          ] }
        ] }
      ] }
    ] }
  ] },
  { id: "post-launch", kind: "chapter", gap: 112.0, height: 2623.0, nodes: [
    { box: [0, 0.0, 1280, 2623], kind: "group", children: [
      { box: [0, 0.0, 1280, 1], kind: "group", children: [
        { box: [40, 0.0, 1200, 1], kind: "group", bg: "#262626", divider: true }
      ] },
      { box: [0, 25.0, 1280, 2598], kind: "group", children: [
        { box: [0, 0.0, 1280, 23], kind: "group", children: [
          { box: [40, 0.0, 1200, 23], kind: "text", text: "05 / Post-launch development", tag: "p", font: [16, 23, 500], color: "#b8e6c8" }
        ] },
        { box: [0, 47.0, 1280, 561], kind: "group", children: [
          { box: [0, 0.0, 574, 382], kind: "group", children: [
            { box: [40, 0.0, 534, 382], kind: "group", children: [
              { box: [0, 0.0, 560, 130], kind: "text", text: "Beyond the initial launch", tag: "h2", font: [54, 65, 400], color: "#ffffff", serif: true, heading: "post-launch-heading", desktopText: "Beyond the initial\nlaunch" },
              { box: [0, 178.0, 534, 204], kind: "text", text: "After launch, I adapted the questionnaire, meal plans, and product cards to support ready-to-eat meals and Perekrestok’s private-label range for healthier eating (Green Line). The challenge was to introduce both offers without disrupting the existing flow.", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
            ] }
          ] },
          { box: [622, 0.0, 658, 561], kind: "group", children: [
            { box: [0, 0.0, 658, 561], kind: "group", bg: "#131313", stroke: "#434343", radius: 24, children: [
              { box: [41, 33.0, 260, 495], kind: "group", children: [
                { box: [0, 0.0, 260, 23], kind: "text", text: "Ready-to-eat meal", tag: "p", font: [16, 23, 500], color: "#ffffff", caption: true, center: true },
                { box: [20, 39.0, 220, 456], kind: "image", src: "ready-meal.webp", label: "Device" }
              ] },
              { box: [357, 33.0, 260, 495], kind: "group", children: [
                { box: [0, 0.0, 260, 23], kind: "text", text: "Green Line", tag: "p", font: [16, 23, 500], color: "#ffffff", caption: true, center: true },
                { box: [20, 39.0, 220, 456], kind: "image", src: "green-line-screen.webp", label: "Device" }
              ] }
            ] }
          ] }
        ] },
        { box: [0, 632.0, 1280, 1966], kind: "group", children: [
          { box: [0, 0.0, 1280, 1506], kind: "group", children: [
            { box: [0, 0.0, 1280, 1], kind: "group", bg: "#262626", divider: true },
            { box: [0, 41.0, 1280, 428], kind: "group", children: [
              { box: [0, 0.0, 1280, 166], kind: "group", children: [
                { box: [40, 0.0, 1200, 40], kind: "text", text: "Adapting recipe cards for ready-to-eat meals", tag: "p", font: [32, 40, 400], color: "#ffffff" },
                { box: [40, 64.0, 1200, 102], kind: "text", text: "I initially reused the existing recipe card structure, replacing cooking instructions with product composition. However, ready-to-eat meals did not require a separate preparation section. I explored a simpler layout that combined all product information in a single view.", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
              ] },
              { box: [0, 190.0, 1280, 238], kind: "group", bg: "#141414", radius: 24, children: [
                { box: [196, 24.0, 400, 190], kind: "group", children: [
                  { box: [0, 0.0, 400, 46], kind: "text", text: "Original recipe card\nIngredients / Preparation", tag: "p", font: [16, 23, 500], color: "#ffffff", caption: true },
                  { box: [0, 58.0, 336, 132], kind: "image", src: "recipe-original.webp", label: "Original recipe card" }
                ] },
                { box: [684, 24.0, 400, 190], kind: "group", children: [
                  { box: [0, 0.0, 400, 46], kind: "text", text: "Initial ready-to-eat concept\nIngredients / Composition", tag: "p", font: [16, 23, 500], color: "#ffffff", caption: true },
                  { box: [0, 58.0, 336, 132], kind: "image", src: "ready-meal-concept.webp", label: "Initial ready-to-eat concept" }
                ] }
              ] }
            ] },
            { box: [0, 509.0, 1280, 786], kind: "group", children: [
              { box: [0, 0.0, 1280, 171], kind: "group", children: [
                { box: [40, 0.0, 1200, 45], kind: "text", text: "Exploring how to present product composition", tag: "h3", font: [32, 45, 500], color: "#ffffff" },
                { box: [40, 69.0, 1200, 102], kind: "text", text: "We chose a single layout with a structured ingredient list and allergens displayed first. Although this required more work to prepare the content, we prioritized readability and easy access important product information before purchasing.", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
              ] },
              { box: [0, 195.0, 1280, 591], kind: "group", bg: "#141414", radius: 24, children: [
                { box: [112, 24.0, 304, 28], kind: "text", text: "Option 1 — Allergens first", tag: "h4", font: [20, 28, 500], color: "#ffffff" },
                { box: [112, 55.0, 248, 23], kind: "text", text: "Selected", tag: "p", font: [16, 23, 500], color: "#b8e6c8" },
                { box: [112, 87.0, 220, 460], kind: "image", src: "allergens-first.webp", label: "Option 1 — Allergens first" },
                { box: [516, 24.0, 304, 28], kind: "text", text: "Option 2 — Allergens below", tag: "h4", font: [20, 28, 500], color: "#ffffff" },
                { box: [516, 87.0, 220, 460], kind: "image", src: "allergens-below.webp", label: "Option 2 — Allergens below" },
                { box: [920, 24.0, 304, 28], kind: "text", text: "Option 3 — Manufacturer’s text", tag: "h4", font: [20, 28, 500], color: "#ffffff" },
                { box: [920, 87.0, 220, 460], kind: "image", src: "manufacturer-text.webp", label: "Option 3 — Manufacturer’s text" }
              ] }
            ] },
            { box: [0, 1335.0, 1280, 171], kind: "group", children: [
              { box: [40, 0.0, 1200, 45], kind: "text", text: "Design decision", tag: "h3", font: [32, 45, 500], color: "#ffffff" },
              { box: [40, 69.0, 1200, 102], kind: "text", text: "We selected a unified layout with a structured ingredient list and allergens displayed first. Although this approach required additional content processing, we prioritized readability and easy access to important product information before purchasing.", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
            ] }
          ] },
          { box: [0, 1530.0, 1280, 436], kind: "group", children: [
            { box: [0, 0.0, 1280, 1], kind: "group", bg: "#262626", divider: true },
            { box: [0, 33.0, 1280, 76], kind: "group", children: [
              { box: [40, 0.0, 1200, 76], kind: "group", children: [
                { box: [0, 0.0, 560, 76], kind: "text", text: "Introducing Green Line in the questionnaire", tag: "p", font: [32, 38, 400], color: "#ffffff" }
              ] }
            ] },
            { box: [0, 141.0, 1280, 295], kind: "group", children: [
              { box: [24, 0.0, 536, 295], kind: "group", children: [
                { box: [98, 0.0, 340, 260], kind: "image", src: "green-line-checkbox.webp", label: "Archived Figma artwork" },
                { box: [82, 272.0, 372, 23], kind: "text", text: "Checkbox with a descriptive text link", tag: "p", font: [16, 23, 500], color: "#b0b0b0", caption: true, center: true }
              ] },
              { box: [616, 0.0, 664, 229], kind: "group", children: [
                { box: [0, 0.0, 584, 68], kind: "text", text: "Perekrestok wanted users to be able to include Green Line meals in their personalized plan.", tag: "p", font: [24, 34, 400], color: "#b0b0b0" },
                { box: [0, 92.0, 600, 137], kind: "group", children: [
                  { box: [0, 0.0, 600, 23], kind: "text", text: "Design decision", tag: "p", font: [16, 23, 500], color: "#b8e6c8" },
                  { box: [0, 35.0, 600, 102], kind: "text", text: "I chose a checkbox with a text link to explain the product range. This saved space and provided more context than an icon alone.", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
                ] }
              ] }
            ] }
          ] }
        ] }
      ] }
    ] }
  ] },
  { id: "learnings", kind: "chapter", gap: 112.0, height: 954.0, nodes: [
    { box: [0, 0.0, 1280, 954], kind: "group", children: [
      { box: [0, 0.0, 1280, 1], kind: "group", children: [
        { box: [40, 0.0, 1200, 1], kind: "group", bg: "#262626", divider: true }
      ] },
      { box: [0, 49.0, 1280, 112], kind: "group", children: [
        { box: [0, 0.0, 1280, 23], kind: "group", children: [
          { box: [40, 0.0, 1200, 23], kind: "text", text: "06 / Learnings", tag: "p", font: [16, 23, 500], color: "#b8e6c8" }
        ] },
        { box: [0, 47.0, 1280, 65], kind: "group", children: [
          { box: [40, 0.0, 1200, 65], kind: "group", children: [
            { box: [0, 0.0, 1200, 65], kind: "text", text: "What I learned", tag: "h2", font: [54, 65, 400], color: "#ffffff", serif: true, heading: "learnings-heading" }
          ] }
        ] }
      ] },
      { box: [0, 209.0, 1280, 129], kind: "group", children: [
        { box: [40, 0.0, 1200, 129], kind: "group", children: [
          { box: [0, 0.0, 1200, 45], kind: "text", text: "Simplifying complexity without losing value", tag: "h3", font: [32, 45, 500], color: "#ffffff" },
          { box: [0, 61.0, 1200, 68], kind: "text", text: "I learned to distinguish information users need immediately from details they can access on demand, especially when working with complex nutritional content.", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
        ] }
      ] },
      { box: [0, 386.0, 1280, 129], kind: "group", children: [
        { box: [40, 0.0, 1200, 129], kind: "group", children: [
          { box: [0, 0.0, 1200, 45], kind: "text", text: "Prioritizing the core experience", tag: "h3", font: [32, 45, 500], color: "#ffffff" },
          { box: [0, 61.0, 1200, 68], kind: "text", text: "Exploring alternative ordering flows taught me to balance user flexibility with implementation constraints and prioritize the most valuable experience for launch.", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
        ] }
      ] },
      { box: [0, 563.0, 1280, 129], kind: "group", children: [
        { box: [40, 0.0, 1200, 129], kind: "group", children: [
          { box: [0, 0.0, 1200, 45], kind: "text", text: "Product value depends on the entire ecosystem", tag: "h3", font: [32, 45, 500], color: "#ffffff" },
          { box: [0, 61.0, 1200, 68], kind: "text", text: "A personalized meal plan is only as useful as the user’s ability to act on it. Product availability and grocery shopping are essential parts of the overall experience.", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
        ] }
      ] },
      { box: [0, 740.0, 1280, 214], kind: "group", children: [
        { box: [40, 0.0, 1200, 214], kind: "group", children: [
          { box: [0, 0.0, 1200, 1], kind: "group", bg: "#262626", divider: true },
          { box: [0, 17.0, 1200, 45], kind: "text", text: "Next Steps", tag: "h3", font: [32, 45, 500], color: "#ffffff" },
          { box: [0, 78.0, 1200, 136], kind: "text", text: "•  Enable users to customize their meal plans\n•  Connect recommendations with real-time product availability\n•  Track activation, repeat usage, plan-to-cart conversion, and purchase conversion to evaluate user and business value", tag: "ul", font: [24, 34, 400], color: "#b0b0b0" }
        ] }
      ] }
    ] }
  ] },
  { id: "press", kind: "chapter", gap: 112.0, height: 509.0, nodes: [
    { box: [0, 0.0, 1280, 509], kind: "group", children: [
      { box: [0, 0.0, 1280, 1], kind: "group", children: [
        { box: [40, 0.0, 1200, 1], kind: "group", bg: "#262626", divider: true }
      ] },
      { box: [0, 49.0, 1280, 183], kind: "group", children: [
        { box: [0, 0.0, 1280, 23], kind: "group", children: [
          { box: [40, 0.0, 1200, 23], kind: "text", text: "07 / Live project and press", tag: "p", font: [16, 23, 500], color: "#b8e6c8" }
        ] },
        { box: [0, 47.0, 1280, 136], kind: "group", children: [
          { box: [40, 0.0, 1200, 136], kind: "group", children: [
            { box: [0, 0.0, 556, 130], kind: "text", text: "Product launch & media coverage", tag: "h2", font: [54, 65, 400], color: "#ffffff", serif: true, heading: "press-heading", desktopText: "Product launch &\nmedia coverage" },
            { box: [612, 0.0, 584, 136], kind: "text", text: "Nutrition Assistant launched in April 2026 within the Perekrestok app, part of X5 Group, one of Russia’s largest food retailers. The launch was covered by industry and national media.", tag: "p", font: [24, 34, 400], color: "#b0b0b0" }
          ] }
        ] }
      ] },
      { box: [0, 280.0, 1280, 229], kind: "group", children: [
        { box: [40, 0.0, 1200, 229], kind: "group", children: [
          { box: [0, 0.0, 564, 103], kind: "group", children: [
            { box: [0, 0.0, 440, 45], kind: "text", text: "Live project", tag: "h3", font: [32, 45, 500], color: "#ffffff" },
            { box: [0, 69.0, 210, 34], kind: "text", text: "View live project ↗", tag: "a", font: [24, 34, 400], color: "#b8e6c8", link: "live" }
          ] },
          { box: [612, 0.0, 588, 229], kind: "group", children: [
            { box: [0, 0.0, 712, 229], kind: "group", children: [
              { box: [0, 0.0, 712, 45], kind: "text", text: "Press coverage", tag: "h3", font: [32, 45, 500], color: "#ffffff" },
              { box: [0, 69.0, 712, 160], kind: "group", children: [
                { box: [0, 0.0, 712, 51], kind: "group", children: [
                  { box: [0, 0.0, 179, 34], kind: "text", text: "X5 Media Hub ↗", tag: "a", font: [24, 34, 400], color: "#b8e6c8", link: "press-0" },
                  { box: [0, 50.0, 712, 1], kind: "group", bg: "#262626", divider: true, pressRule: true }
                ] },
                { box: [0, 63.0, 712, 51], kind: "group", children: [
                  { box: [0, 0.0, 117, 34], kind: "text", text: "Lenta.ru ↗", tag: "a", font: [24, 34, 400], color: "#b8e6c8", link: "press-1" },
                  { box: [0, 50.0, 712, 1], kind: "group", bg: "#262626", divider: true, pressRule: true }
                ] },
                { box: [0, 126.0, 115, 34], kind: "text", text: "AdIndex ↗", tag: "a", font: [24, 34, 400], color: "#b8e6c8", link: "press-2" }
              ] }
            ] }
          ] }
        ] }
      ] }
    ] }
  ] }
]

export const explanations = [
  [
    "01 / 03",
    "Nutrition summary",
    "Personalized calorie and activity targets come first, with calculation details available on demand."
  ],
  [
    "02 / 03",
    "Daily meal planning",
    "Meals are organized by day and meal type, making the plan easier to navigate."
  ],
  [
    "03 / 03",
    "From planning to shopping",
    "Users can add ingredients for an individual dish or order groceries for the entire plan."
  ]
]
