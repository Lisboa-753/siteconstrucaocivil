export default function AmbientBackground() {
  return <div className="ambient" aria-hidden="true">
    <div className="ambient-glow ambient-glow-blue" />
    <div className="ambient-glow ambient-glow-amber" />
    <div className="ambient-grid" />
    <svg className="ambient-plan ambient-plan-primary" viewBox="0 0 1600 1100" preserveAspectRatio="xMidYMid slice">
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M70 815V390l265-155 280 155v425M70 390h545M335 235v580M126 815V458l209-122 219 122v357M825 890V318l250-145 300 145v572M825 318h550M1075 173v717M900 890V365l175-101 200 101v525" />
        <path d="M36 865h612M785 940h635M90 880v40m500-55v55m265 20v42m510-42v42M72 325h545m208-44h550M685 385V90h72v295M725 90h310M1120 125h278v55h-278z" strokeDasharray="3 8" opacity=".55"/>
        <path className="ambient-reveal" pathLength="1" d="M825 890V318l250-145 300 145v572M825 318h550M1075 173v717M900 890V365l175-101 200 101v525" />
        <g className="ambient-markers" stroke="var(--amber)"><path d="M319 235h32m-16-16v32M1059 173h32m-16-16v32"/><circle cx="1375" cy="890" r="5"/></g>
      </g>
    </svg>
    <svg className="ambient-plan ambient-plan-secondary" viewBox="0 0 1600 1100" preserveAspectRatio="xMidYMid slice">
      <g fill="none" stroke="currentColor" strokeWidth=".8">
        <path d="M1060 65h370v310h-370zM1060 175h370m-244-110v310M1060 287h126M1305 175v200M1215 65v110M1060 395h370m-370-12v24m370-24v24M120 705h450v270H120zM120 840h450m-280-135v270M120 995h450m-450-12v24m450-24v24" />
        <path className="ambient-reveal" pathLength="1" d="M1060 65h370v310h-370zM1060 175h370m-244-110v310M1060 287h126M1305 175v200" stroke="#7fa7ff"/>
      </g>
    </svg>
    <div className="ambient-grain" />
  </div>
}
