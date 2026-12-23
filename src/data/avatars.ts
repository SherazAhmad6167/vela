/**
 * Presenter clips shown in the hero carousel and around the page.
 * Real presenters from free Pexels stock footage (Pexels licence: free to use, no attribution required).
 * Source video ids: onboarding 5442623, compliance 5941016, product 7223728, operations 7262655, customers 7706746.
 * Files live in public/avatars/{id}.mp4 (seamless loop, 600x800, muted) with a first-frame poster {id}.webp.
 * Loops: onboarding and compliance 9 s, product 8 s, operations and customers 10 s. Each loop point was picked where
 * the presenter's pose matches, then blended over 1 s. The bottom edge of the onboarding clip (a monitor) is blurred.
 * public/avatars/hero/ holds wider cuts of the same clips (720x960) for the hero.
 */
export interface Presenter {
  id: string;
  topic: string;
  title: string;
  line: string;
  /** Whose clip the hero carousels play for this lesson, when it is not the lesson's own (the id of another presenter). */
  clip?: string;
}

/** The clip a hero carousel plays for a lesson. */
export const clipOf = (p: Presenter) => p.clip ?? p.id;

export const presenters: Presenter[] = [
  { id: 'customers', topic: 'Customer education', title: 'Getting more from your account', line: "Want to get more from your account? I'll show you how." },
  { id: 'onboarding', clip: 'operations', topic: 'Employee onboarding', title: 'Your first week', line: "Welcome aboard! Let's get you up to speed in your first week." },
  { id: 'compliance', topic: 'Policies & compliance', title: 'Data protection basics', line: 'Here is what our data protection policy means for your day-to-day work.' },
  { id: 'product', topic: 'Product knowledge', title: 'What makes us different', line: "Let's walk through what makes our new service different." },
  { id: 'operations', clip: 'onboarding', topic: 'Operational training', title: 'Handling a return', line: 'Step by step: how we handle a customer return, the right way.' },
];
