export default function ProductVisual({ category, size = 'card' }) {
  const cls = size === 'detail' ? 'visual-svg visual-svg--detail' : 'visual-svg';

  if (category === 'laptops') {
    return (
      <svg className={cls} viewBox="0 0 240 160" fill="none" aria-hidden="true">
        <rect x="42" y="24" width="156" height="96" rx="10" fill="#1E293B" />
        <rect x="50" y="32" width="140" height="80" rx="6" fill="#0F172A" />
        <rect x="60" y="42" width="54" height="8" rx="4" fill="#0D9488" />
        <rect x="60" y="58" width="90" height="6" rx="3" fill="#334155" />
        <rect x="60" y="70" width="70" height="6" rx="3" fill="#334155" />
        <circle cx="164" cy="74" r="18" fill="#0D9488" fillOpacity="0.18" />
        <path
          d="M156 74L162 80L173 68"
          stroke="#14B8A6"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M24 124H216L206 136H34L24 124Z" fill="#CBD5E1" />
        <rect x="102" y="124" width="36" height="4" rx="2" fill="#94A3B8" />
      </svg>
    );
  }

  if (category === 'accessories') {
    return (
      <svg className={cls} viewBox="0 0 240 160" fill="none" aria-hidden="true">
        <rect x="26" y="44" width="132" height="72" rx="10" fill="#1E293B" />
        {[0, 1, 2, 3, 4, 5].map((col) => (
          <rect
            key={`r1-${col}`}
            x={36 + col * 19}
            y="55"
            width="14"
            height="12"
            rx="3"
            fill={col === 5 ? '#0D9488' : '#334155'}
          />
        ))}
        {[0, 1, 2, 3, 4, 5].map((col) => (
          <rect
            key={`r2-${col}`}
            x={36 + col * 19}
            y="72"
            width="14"
            height="12"
            rx="3"
            fill="#334155"
          />
        ))}
        <rect x="52" y="90" width="66" height="12" rx="3" fill="#0D9488" />
        <rect x="174" y="48" width="40" height="64" rx="20" fill="#1E293B" />
        <rect x="191" y="58" width="6" height="14" rx="3" fill="#14B8A6" />
        <line x1="174" y1="78" x2="214" y2="78" stroke="#334155" strokeWidth="2" />
      </svg>
    );
  }

  if (category === 'monitors') {
    return (
      <svg className={cls} viewBox="0 0 240 160" fill="none" aria-hidden="true">
        <rect x="30" y="20" width="180" height="102" rx="10" fill="#1E293B" />
        <rect x="38" y="28" width="164" height="86" rx="5" fill="#0F172A" />
        <rect x="50" y="40" width="64" height="62" rx="6" fill="#1E293B" />
        <rect x="122" y="40" width="68" height="28" rx="6" fill="#0D9488" fillOpacity="0.25" />
        <rect x="122" y="74" width="68" height="28" rx="6" fill="#1E293B" />
        <rect x="58" y="50" width="38" height="6" rx="3" fill="#14B8A6" />
        <rect x="58" y="62" width="46" height="5" rx="2.5" fill="#475569" />
        <rect x="58" y="72" width="32" height="5" rx="2.5" fill="#475569" />
        <rect x="108" y="122" width="24" height="14" fill="#94A3B8" />
        <rect x="82" y="134" width="76" height="8" rx="4" fill="#64748B" />
      </svg>
    );
  }

  // PC Components
  return (
    <svg className={cls} viewBox="0 0 240 160" fill="none" aria-hidden="true">
      <rect x="44" y="28" width="152" height="104" rx="12" fill="#1E293B" />
      <rect x="56" y="40" width="128" height="80" rx="8" fill="#0F172A" />
      <rect x="74" y="56" width="44" height="48" rx="6" fill="#0D9488" fillOpacity="0.2" stroke="#14B8A6" strokeWidth="2" />
      <rect x="86" y="68" width="20" height="24" rx="3" fill="#14B8A6" />
      <circle cx="152" cy="80" r="22" fill="#1E293B" stroke="#334155" strokeWidth="3" />
      <circle cx="152" cy="80" r="7" fill="#0D9488" />
      <rect x="64" y="132" width="14" height="8" rx="2" fill="#0D9488" />
      <rect x="84" y="132" width="14" height="8" rx="2" fill="#0D9488" />
      <rect x="104" y="132" width="14" height="8" rx="2" fill="#0D9488" />
    </svg>
  );
}
