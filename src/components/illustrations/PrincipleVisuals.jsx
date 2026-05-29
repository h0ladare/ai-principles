import Mini from './Mini';

const Transparency = () => (
  <Mini w={160} h={110}>
    <rect x="10" y="8" width="140" height="22" rx="4" fill="#fff" stroke="#e5e4e0" />
    <rect x="16" y="14" width="80" height="3" rx="1" fill="#ccc" />
    <rect x="16" y="20" width="60" height="3" rx="1" fill="#ddd" />
    <line x1="80" y1="30" x2="80" y2="38" stroke="#bbb" strokeWidth="1" />
    <polygon points="76,38 80,44 84,38" fill="#bbb" />
    <rect x="20" y="46" width="120" height="14" rx="3" fill="#f6f5f2" stroke="#e5e4e0" />
    <text x="26" y="55" fontSize="7" fill="#888" fontFamily="monospace">Step 1: Searched 3 sources</text>
    <rect x="20" y="62" width="120" height="14" rx="3" fill="#f6f5f2" stroke="#e5e4e0" />
    <text x="26" y="71" fontSize="7" fill="#888" fontFamily="monospace">Step 2: Cross-referenced</text>
    <rect x="20" y="78" width="120" height="14" rx="3" fill="#f6f5f2" stroke="#e5e4e0" />
    <text x="26" y="87" fontSize="7" fill="#888" fontFamily="monospace">Step 3: Confidence: 84%</text>
    <rect x="110" y="82" width="24" height="7" rx="3" fill="var(--accent,#6c5ce7)" opacity="0.15" />
    <text x="114" y="88" fontSize="6" fill="var(--accent,#6c5ce7)" fontFamily="monospace" fontWeight="600">84%</text>
  </Mini>
);

const HumanControl = () => (
  <Mini w={160} h={110}>
    <rect x="10" y="10" width="140" height="50" rx="5" fill="#fff" stroke="#e5e4e0" />
    <text x="20" y="24" fontSize="7" fill="#888" fontFamily="sans-serif">AI suggests a change:</text>
    <rect x="20" y="30" width="100" height="3" rx="1" fill="#ddd" />
    <rect x="20" y="36" width="80" height="3" rx="1" fill="#ddd" />
    <rect x="20" y="42" width="110" height="3" rx="1" fill="var(--accent,#6c5ce7)" opacity="0.2" />
    <text x="20" y="52" fontSize="6" fill="var(--accent,#6c5ce7)" fontFamily="monospace">+ Added paragraph</text>
    <rect x="20" y="72" width="50" height="18" rx="5" fill="var(--accent,#6c5ce7)" />
    <text x="30" y="84" fontSize="7" fill="white" fontFamily="sans-serif">✓ Accept</text>
    <rect x="76" y="72" width="50" height="18" rx="5" fill="#fff" stroke="#e5e4e0" />
    <text x="86" y="84" fontSize="7" fill="#888" fontFamily="sans-serif">✗ Reject</text>
  </Mini>
);

const Uncertainty = () => (
  <Mini w={160} h={110}>
    <text x="10" y="14" fontSize="7" fill="#888" fontFamily="sans-serif" fontStyle="italic">{`"I'm not fully confident. Here are options:"`}</text>
    <rect x="10" y="22" width="140" height="24" rx="4" fill="#fff" stroke="var(--accent,#6c5ce7)" strokeWidth="1" />
    <rect x="16" y="27" width="70" height="3" rx="1" fill="#ccc" />
    <rect x="16" y="33" width="50" height="3" rx="1" fill="#ddd" />
    <rect x="120" y="27" width="24" height="10" rx="3" fill="var(--accent,#6c5ce7)" opacity="0.12" />
    <text x="124" y="34" fontSize="6" fill="var(--accent,#6c5ce7)" fontFamily="monospace">92%</text>
    <rect x="10" y="50" width="140" height="24" rx="4" fill="#fff" stroke="#e5e4e0" />
    <rect x="16" y="55" width="80" height="3" rx="1" fill="#ccc" />
    <rect x="16" y="61" width="60" height="3" rx="1" fill="#ddd" />
    <rect x="120" y="55" width="24" height="10" rx="3" fill="#f6f5f2" />
    <text x="124" y="62" fontSize="6" fill="#aaa" fontFamily="monospace">67%</text>
    <rect x="10" y="78" width="140" height="24" rx="4" fill="#fff" stroke="#e5e4e0" />
    <rect x="16" y="83" width="90" height="3" rx="1" fill="#ccc" />
    <rect x="16" y="89" width="55" height="3" rx="1" fill="#ddd" />
    <rect x="120" y="83" width="24" height="10" rx="3" fill="#f6f5f2" />
    <text x="124" y="90" fontSize="6" fill="#aaa" fontFamily="monospace">41%</text>
  </Mini>
);

const CognitiveLoad = () => (
  <Mini w={160} h={110}>
    <text x="10" y="12" fontSize="7" fill="#888" fontFamily="sans-serif">Smart defaults pre-filled:</text>
    <rect x="10" y="20" width="140" height="16" rx="3" fill="#fff" stroke="#e5e4e0" />
    <text x="16" y="30" fontSize="6.5" fill="#aaa" fontFamily="sans-serif">Tone</text>
    <rect x="50" y="23" width="42" height="10" rx="5" fill="var(--accent,#6c5ce7)" opacity="0.12" />
    <text x="57" y="31" fontSize="6" fill="var(--accent,#6c5ce7)" fontFamily="sans-serif">Professional</text>
    <rect x="10" y="40" width="140" height="16" rx="3" fill="#fff" stroke="#e5e4e0" />
    <text x="16" y="50" fontSize="6.5" fill="#aaa" fontFamily="sans-serif">Length</text>
    <rect x="50" y="43" width="36" height="10" rx="5" fill="#f6f5f2" />
    <text x="56" y="51" fontSize="6" fill="#888" fontFamily="sans-serif">Medium</text>
    <rect x="10" y="60" width="140" height="16" rx="3" fill="#fff" stroke="#e5e4e0" />
    <text x="16" y="70" fontSize="6.5" fill="#aaa" fontFamily="sans-serif">Format</text>
    <rect x="50" y="63" width="42" height="10" rx="5" fill="#f6f5f2" />
    <text x="58" y="71" fontSize="6" fill="#888" fontFamily="sans-serif">Paragraph</text>
    <rect x="10" y="86" width="140" height="18" rx="5" fill="var(--accent,#6c5ce7)" />
    <text x="52" y="98" fontSize="7.5" fill="white" fontFamily="sans-serif">{"Generate →"}</text>
  </Mini>
);

const Placement = () => (
  <Mini w={160} h={110}>
    <rect x="5" y="6" width="68" height="48" rx="4" fill="#fff" stroke="#e5e4e0" />
    <rect x="5" y="6" width="68" height="10" rx="4" fill="#fdf2f2" />
    <rect x="5" y="12" width="68" height="4" fill="#fdf2f2" />
    <text x="16" y="13" fontSize="5" fill="#9b2c2c" fontFamily="monospace">✗ FULL SCREEN</text>
    <text x="12" y="26" fontSize="5" fill="#bbb" fontFamily="sans-serif">{`"What's your`}</text>
    <text x="12" y="32" fontSize="5" fill="#bbb" fontFamily="sans-serif">{` return policy?"`}</text>
    <rect x="10" y="38" width="58" height="12" rx="2" fill="#f6f5f2" />
    <text x="12" y="46" fontSize="4.5" fill="#bbb">overkill for a FAQ</text>
    <rect x="85" y="6" width="68" height="48" rx="4" fill="#fff" stroke="#e5e4e0" />
    <rect x="85" y="6" width="68" height="10" rx="4" fill="#f3f9f5" />
    <rect x="85" y="12" width="68" height="4" fill="#f3f9f5" />
    <text x="95" y="13" fontSize="5" fill="#2d6a4f" fontFamily="monospace">✓ WIDGET</text>
    <rect x="90" y="20" width="40" height="3" rx="1" fill="#ddd" />
    <rect x="90" y="26" width="55" height="3" rx="1" fill="#ddd" />
    <rect x="119" y="34" width="28" height="16" rx="4" fill="#fff" stroke="var(--accent,#6c5ce7)" strokeWidth="0.8" />
    <rect x="122" y="38" width="18" height="2" rx="1" fill="#ddd" />
    <rect x="122" y="42" width="14" height="2" rx="1" fill="#ddd" />
    <text x="28" y="70" fontSize="6" fill="#888" fontFamily="sans-serif">Match placement to task weight</text>
    <line x1="38" y1="54" x2="38" y2="62" stroke="#ccc" strokeWidth="0.8" />
    <line x1="120" y1="54" x2="120" y2="62" stroke="#ccc" strokeWidth="0.8" />
  </Mini>
);

const NeverFakeHuman = () => (
  <Mini w={160} h={110}>
    <rect x="10" y="8" width="140" height="36" rx="4" fill="#fdf2f2" stroke="#feb2b2" strokeWidth="0.8" />
    <circle cx="24" cy="20" r="7" fill="#e5e4e0" />
    <text x="22" y="23" fontSize="7" fill="#aaa">👤</text>
    <text x="36" y="18" fontSize="6" fill="#9b2c2c" fontFamily="monospace">✗</text>
    <text x="36" y="26" fontSize="6.5" fill="#888" fontFamily="sans-serif">{`"I personally think you should...`}</text>
    <text x="36" y="34" fontSize="6.5" fill="#888" fontFamily="sans-serif">{` based on my experience..."`}</text>
    <rect x="10" y="54" width="140" height="36" rx="4" fill="#f3f9f5" stroke="#b7e4c7" strokeWidth="0.8" />
    <circle cx="24" cy="66" r="7" fill="var(--accent,#6c5ce7)" opacity="0.15" />
    <text x="21" y="69" fontSize="7" fill="var(--accent,#6c5ce7)">✦</text>
    <text x="36" y="64" fontSize="6" fill="#2d6a4f" fontFamily="monospace">✓</text>
    <text x="36" y="72" fontSize="6.5" fill="#888" fontFamily="sans-serif">{`"Based on your data, here's a`}</text>
    <text x="36" y="80" fontSize="6.5" fill="#888" fontFamily="sans-serif">{` generated recommendation."`}</text>
    <rect x="36" y="84" width="50" height="4" rx="2" fill="var(--accent,#6c5ce7)" opacity="0.1" />
    <text x="38" y="87.5" fontSize="4" fill="var(--accent,#6c5ce7)" fontFamily="monospace">AI-GENERATED</text>
  </Mini>
);

const BlankCanvas = () => (
  <Mini w={160} h={110}>
    <rect x="5" y="6" width="68" height="50" rx="4" fill="#fff" stroke="#e5e4e0" />
    <rect x="5" y="6" width="68" height="10" rx="4" fill="#fdf2f2" />
    <rect x="5" y="12" width="68" height="4" fill="#fdf2f2" />
    <text x="22" y="13" fontSize="4.5" fill="#9b2c2c" fontFamily="monospace">✗ EMPTY</text>
    <rect x="12" y="30" width="54" height="12" rx="6" fill="#f6f5f2" stroke="#e5e4e0" />
    <text x="16" y="38" fontSize="5" fill="#ccc" fontFamily="sans-serif">Ask anything...</text>
    <text x="15" y="50" fontSize="5" fill="#ccc" fontStyle="italic">...now what?</text>
    <rect x="85" y="6" width="68" height="96" rx="4" fill="#fff" stroke="#e5e4e0" />
    <rect x="85" y="6" width="68" height="10" rx="4" fill="#f3f9f5" />
    <rect x="85" y="12" width="68" height="4" fill="#f3f9f5" />
    <text x="95" y="13" fontSize="4.5" fill="#2d6a4f" fontFamily="monospace">✓ WAYFINDERS</text>
    <rect x="90" y="22" width="58" height="14" rx="4" fill="#f6f5f2" stroke="#e5e4e0" />
    <text x="94" y="31" fontSize="5" fill="#888">📊 Summarize Q3 data</text>
    <rect x="90" y="40" width="58" height="14" rx="4" fill="#f6f5f2" stroke="#e5e4e0" />
    <text x="94" y="49" fontSize="5" fill="#888">✏️ Draft a follow-up</text>
    <rect x="90" y="58" width="58" height="14" rx="4" fill="#f6f5f2" stroke="#e5e4e0" />
    <text x="94" y="67" fontSize="5" fill="#888">🔍 Research competitor</text>
    <rect x="90" y="76" width="58" height="14" rx="4" fill="var(--accent-bg,#f5f3ff)" stroke="var(--accent,#6c5ce7)" strokeWidth="0.8" />
    <text x="94" y="85" fontSize="5" fill="var(--accent,#6c5ce7)">✦ Surprise me</text>
  </Mini>
);

const TrustCalibration = () => (
  <Mini w={160} h={110}>
    <text x="10" y="12" fontSize="6.5" fill="#888" fontFamily="sans-serif">Confidence calibration:</text>
    <rect x="10" y="20" width="140" height="24" rx="4" fill="#fff" stroke="#e5e4e0" />
    <rect x="16" y="25" width="80" height="3" rx="1" fill="#ccc" />
    <rect x="16" y="31" width="60" height="3" rx="1" fill="#ddd" />
    <rect x="110" y="25" width="34" height="14" rx="3" fill="#f3f9f5" />
    <rect x="114" y="30" width="26" height="4" rx="2" fill="#b7e4c7" />
    <text x="114" y="39" fontSize="5" fill="#2d6a4f" fontFamily="monospace">HIGH</text>
    <rect x="10" y="48" width="140" height="24" rx="4" fill="#fff" stroke="#e5e4e0" />
    <rect x="16" y="53" width="90" height="3" rx="1" fill="#ccc" />
    <rect x="16" y="59" width="65" height="3" rx="1" fill="#ddd" />
    <rect x="110" y="53" width="34" height="14" rx="3" fill="#fffbeb" />
    <rect x="114" y="58" width="16" height="4" rx="2" fill="#fcd34d" />
    <text x="114" y="67" fontSize="5" fill="#92400e" fontFamily="monospace">MED</text>
    <rect x="10" y="76" width="140" height="24" rx="4" fill="#fff" stroke="#e5e4e0" />
    <rect x="16" y="81" width="70" height="3" rx="1" fill="#ccc" />
    <rect x="16" y="87" width="50" height="3" rx="1" fill="#ddd" />
    <rect x="110" y="81" width="34" height="14" rx="3" fill="#fdf2f2" />
    <rect x="114" y="86" width="8" height="4" rx="2" fill="#fca5a5" />
    <text x="114" y="95" fontSize="5" fill="#9b2c2c" fontFamily="monospace">LOW</text>
  </Mini>
);

const Refinement = () => (
  <Mini w={160} h={110}>
    <rect x="10" y="8" width="140" height="40" rx="4" fill="#fff" stroke="#e5e4e0" />
    <rect x="16" y="14" width="100" height="3" rx="1" fill="#ddd" />
    <rect x="16" y="20" width="80" height="5" rx="1" fill="var(--accent,#6c5ce7)" opacity="0.12" />
    <rect x="16" y="28" width="120" height="3" rx="1" fill="#ddd" />
    <rect x="16" y="34" width="90" height="3" rx="1" fill="#ddd" />
    <rect x="14" y="50" width="132" height="16" rx="4" fill="#fff" stroke="#e5e4e0" />
    <rect x="18" y="53" width="26" height="10" rx="3" fill="var(--accent,#6c5ce7)" />
    <text x="21" y="61" fontSize="5" fill="white" fontFamily="sans-serif">Refine</text>
    <rect x="48" y="53" width="30" height="10" rx="3" fill="#f6f5f2" />
    <text x="51" y="61" fontSize="5" fill="#888" fontFamily="sans-serif">Expand</text>
    <rect x="82" y="53" width="30" height="10" rx="3" fill="#f6f5f2" />
    <text x="84" y="61" fontSize="5" fill="#888" fontFamily="sans-serif">Shorten</text>
    <rect x="116" y="53" width="26" height="10" rx="3" fill="#f6f5f2" />
    <text x="119" y="61" fontSize="5" fill="#888" fontFamily="sans-serif">Tone</text>
    <text x="32" y="80" fontSize="6" fill="#888" fontFamily="sans-serif">{"Select → one-click → done"}</text>
    <text x="32" y="90" fontSize="6" fill="var(--accent,#6c5ce7)" fontFamily="sans-serif" fontWeight="600">Cheaper than re-prompting</text>
  </Mini>
);

const ShowTheWork = () => (
  <Mini w={160} h={110}>
    <text x="10" y="12" fontSize="7" fill="#888" fontFamily="sans-serif">Agentic progress:</text>
    <rect x="10" y="20" width="140" height="16" rx="3" fill="#f3f9f5" stroke="#b7e4c7" strokeWidth="0.8" />
    <circle cx="20" cy="28" r="4" fill="#2d6a4f" />
    <text x="17.5" y="30.5" fontSize="5" fill="white">✓</text>
    <text x="28" y="30" fontSize="6" fill="#2d6a4f" fontFamily="sans-serif">Searched 4 sources</text>
    <rect x="10" y="40" width="140" height="16" rx="3" fill="#f3f9f5" stroke="#b7e4c7" strokeWidth="0.8" />
    <circle cx="20" cy="48" r="4" fill="#2d6a4f" />
    <text x="17.5" y="50.5" fontSize="5" fill="white">✓</text>
    <text x="28" y="50" fontSize="6" fill="#2d6a4f" fontFamily="sans-serif">Extracted key findings</text>
    <rect x="10" y="60" width="140" height="16" rx="3" fill="var(--accent-bg,#f5f3ff)" stroke="var(--accent,#6c5ce7)" strokeWidth="0.8" />
    <circle cx="20" cy="68" r="4" fill="var(--accent,#6c5ce7)" />
    <text x="18" y="70" fontSize="5" fill="white">⟳</text>
    <text x="28" y="70" fontSize="6" fill="var(--accent,#6c5ce7)" fontFamily="sans-serif">Writing summary...</text>
    <rect x="10" y="80" width="140" height="16" rx="3" fill="#f6f5f2" stroke="#e5e4e0" />
    <circle cx="20" cy="88" r="4" fill="#e5e4e0" />
    <text x="28" y="90" fontSize="6" fill="#bbb" fontFamily="sans-serif">Awaiting your approval</text>
    <text x="108" y="90" fontSize="5" fill="var(--accent,#6c5ce7)" fontFamily="monospace">GATE</text>
  </Mini>
);

export const principleVisuals = {
  '01': <Transparency />,
  '02': <HumanControl />,
  '03': <Uncertainty />,
  '04': <CognitiveLoad />,
  '05': <Placement />,
  '06': <NeverFakeHuman />,
  '07': <BlankCanvas />,
  '08': <TrustCalibration />,
  '09': <Refinement />,
  '10': <ShowTheWork />,
};
