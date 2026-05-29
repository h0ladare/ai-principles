import WireframeShell from './WireframeShell';

const ChatbotWireframe = () => (
  <WireframeShell>
    <rect x="12" y="24" width="100" height="4" rx="2" fill="#e5e4e0" />
    <rect x="12" y="32" width="140" height="4" rx="2" fill="#e5e4e0" />
    <rect x="12" y="40" width="120" height="4" rx="2" fill="#e5e4e0" />
    <rect x="12" y="48" width="90" height="4" rx="2" fill="#e5e4e0" />
    <rect x="138" y="78" width="54" height="36" rx="8" fill="#fff" stroke="#d8d6d2" />
    <rect x="144" y="84" width="28" height="3" rx="1.5" fill="#d8d6d2" />
    <rect x="144" y="90" width="38" height="3" rx="1.5" fill="#eee" />
    <rect x="144" y="96" width="24" height="3" rx="1.5" fill="#eee" />
    <rect x="144" y="103" width="38" height="7" rx="3.5" fill="#f0efeb" />
    <circle cx="165" cy="74" r="8" fill="var(--accent,#6c5ce7)" />
    <text x="161.5" y="78" fontSize="9" fill="white">
      ✦
    </text>
  </WireframeShell>
);

const InlineWireframe = () => (
  <WireframeShell>
    <rect x="12" y="24" width="140" height="4" rx="2" fill="#e5e4e0" />
    <rect x="12" y="32" width="100" height="4" rx="2" fill="#e5e4e0" />
    <rect x="12" y="40" width="80" height="6" rx="2" fill="#e8e6ff" />
    <rect x="8" y="50" width="140" height="22" rx="6" fill="#fff" stroke="#d8d6d2" />
    <rect x="14" y="55" width="28" height="10" rx="5" fill="var(--accent,#6c5ce7)" />
    <text x="18" y="63" fontSize="5.5" fill="white" fontFamily="sans-serif">
      Refine
    </text>
    <rect x="46" y="55" width="28" height="10" rx="5" fill="#f0efeb" />
    <rect x="78" y="55" width="30" height="10" rx="5" fill="#f0efeb" />
    <rect x="112" y="55" width="30" height="10" rx="5" fill="#f0efeb" />
    <rect x="12" y="78" width="120" height="4" rx="2" fill="#e5e4e0" />
    <rect x="12" y="86" width="90" height="4" rx="2" fill="#e5e4e0" />
  </WireframeShell>
);

const CanvasWireframe = () => (
  <WireframeShell>
    <rect x="6" y="18" width="188" height="98" rx="4" fill="#fcfcfa" />
    <rect x="14" y="24" width="60" height="38" rx="5" fill="#fff" stroke="#e5e4e0" />
    <rect x="18" y="29" width="40" height="4" rx="1.5" fill="#ddd" />
    <rect x="18" y="37" width="48" height="3" rx="1.5" fill="#eee" />
    <rect
      x="88"
      y="20"
      width="56"
      height="34"
      rx="5"
      fill="#fff"
      stroke="var(--accent,#6c5ce7)"
      strokeWidth="1.5"
    />
    <rect x="93" y="26" width="30" height="4" rx="1.5" fill="var(--accent,#6c5ce7)" opacity="0.4" />
    <rect x="93" y="34" width="42" height="3" rx="1.5" fill="#eee" />
    <line x1="74" y1="43" x2="88" y2="37" stroke="#d8d6d2" strokeDasharray="3 2" />
    <rect x="130" y="66" width="58" height="18" rx="9" fill="var(--accent,#6c5ce7)" />
    <text x="139" y="78" fontSize="7" fill="white" fontFamily="sans-serif">
      ✦ Generate
    </text>
    <rect x="14" y="72" width="68" height="34" rx="5" fill="#fff" stroke="#e5e4e0" />
    <rect x="18" y="78" width="50" height="3" rx="1.5" fill="#eee" />
  </WireframeShell>
);

const CenterWireframe = () => (
  <WireframeShell>
    <rect x="6" y="18" width="188" height="98" rx="4" fill="#fcfcfa" />
    <rect x="16" y="24" width="90" height="14" rx="5" fill="#f0efeb" />
    <rect x="20" y="28" width="60" height="3" rx="1.5" fill="#ccc" />
    <rect x="50" y="44" width="136" height="24" rx="5" fill="#f8f7ff" stroke="#e5e4e0" />
    <rect x="55" y="49" width="70" height="3" rx="1.5" fill="var(--accent,#6c5ce7)" opacity="0.3" />
    <rect x="55" y="56" width="110" height="3" rx="1.5" fill="#ddd" />
    <rect x="55" y="63" width="80" height="3" rx="1.5" fill="#ddd" />
    <rect x="16" y="74" width="80" height="12" rx="5" fill="#f0efeb" />
    <rect x="12" y="98" width="168" height="12" rx="6" fill="#fff" stroke="#e5e4e0" />
    <circle cx="172" cy="104" r="4" fill="var(--accent,#6c5ce7)" />
  </WireframeShell>
);

const SideWireframe = () => (
  <WireframeShell>
    <rect x="6" y="18" width="124" height="98" rx="4" fill="#fcfcfa" />
    <rect x="12" y="25" width="80" height="4" rx="2" fill="#e5e4e0" />
    <rect x="12" y="34" width="108" height="4" rx="2" fill="#e5e4e0" />
    <rect x="12" y="43" width="95" height="4" rx="2" fill="#e5e4e0" />
    <rect x="12" y="66" width="108" height="44" rx="4" fill="#f0efeb" />
    <line x1="132" y1="18" x2="132" y2="116" stroke="#e5e4e0" />
    <rect x="134" y="18" width="60" height="98" rx="4" fill="#faf9ff" />
    <rect x="139" y="23" width="30" height="4" rx="1.5" fill="var(--accent,#6c5ce7)" opacity="0.5" />
    <rect x="139" y="32" width="50" height="20" rx="4" fill="#fff" stroke="#e5e4e0" />
    <rect x="143" y="36" width="36" height="3" rx="1.5" fill="#ddd" />
    <rect x="139" y="56" width="50" height="18" rx="4" fill="#fff" stroke="#e5e4e0" />
    <rect x="143" y="60" width="30" height="3" rx="1.5" fill="#ddd" />
    <rect x="139" y="100" width="50" height="10" rx="5" fill="#fff" stroke="#e5e4e0" />
    <circle cx="183" cy="105" r="3.5" fill="var(--accent,#6c5ce7)" />
  </WireframeShell>
);

const GridWireframe = () => (
  <WireframeShell>
    {[0, 1, 2, 3, 4].map((r) =>
      [0, 1, 2, 3].map((c) => (
        <rect
          key={`${r}-${c}`}
          x={6 + c * 47}
          y={18 + r * 19}
          width="46"
          height="18"
          rx="1"
          fill={r === 0 ? '#f0efeb' : '#fff'}
          stroke="#e5e4e0"
          strokeWidth="0.5"
        />
      ))
    )}
    <rect
      x={6 + 47}
      y={18 + 2 * 19}
      width="46"
      height="18"
      rx="1"
      fill="#f8f7ff"
      stroke="var(--accent,#6c5ce7)"
      strokeWidth="1.5"
    />
    <circle cx={6 + 47 + 40} cy={18 + 2 * 19 + 4} r="4" fill="var(--accent,#6c5ce7)" />
    <text x={6 + 47 + 37.5} y={18 + 2 * 19 + 7} fontSize="5" fill="white">
      ✦
    </text>
    {[0, 1, 2, 3].map((c) => (
      <rect
        key={c}
        x={10 + c * 47}
        y={22}
        width={[20, 25, 18, 22][c]}
        height="3"
        rx="1"
        fill="#aaa"
      />
    ))}
    {[1, 2, 3, 4].map((r) =>
      [0, 1, 2, 3].map((c) => (
        <rect
          key={`c${r}${c}`}
          x={10 + c * 47}
          y={26 + r * 19}
          width={[20, 24, 16, 20][c]}
          height="3"
          rx="1"
          fill={r === 2 && c === 1 ? 'var(--accent,#6c5ce7)' : '#ccc'}
          opacity={r === 2 && c === 1 ? 0.5 : 1}
        />
      ))
    )}
  </WireframeShell>
);

const AmbientWireframe = () => (
  <WireframeShell>
    <rect x="6" y="18" width="188" height="98" rx="4" fill="#fcfcfa" />
    <rect x="14" y="26" width="80" height="4" rx="2" fill="#e5e4e0" />
    <rect x="14" y="35" width="140" height="4" rx="2" fill="#e5e4e0" />
    <rect x="14" y="44" width="110" height="4" rx="2" fill="#e5e4e0" />
    <rect x="14" y="54" width="60" height="4" rx="2" fill="#e5e4e0" />
    <rect x="78" y="54" width="80" height="4" rx="2" fill="var(--accent,#6c5ce7)" opacity="0.12" />
    <rect
      x="14"
      y="70"
      width="120"
      height="18"
      rx="9"
      fill="#faf9f7"
      stroke="#e5e4e0"
      strokeDasharray="4 2"
    />
    <circle cx="28" cy="79" r="5" fill="var(--accent,#6c5ce7)" opacity="0.2" />
    <text x="25" y="82" fontSize="5" fill="var(--accent,#6c5ce7)">
      ✦
    </text>
    <rect x="38" y="77" width="55" height="3" rx="1.5" fill="#ccc" />
    <text x="14" y="104" fontSize="7" fill="#ccc" fontFamily="sans-serif" fontStyle="italic">
      AI runs quietly in background
    </text>
  </WireframeShell>
);

export const wireframes = {
  chatbot: <ChatbotWireframe />,
  inline: <InlineWireframe />,
  canvas: <CanvasWireframe />,
  center: <CenterWireframe />,
  side: <SideWireframe />,
  grid: <GridWireframe />,
  ambient: <AmbientWireframe />,
};
