export const hero = [
  "RuStore / Carrier Billing",
  "FinTech",
  "Payments",
  "B2C",
  "Carrier Billing",
  "Paying with a phone balance",
  "I designed RuStore’s carrier billing checkout so Android users could buy digital products with their mobile balance",
  "Role",
  "Product designer",
  "Year",
  "2023",
  "Company",
  "VK",
  "Platform",
  "Android mobile app",
  "Scope",
  "UX/UI design, research",
  "Status",
  "Launched"
]

export const overview = [
  "01 / Project overview",
  "About the project",
  "Overview",
  "RuStore is an Android app marketplace with over 20 million monthly active users. The project introduced carrier billing, allowing users to pay for apps and subscriptions using their mobile phone balance.",
  "Challenge",
  "Integrate a new payment method into the existing checkout without disrupting the familiar purchase experience.",
  "My role",
  "I was responsible for the design, from competitor research and payment flows to interaction design, prototyping, and engineering handoff. I worked with the product owner, analysts, art director, and engineers.",
  "Outcome",
  "The design was handed over to engineering. I left the project before usability testing and did not have access to post-launch analytics."
]

export const scope = [
  "02 / Project scope",
  "A new way to pay inside an existing checkout",
  "User Problem",
  "Users without a bank card available at checkout needed another way to pay for apps and subscriptions",
  "Business problem",
  "Limited payment options restricted opportunities for paid purchases. RuStore wanted to introduce an alternative to card payments",
  "Business goals",
  "The project aimed to increase paid purchases and improve checkout conversion by introducing an alternative payment method.",
  "The proposed success metrics included the number of paid purchases, checkout conversion, and carrier billing adoption.",
  "Design task",
  "Design carrier billing for app purchases and subscriptions within the existing checkout, including phone number entry, SMS verification, payment confirmation, and error recovery.",
  "Product hypothesis",
  "If we introduce carrier billing within the existing checkout, users without a bank card available will have another way to complete their purchases, potentially increasing checkout conversion"
]

export const benchmark = [
  "03 / Benchmark",
  "From competitor patterns to design decisions",
  "I reviewed four app marketplaces to understand how they integrate alternative payment methods into checkout, confirm payments, and help users recover from errors."
]

export const flow = [
  "04 / Payment flow",
  "A shared payment flow for purchases and subscriptions",
  "I integrated carrier billing into the existing checkout and designed a shared payment flow for app purchases and subscriptions. Both scenarios follow the same steps, from payment selection to confirmation."
]

export const experience = [
  "05 / User experience",
  "Three decisions shaped the checkout",
  "01.  Keep payment selection familiar",
  "Carrier billing sits alongside existing payment methods, keeping the checkout experience familiar.",
  "02. Collect the phone number in context",
  "Users enter their phone number and check their mobile carrier without leaving checkout.",
  "01 / Checkout",
  "Quick payment method switching",
  "02 / Payment method selection",
  "Carrier billing alongside cards, SBP, and SberPay.",
  "03 / Phone number entry",
  "Formatted phone number input with a numeric keypad",
  "04 / Mobile carrier selection",
  "Carrier detection and payment terms",
  "03.  Make each payment state clear",
  "Users verify their phone number, see when their payment is being processed, and receive a confirmation once it is complete.",
  "05 / SMS verification",
  "Six-digit code with a resend option",
  "06 / Payment processing",
  "Clear feedback while the payment is being processed",
  "07 / Successful payment",
  "Confirmation of a successful payment"
]

export const comparison = [
  "06 / Scope comparison",
  "Two approaches \nto phone number management",
  "I designed two ways to introduce carrier billing: adding a phone number through profile settings and entering it directly during checkout. Only the checkout-based approach was included in the initial release.",
  "Not Released",
  "Profile-based setup",
  "Adding and managing a phone number as a payment method in the user's profile",
  "Open payment methods from profile",
  "Add a phone number as a payment method",
  "Released",
  "Checkout-based payment",
  "Entering a phone number and verifying it by SMS directly during checkout",
  "Phone number entry",
  "Successful payment",
  "Later iteration",
  "I also designed an option to save the phone number during checkout for future purchases. This feature was released after I left the project"
]

export const recovery = [
  "07 / Error recovery",
  "Helping users recover without restarting",
  "I designed error states that help users understand what went wrong and how to continue without restarting the payment process.",
  "Invalid phone number",
  "Inline validation helps users correct their phone number",
  "Incorrect SMS code",
  "Shows how many attempts are left",
  "Expired verification code",
  "Allows users to request a new SMS code"
]

export const outcome = [
  "08 / Outcome & learnings",
  "What shipped and how I’d measure it",
  "RuStore launched carrier billing as an alternative payment method for app purchases and subscriptions. I completed the design and handed it over to engineering.",
  "I did not have access to post-launch analytics, \nso I could not evaluate the impact on conversion.",
  "What I would do differently",
  "Validate technical constraints earlier",
  "Discuss integration limitations with engineers before designing additional payment management scenarios.",
  "Plan analytics before launch",
  "Agree on how to track checkout completion, carrier billing adoption, and drop-off at each payment step."
]
