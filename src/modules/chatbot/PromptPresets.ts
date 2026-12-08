import { PromptPreset } from '../../types';

export const PROMPT_PRESETS: PromptPreset[] = [
  {
    id: 'p-1',
    title: 'Accessibility Review',
    description: 'Analyze content for WCAG AAA accessibility compliance',
    icon: 'ShieldCheck',
    persona: 'accessibility-guide',
    prompt: 'Please review the following text or UI description for WCAG 2.2 accessibility compliance, color contrast, and cognitive readability.',
  },
  {
    id: 'p-2',
    title: 'Text Summarizer',
    description: 'Summarize complex text into 3 clear takeaways',
    icon: 'FileText',
    persona: 'summarizer',
    prompt: 'Summarize the following document into 3 clear bullet points in plain language, explaining any technical jargon.',
  },
  {
    id: 'p-3',
    title: 'ASL Learning Tutor',
    description: 'Learn sign grammar, facial expressions & signs',
    icon: 'Hand',
    persona: 'sign-tutor',
    prompt: 'Explain the grammatical structure of American Sign Language (Topic-Comment order) compared to English, and how facial expressions serve as grammar.',
  },
  {
    id: 'p-4',
    title: 'Writing Assistant',
    description: 'Rewrite text for clarity, tone and readability',
    icon: 'Sparkles',
    persona: 'vera-core',
    prompt: 'Please polish this message to be clear, professional, compassionate, and easy to read on screen readers.',
  },
  {
    id: 'p-5',
    title: 'Vision Assist Advice',
    description: 'Techniques for navigating digital low-vision aids',
    icon: 'Eye',
    persona: 'visual-expert',
    prompt: 'What are the most effective digital aids and contrast adjustments for individuals experiencing tunnel vision or macular degeneration?',
  },
];
