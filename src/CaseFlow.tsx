type Step = { title: string; caption?: string; items?: string[] }

const flows: Record<string, { title?: string; steps: Step[] }> = {
  'benchmark': {
    steps: [
      { title: 'App marketplaces', items: ['App Store', 'Google Play', 'Samsung Galaxy Store', 'Huawei AppGallery'] },
      { title: 'Payment patterns', items: ['Familiar checkout', 'Clear confirmation', 'Error recovery'] },
    ],
  },
  'payment-flow': {
    title: 'Shared carrier billing flow',
    steps: [
      { title: 'App purchase / Subscription purchase' },
      { title: 'Select payment' },
      { title: 'Enter phone number' },
      { title: 'SMS verification' },
      { title: 'Process payment' },
      { title: 'Purchase completed / Subscription activated' },
    ],
  },
  'exchange-flow': {
    title: 'Crypto → Fiat',
    steps: [
      { title: 'Exchange setup', items: ['Choose currencies', 'Choose payment method', 'Enter payment details', 'Enter email'] },
      { title: 'Wallet connected?', items: ['Yes · Confirm in wallet', 'No · Send funds manually'] },
      { title: 'Process exchange' },
      { title: 'Exchange completed' },
    ],
  },
  'core-journey': {
    title: 'Core user journey',
    steps: [
      { title: 'Onboarding', caption: 'Discover the service' },
      { title: 'Questionnaire', caption: 'Share personal details and preferences' },
      { title: 'Meal plan', caption: 'Get a personalized meal plan' },
      { title: 'Recipe details', caption: 'Explore ingredients and cooking instructions' },
      { title: 'Grocery cart', caption: 'Add groceries to the cart · Order the full plan' },
    ],
  },
  'purchase-funnel': {
    title: 'Proposed funnel analysis',
    steps: [
      { title: 'Meal plan viewed' },
      { title: 'Order button clicked' },
      { title: 'Grocery cart opened' },
      { title: 'Purchase completed' },
    ],
  },
}

const orderVariants = [
  {
    title: 'Original design',
    items: ['Nutrition summary', 'Daily meal plan', 'Order groceries'],
    caption: 'Review meals before ordering',
  },
  {
    title: 'Stakeholder request',
    items: ['Nutrition summary', 'Order groceries', 'Daily meal plan'],
    caption: 'Make the order button more visible',
  },
]

export function CaseFlow({ name }: { name: string }) {
  if (name === 'order-comparison') {
    return <div className="case-flow case-flow-comparison">
      {orderVariants.map(({ title, items, caption }) => <section key={title}>
        <h4>{title}</h4>
        <ol>{items.map(item => <li className={item === 'Order groceries' ? 'case-flow-action' : undefined} key={item}>{item}</li>)}</ol>
        <p>{caption}</p>
      </section>)}
    </div>
  }
  const flow = flows[name]
  if (!flow) return null
  return <div className="case-flow">
    {flow.title && <h4>{flow.title}</h4>}
    <ol className="case-flow-steps">
      {flow.steps.map(({ title, caption, items }) => <li key={title}>
        <strong>{title}</strong>
        {caption && <p>{caption}</p>}
        {items && <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>}
      </li>)}
    </ol>
  </div>
}
