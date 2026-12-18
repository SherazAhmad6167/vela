/**
 * Version 2 ("training channel") data.
 * Each use case is a channel with its own colour, carried everywhere it appears.
 * The source documents and key points are EXAMPLE content that shows how a lesson
 * traces back to a company's own document; they are labelled "Example" on the page.
 */
export interface Channel {
  slug: string;
  title: string;
  text: string;
  colour: string;
  /** text colour that passes contrast on `colour` */
  on: string;
  presenter?: string;
}

export const channels: Channel[] = [
  { slug: 'employee-onboarding', title: 'Employee onboarding', text: 'Help new employees get up to speed faster, with the same great start in every location.', colour: '#ff7a1a', on: '#0d0f1f', presenter: 'onboarding' },
  { slug: 'policies-and-compliance', title: 'Policies and compliance', text: 'Make important policies and procedures easier to understand, learn and evidence.', colour: '#4326e0', on: '#ffffff', presenter: 'compliance' },
  { slug: 'operational-training', title: 'Operational training', text: 'Give employees consistent guidance on processes and ways of working.', colour: '#097a6c', on: '#ffffff', presenter: 'operations' },
  { slug: 'product-knowledge', title: 'Product knowledge', text: 'Help sales, support and customer-facing teams understand products and services.', colour: '#d1236f', on: '#ffffff', presenter: 'product' },
  { slug: 'customer-education', title: 'Customer education', text: 'Deliver structured learning to customers and partners, in your brand.', colour: '#1769e0', on: '#ffffff', presenter: 'customers' },
  { slug: 'continuous-development', title: 'Continuous development', text: 'Make it easier to refresh knowledge and develop skills over time.', colour: '#ffc83d', on: '#0d0f1f' },
];

export const channelFor = (presenterId: string) => channels.find((c) => c.presenter === presenterId)!;

/** Example source document behind each on-air lesson (keyed by presenter id). */
export const sources: Record<string, { doc: string; where: string; points: string[] }> = {
  onboarding: { doc: 'Employee handbook.docx', where: 'Section 2 · Your first week', points: ['Collect your ID and laptop', 'Meet your buddy', 'Finish the welcome module'] },
  compliance: { doc: 'Data protection policy.pdf', where: 'Section 4 · Personal data', points: ['Only collect what you need', 'Lock your screen when away', 'Report a breach straight away'] },
  product: { doc: 'Product guide.pptx', where: 'Slide 6 · What makes us different', points: ['Who the service is for', 'What customers notice first', 'How to explain it in a sentence'] },
  operations: { doc: 'Returns procedure.docx', where: 'Step 3 · Checking the item', points: ['Find the order number', 'Inspect the item together', 'Refund, exchange or repair'] },
  customers: { doc: 'Help centre article', where: 'Getting more from your account', points: ['Turn on notifications', 'Invite your team', 'Find your reports'] },
};
