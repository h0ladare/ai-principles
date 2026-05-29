export const antiPatterns = [
  {
    k: 'empty',
    bad: 'Empty prompt box',
    badDesc: "'Ask AI anything...' with nothing else. Users freeze.",
    fix: 'Wayfinder pattern',
    fixDesc:
      '3–5 contextual suggestions based on current content. Example gallery. Randomize button.',
  },
  {
    k: 'chatonly',
    bad: 'Chat-only for structured tasks',
    badDesc:
      'Forcing conversation when the user needs to configure or compare structured data.',
    fix: 'Task-oriented controls',
    fixDesc:
      'Knobs, sliders, toggles, dropdowns. Let users express intent through direct manipulation.',
  },
  {
    k: 'overconf',
    bad: 'Overconfident AI',
    badDesc:
      "Every output presented equally. No hedging, no caveats, no sources. Users can't tell strong from guess.",
    fix: 'Confidence calibration',
    fixDesc:
      'Add confidence indicators, inline citations, proactive caveats. Make uncertainty visible.',
  },
  {
    k: 'autoapply',
    bad: 'Auto-apply without review',
    badDesc:
      'AI changes user content directly. Feels invasive, breaks trust, kills agency.',
    fix: 'Propose → review → apply',
    fixDesc:
      'Show a diff or preview. User explicitly accepts, edits, or rejects before anything changes.',
  },
  {
    k: 'blackbox',
    bad: 'Black-box agentic action',
    badDesc:
      '10 autonomous steps, a spinner, then a result. No visibility into what or why.',
    fix: 'Stream of thought + action plan',
    fixDesc:
      'Surface each step live. Approval gates before irreversible actions. Show tool usage.',
  },
  {
    k: 'disrupt',
    bad: 'Disruptive ambient suggestions',
    badDesc:
      'Low-confidence AI pops in while user is focused. Interrupts flow, requires dismissal.',
    fix: 'Passive-until-sure',
    fixDesc:
      'Surface ambient suggestions only at high confidence. Ghost text that ignores itself if not accepted.',
  },
];
