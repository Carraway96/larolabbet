import { ArrowDown, ArrowUp } from "lucide-react";

const routes = [
  ["saving", "Sparande & räntor", "M74 193 Q98 57 222 49", 106, 74, -44, "red"],
  ["loans", "Lån & räntor", "M232 104 Q159 118 128 196", 207, 176, -43, "blue"],
  ["companySaving", "Räntor & sparande", "M586 193 Q562 57 438 49", 554, 74, 44, "red"],
  ["companyLoans", "Räntor & lån", "M428 104 Q501 118 532 196", 453, 176, 43, "blue"],
  ["sales", "Arbete & konsumtion", "M187 264 H473", 330, 244, 0, "red"],
  ["wages", "Varor, tjänster och löner", "M473 301 H187", 330, 335, 0, "blue"],
  ["tax", "Skatt", "M133 360 Q148 434 227 458", 211, 403, 43, "blue"],
  ["benefits", "Samhällsservice|& bidrag", "M223 518 Q93 490 76 370", 95, 490, 44, "red"],
  ["companyTax", "Skatt", "M527 360 Q512 434 433 458", 449, 403, -43, "blue"],
  ["services", "Samhällsservice|& bidrag", "M437 518 Q567 490 584 370", 565, 490, -44, "red"],
];

const colors = { red: "#e95e45", blue: "#357fea" };

function Building({ x, y, label, children }) {
  return <g transform={`translate(${x} ${y})`}>
    <ellipse rx="74" ry="15" cy="24" fill="#163947" opacity=".35" />
    <rect x="-73" y="12" width="146" height="17" rx="8" fill="#43877c" />
    <rect x="-73" y="6" width="146" height="16" rx="8" fill="#9ad7ad" />
    {children}
    <rect x="-79" y="31" width="158" height="31" rx="15" fill="#fff6e3" />
    <text y="52" fill="#19374a" fontSize="17" fontWeight="bold">{label}</text>
  </g>;
}

function Tree({ x, y }) {
  return <g transform={`translate(${x} ${y})`}>
    <path d="M0 0v-30" stroke="#996135" strokeWidth="5" />
    <ellipse cy="-28" rx="12" ry="19" fill="#52b399" />
    <ellipse cx="-4" cy="-32" rx="7" ry="14" fill="#93dda6" />
  </g>;
}

export default function FlowTown({ step }) {
  const { flow: selected, direction } = step ?? {};
  const ChangeIcon = direction > 0 ? ArrowUp : ArrowDown;
  const width = direction > 0 ? 17 : 6;
  return <div className="eco-map" data-direction={direction}>
    <svg className="eco-town" viewBox="0 0 660 560" textAnchor="middle" aria-label="Kretsloppet mellan hushåll, företag, banker och offentlig sektor" role="img">
    <defs>
      <marker id="flow-change" markerWidth="44" markerHeight="44" refX="22" refY="22" markerUnits="userSpaceOnUse">
        <circle cx="22" cy="22" r="20" fill="var(--change-color)" stroke="white" strokeWidth="3" />
        <ChangeIcon x="8" y="8" size={28} color="white" strokeWidth={3} />
      </marker>
      {Object.entries(colors).map(([name, color]) =>
        <marker key={name} id={`flow-${name}`} markerWidth="30" markerHeight="26" refX="25" refY="13" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M0 0L30 13L0 26L6 13Z" fill={color} />
        </marker>)}
    </defs>
    {routes.map(([id, label, path, x, y, angle, color]) => {
      const current = selected === id;
      return <g key={id} opacity={!selected || current ? 1 : 0.39}>
        <path d={path} fill="none" stroke={colors[color]} strokeWidth={current ? width : 9} markerEnd={`url(#flow-${color})`} />
        {current && <path d={path} fill="none" stroke="white" strokeWidth={direction > 0 ? 6 : 3} markerStart="url(#flow-change)" strokeDasharray="1 38" strokeLinecap="round" className="eco-stream" style={{ animationDuration: direction > 0 ? ".65s" : "2.6s" }} />}
        <text transform={`translate(${x} ${y}) rotate(${angle})`} fill="#18344a" fontSize="19" fontWeight={current ? 800 : 600}>
          {label.split("|").map((line, i) => <tspan key={line} x="0" dy={i * 21}>{line}</tspan>)}
        </text>
      </g>;
    })}
    <Building x={89} y={279} label="Hushåll">
      <Tree x={-55} y={15} /><Tree x={55} y={16} />
      <path d="M-39 14V-29L0-57L39-29V14Z" fill="#ffda91" />
      <path d="M-47-24L0-63L47-24" fill="none" stroke="#ef8059" strokeWidth="11" strokeLinejoin="round" />
      <path d="M-28-18h15v17h-15zM13-18h15v17H13zM-7 14v-25H7v25" fill="#355571" />
    </Building>
    <Building x={571} y={279} label="Företag">
      <path d="M21-8V-61H38V-8" fill="#ff965f" />
      <path d="M-54 15V-38L-20-19V-38L13-19V-38L53-19V15Z" fill="#85bde3" />
      <path d="M-42-9h19v12h-19zM-13-9H6v12H-13zM17-9h25v24H17z" fill="#27516c" />
    </Building>
    <Building x={330} y={79} label="Banker">
      <path d="M-57-32L0-65L57-32Z" fill="#f3bf5d" />
      <path d="M-50-26H50M-55 13H55M-41-26V13M-14-26V13M14-26V13M41-26V13" stroke="#fff1cd" strokeWidth="10" />
      <circle cy="-45" r="7" fill="#fff4d8" />
    </Building>
    <Building x={330} y={483} label="Offentlig sektor">
      <Tree x={-58} y={14} /><Tree x={58} y={14} />
      <path d="M0-45V-82" stroke="white" strokeWidth="3" /><path d="M1-82H26L20-73L26-65H1Z" fill="#ff916a" />
      <path d="M-45 14V-30H-19V-49H19V-30H45V14" fill="#ffab88" />
      <path d="M-36-17h11v14h-11zM25-17h11v14H25zM-9 14V-7H9V14" fill="#30536d" />
      <circle cy="-30" r="10" fill="#fff2cf" /><path d="M0-37V-30H6" fill="none" stroke="#30536d" strokeWidth="2" />
    </Building>
    </svg>
    {step && <strong className="eco-change"><ChangeIcon size={32} strokeWidth={3} aria-hidden="true" />{step.effect}</strong>}
  </div>;
}
