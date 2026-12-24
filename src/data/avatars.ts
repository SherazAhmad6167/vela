/**
 * Presenter clips shown in the hero carousel and around the page.
 * Real presenters from free Pexels stock footage (Pexels licence: free to use, no attribution required),
 * picked for smiling, energetic delivery straight to camera.
 * Source video ids: customers 6586287, onboarding 4115291, compliance 4962734, product 4492721, operations 4872862.
 * public/avatars/{id}.mp4 is a seamless loop (600x800, muted) with a first-frame poster {id}.webp; each loop point was
 * picked where the presenter's pose matches, then blended over 1 s. The compliance and product loops play 3.5 s forwards
 * then backwards instead (a blend doubled the compliance presenter; the product source goes on to blow a kiss).
 * public/avatars/hero/ holds square straight cuts of the same clips (960x960) that the hero plays once each. The
 * onboarding presenter is filmed very close, so his hero cut sits on a blurred, widened copy of itself.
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
  { id: 'onboarding', topic: 'Employee onboarding', title: 'Your first week', line: "Welcome aboard! Let's get you up to speed in your first week." },
  { id: 'compliance', topic: 'Policies & compliance', title: 'Data protection basics', line: 'Here is what our data protection policy means for your day-to-day work.' },
  { id: 'product', topic: 'Product knowledge', title: 'What makes us different', line: "Let's walk through what makes our new service different." },
  { id: 'operations', topic: 'Operational training', title: 'Handling a return', line: 'Step by step: how we handle a customer return, the right way.' },
];
