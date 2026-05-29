export const decisions = [
  {
    task: 'Customer support',
    layout: 'Chatbot Widget',
    pattern: 'Open input + Suggestions',
    trust: 'Disclosure, Caveat',
  },
  {
    task: 'Inline writing',
    layout: 'Inline Overlays',
    pattern: 'Refine, Expand, Shorten',
    trust: 'Ghost text clarity',
  },
  {
    task: 'Deep research',
    layout: 'Center Stage',
    pattern: 'Branches, Draft Mode',
    trust: 'Citations, Reasoning',
  },
  {
    task: 'Co-creation',
    layout: 'Side Panel',
    pattern: 'Action Plan, Verification',
    trust: 'Human-verified labels',
  },
  {
    task: 'Data analysis',
    layout: 'Smart Grid',
    pattern: 'Auto-fill, Parameters',
    trust: 'Confidence signals',
  },
  {
    task: 'Brainstorming',
    layout: 'Infinite Canvas',
    pattern: 'Randomize, Variations',
    trust: 'Footprints',
  },
  {
    task: 'Code / autocomplete',
    layout: 'Ambient AI',
    pattern: 'Ghost text, Nudges',
    trust: 'Clear dismiss UX',
  },
  {
    task: 'Agentic workflows',
    layout: 'Dashboard + Side Panel',
    pattern: 'Action Plan, Stream of Thought',
    trust: 'Approval gates',
  },
];

export const trustPillars = [
  {
    t: 'Transparency',
    items: [
      'Show reasoning, not just output',
      'Cite sources for claims',
      'Surface confidence levels',
      'Disclose AI-generated content',
    ],
  },
  {
    t: 'User Control',
    items: [
      'Allow edits to any AI output',
      'Support pause, stop, undo',
      'Let users set preferences',
      'Provide clear opt-out',
    ],
  },
  {
    t: 'Reliability',
    items: [
      'Consistent behavior across sessions',
      'Graceful degradation when uncertain',
      'Predictable error messaging',
      'No sudden behavior changes',
    ],
  },
  {
    t: 'Ethical Design',
    items: [
      'Minimal required data collection',
      'No dark patterns for AI adoption',
      'Fairness across user types',
      'Human fallback for high stakes',
    ],
  },
];
