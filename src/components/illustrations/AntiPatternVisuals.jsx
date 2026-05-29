import Mini from './Mini';

const EmptyVis = () => (
  <Mini w={140} h={100}>
    <rect x="10" y="10" width="120" height="80" rx="5" fill="#fff" stroke="#e5e4e0" />
    <rect x="20" y="40" width="100" height="16" rx="8" fill="#f6f5f2" stroke="#e5e4e0" />
    <text x="30" y="51" fontSize="6.5" fill="#ccc" fontFamily="sans-serif">Ask AI anything...</text>
    <text x="60" y="75" fontSize="12" fill="#ddd">😐</text>
    <text x="45" y="88" fontSize="5.5" fill="#ccc" fontStyle="italic">...blank stare</text>
  </Mini>
);

const ChatOnlyVis = () => (
  <Mini w={140} h={100}>
    <rect x="10" y="10" width="120" height="80" rx="5" fill="#fff" stroke="#e5e4e0" />
    <rect x="16" y="16" width="60" height="8" rx="3" fill="#f6f5f2" />
    <rect x="50" y="28" width="70" height="8" rx="3" fill="#f6f5f2" />
    <rect x="16" y="40" width="80" height="8" rx="3" fill="#f6f5f2" />
    <rect x="40" y="52" width="70" height="8" rx="3" fill="#f6f5f2" />
    <rect x="16" y="64" width="60" height="8" rx="3" fill="#f6f5f2" />
    <text x="38" y="83" fontSize="5.5" fill="#ccc" fontStyle="italic">...5 turns for 1 config</text>
  </Mini>
);

const OverconfVis = () => (
  <Mini w={140} h={100}>
    <rect x="10" y="10" width="120" height="50" rx="5" fill="#fff" stroke="#e5e4e0" />
    <text x="20" y="26" fontSize="6.5" fill="#888" fontFamily="sans-serif">{`"The answer is definitely`}</text>
    <text x="20" y="36" fontSize="6.5" fill="#888" fontFamily="sans-serif">{` $42,500 per quarter."`}</text>
    <text x="20" y="48" fontSize="6" fill="#ccc" fontFamily="sans-serif">No source. No caveat. No hedge.</text>
    <text x="50" y="78" fontSize="14" fill="#fca5a5">⚠</text>
    <text x="36" y="92" fontSize="5.5" fill="#9b2c2c" fontFamily="monospace">ACTUALLY WRONG</text>
  </Mini>
);

const AutoApplyVis = () => (
  <Mini w={140} h={100}>
    <rect x="10" y="10" width="120" height="50" rx="5" fill="#fff" stroke="#e5e4e0" />
    <rect x="16" y="16" width="80" height="3" rx="1" fill="#ddd" />
    <rect x="16" y="22" width="100" height="3" rx="1" fill="#fca5a5" opacity="0.4" />
    <text x="118" y="24" fontSize="5" fill="#9b2c2c">✗</text>
    <rect x="16" y="28" width="60" height="3" rx="1" fill="#ddd" />
    <rect x="16" y="34" width="90" height="3" rx="1" fill="#b7e4c7" opacity="0.4" />
    <text x="108" y="36" fontSize="5" fill="#2d6a4f">+</text>
    <rect x="16" y="40" width="70" height="3" rx="1" fill="#ddd" />
    <rect x="16" y="46" width="50" height="3" rx="1" fill="#fca5a5" opacity="0.4" />
    <text x="68" y="48" fontSize="5" fill="#9b2c2c">✗</text>
    <text x="24" y="76" fontSize="5.5" fill="#9b2c2c" fontFamily="monospace">CHANGED WITHOUT ASKING</text>
    <text x="30" y="88" fontSize="5.5" fill="#ccc" fontStyle="italic">user had no review step</text>
  </Mini>
);

const BlackboxVis = () => (
  <Mini w={140} h={100}>
    <rect x="10" y="10" width="120" height="40" rx="5" fill="#fff" stroke="#e5e4e0" />
    <text x="20" y="30" fontSize="7" fill="#888" fontFamily="sans-serif">Working on it...</text>
    <circle cx="100" cy="30" r="8" fill="none" stroke="#ddd" strokeWidth="2" />
    <path d="M 100 22 A 8 8 0 0 1 108 30" fill="none" stroke="#888" strokeWidth="2" />
    <text x="36" y="62" fontSize="18" fill="#e5e4e0">⏳</text>
    <text x="62" y="62" fontSize="7" fill="#ccc">30 seconds</text>
    <text x="62" y="72" fontSize="7" fill="#ccc">No updates</text>
    <text x="62" y="82" fontSize="7" fill="#ccc">No steps shown</text>
    <text x="62" y="92" fontSize="7" fill="#ccc">No way to stop</text>
  </Mini>
);

const DisruptVis = () => (
  <Mini w={140} h={100}>
    <rect x="10" y="10" width="120" height="80" rx="5" fill="#fff" stroke="#e5e4e0" />
    <rect x="16" y="16" width="100" height="3" rx="1" fill="#ddd" />
    <rect x="16" y="22" width="80" height="3" rx="1" fill="#ddd" />
    <rect x="16" y="28" width="108" height="3" rx="1" fill="#ddd" />
    <rect x="65" y="34" width="1" height="8" fill="#888" />
    <text x="68" y="40" fontSize="5.5" fill="#ccc" fontFamily="sans-serif">typing...</text>
    <rect x="20" y="46" width="100" height="30" rx="5" fill="#fff" stroke="#fca5a5" strokeWidth="1" />
    <text x="26" y="58" fontSize="6" fill="#888" fontFamily="sans-serif">{"💡 Did you mean to say—"}</text>
    <text x="26" y="68" fontSize="6" fill="#888" fontFamily="sans-serif">{"  \"quarterly revenue\"?"}</text>
    <text x="26" y="84" fontSize="5.5" fill="#9b2c2c" fontStyle="italic" fontFamily="sans-serif">interrupted mid-thought</text>
  </Mini>
);

export const antiPatternVisuals = {
  empty: <EmptyVis />,
  chatonly: <ChatOnlyVis />,
  overconf: <OverconfVis />,
  autoapply: <AutoApplyVis />,
  blackbox: <BlackboxVis />,
  disrupt: <DisruptVis />,
};
