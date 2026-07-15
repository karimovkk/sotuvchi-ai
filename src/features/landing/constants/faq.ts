export interface FaqItem {
  id: string;
  questionKey: string;
  answerKey: string;
}

export const faqItems: FaqItem[] = [
  { id: 'faq-1', questionKey: 'q1', answerKey: 'a1' },
  { id: 'faq-2', questionKey: 'q2', answerKey: 'a2' },
  { id: 'faq-3', questionKey: 'q3', answerKey: 'a3' },
  { id: 'faq-4', questionKey: 'q4', answerKey: 'a4' }
];
