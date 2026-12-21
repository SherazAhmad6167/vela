/**
 * Presenter clips shown in the hero carousel and around the page.
 * Real presenters from free Pexels stock footage (Pexels licence: free to use, no attribution required).
 * Source video ids: onboarding 7643607, compliance 6100901, product 7644020, operations 7643854, customers 8048443.
 * Files live in public/avatars/{id}.mp4 (10 s seamless loop, 600x800, muted) with a first-frame poster {id}.webp.
 * public/avatars/hero/ holds wider cuts of the same clips (720x960) for the hero.
 */
export interface Presenter {
  id: string;
  topic: string;
  title: string;
  line: string;
}

export const presenters: Presenter[] = [
  { id: 'onboarding', topic: 'Employee onboarding', title: 'Your first week', line: "Welcome aboard! Let's get you up to speed in your first week." },
  { id: 'compliance', topic: 'Policies & compliance', title: 'Data protection basics', line: 'Here is what our data protection policy means for your day-to-day work.' },
  { id: 'product', topic: 'Product knowledge', title: 'What makes us different', line: "Let's walk through what makes our new service different." },
  { id: 'operations', topic: 'Operational training', title: 'Handling a return', line: 'Step by step: how we handle a customer return, the right way.' },
  { id: 'customers', topic: 'Customer education', title: 'Getting more from your account', line: "Want to get more from your account? I'll show you how." },
];
