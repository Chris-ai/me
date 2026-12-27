import { PlayIcon, StopIcon } from '@heroicons/react/24/solid'
import MagneticButton from './MagneticButton'
import { useState } from 'react'
import './studio.css'

const range = (n: number) => Array.from({ length:n }, (_, i) => i)

// Both wall planes and the floor share the same two projected axes.
const leftSlope = -320 / 1179
const rightSlope = 326 / 1121
const floorOutline = 'M-1000 469L179 149 1300 475V1200H-1000Z'

function WindowView() {
  return <g transform={`matrix(1 ${leftSlope} 0 1 30 49)`}>
    <rect x="-5" y="-6" width="136" height="96" fill="#573250"/>
    <svg width="126" height="82" overflow="hidden">
      {['#7564bf','#8277d2','#9894e4','#bf8acc','#fb8599','#ffa190','#ffbf99'].map((c,i) =>
        <rect key={c} y={i*10} width="126" height="13" fill={c}/>)}
      <rect className="sky" width="126" height="82"/>
      {range(38).map(i => <rect className="star" key={i} x={i*17%126} y={i*23%42} width={i%4?1:2} height="1" fill="#fffadc"/>)}
      <g className="clouds">
        {['#9385d1','#a25b9c','#ef6883','#ff9290','#ffb297'].map((c,j) =>
          <g key={c} fill={c} className={'cloud layer'+j}>
            {range(24).map(i => <path key={i} transform={`translate(${i*7-18} ${19+j*8+(i*13+j*3)%9+(i>5&&i<13?6:0)})`}
              d="M0 12V6H3V3H6V1H9V0H15V2H18V5H21V9H25V15H0Z"/>)}
          </g>)}
      </g>
      <path className="orb" transform="translate(33 49)" d="M0 4H2V2H4V0H11V2H13V4H15V11H13V13H11V15H4V13H2V11H0Z"/>
      {[0,1].map(j=><g key={j} fill={j?'#432455':'#773971'}>
        {range(19).map(i=><g key={i} transform={`translate(${i*7} ${59+j*9+(i*7+j)%11})`}>
          <rect width={i%3?7:10} height="26"/>
          <path d="M0 0h8M2 4h1m2 0h1M2 8h1m2 0h1" stroke={j?'#fc967a':'#f670a7'}/>
        </g>)}
      </g>)}
    </svg>
    <path fill="#623750" d="M81 0h4v82h-4zM0 15h126v3H0z"/>
    <path stroke="#ffba84" strokeWidth="2" d="M0 0v81M85 0v81"/>
    <path fill="#fcb17d" d="M-8 82h142l9 5H1z"/>
    <path fill="#60334c" d="M1 87h142v5H1z"/>
    <path fill="#934952" d="M-8 82l9 5v5l-9-5z"/>
    <WindowPlants/>
  </g>
}

function WindowPlants() {
  return <g>
    <g transform="translate(112 85)">
      <path fill="#438364" d="M-3-7v-5h-6v-8h3v5h3v-9h2v-2h4v2h1v7h3v-5h3v8H4v7z"/>
      <path fill="#aed26c" d="M-2-23h2v14h-2zM-9-20h2v7h-2zM7-21h2v5H7z"/>
      <path fill="#ff8795" d="M-3-25v-3h2v-2h3v2h2v3z"/>
      <path fill="#6ba6a2" d="M-7-8H7v5H5v3H-5v-3h-2z"/>
      <path stroke="#bce3cd" strokeWidth="2" d="M-8-8H8"/>
    </g>
    <g transform="translate(18 85)">
      <path fill="#d68c40" d="M-9-13H9v8H7v5H-7v-5h-2z"/>
      <path stroke="#ffda87" strokeWidth="3" d="M-10-12h20"/>
      {[-10,-4,4,11].map((x,i) =>
        <g key={x} transform={`translate(${x} ${-15-i%2*4})`}>
          <path stroke="#29594a" strokeWidth="1.5" d={`M0 0v${[28,12,9,38][i]}`}/>
          {range([7,3,2,9][i]).map(j =>
            <path key={j} transform={`translate(0 ${4*j}) scale(${j%2?1:-1} 1)`}
              fill={['#70a64b','#296a55','#a5c954'][(i+j)%3]} d="M0 0v-2h5v2h2v4H3V2H0z"/>)}
        </g>)}
    </g>
  </g>
}
function PitchCarpet() {
  const width = 2.85
  const depth = 2.25
  const originX = 179 - 95 * width
  const originY = 149 - 95 * width * leftSlope
  return <g>
    <defs>
      <clipPath id="pitch-floor"><path d={floorOutline}/></clipPath>
      <pattern id="grass" patternUnits="userSpaceOnUse" width="19" height="100">
        <rect width="9.5" height="100" fill="#fff" opacity=".075"/>
      </pattern>
    </defs>
    <path className="floor" d={floorOutline}/>
    <g clipPath="url(#pitch-floor)">
      <g transform={`matrix(${width} ${width*leftSlope} ${depth} ${depth*rightSlope} ${originX} ${originY})`}>
        <rect x="-600" y="-600" width="1600" height="1600" fill="url(#grass)"/>
        <g fill="none" stroke="#f8efc9" strokeWidth="1.25" opacity=".85">
          <path d="M3 3h89v92H3zM47.5 3v92M3 23h15v52H3M92 23H77v52h15M3 36h6v26H3M92 36h-6v26h6"/>
          <circle cx="47.5" cy="49" r="13"/>
          <path d="M18 39q9 10 0 20M77 39q-9 10 0 20"/>
        </g>
        <circle cx="47.5" cy="49" r="1.6" fill="#fff3cd"/>
      </g>
    </g>
  </g>
}
function Desk() {
  return <>
    <path fill="#512c49" d="M24 156h9v60h-9zM82 176h11v65H82zM204 141h10v56h-10zM17 150l139-31 63 18v10L82 183l-65-21z"/>
    <path fill="#cd7150" d="M17 150l139-35 63 22-137 37z"/>
    <path stroke="#ffbc7a" strokeWidth="3" fill="none" d="M17 151l65 23 137-36"/>
    <g transform="translate(84 82) skewY(-12)">
      <path fill="#28203c" d="M27 42h8v25h10v3H17v-3h10zM0 0h65v46H0z"/>
      <path fill="#383358" d="M3 4h59v38H3z"/>
      <path fill="#57527e" d="M4 5h10v36H4zM15 5h46v4H15z"/>
      {range(10).map(i=><g key={i} transform={`translate(${17+i%3*3} ${12+i*3})`}>
        <rect width={5+i%4} height="1.5" fill={i%2?'#ffa28f':'#a6ecff'}/>
        <rect x="10" width={5+i*7%19} height="1.5" fill={i%3?'#98e6b5':'#ffd36a'}/>
      </g>)}
      <rect className="cursor" x="43" y="38" width="2" height="3" fill="white"/>
      <path fill="#231c37" d="M30 0v-6H6v-5h53v5H35v6z"/>
      <path stroke="#ffebb0" strokeWidth="2" d="M7 -6h51"/>
      <path className="light" fill="url(#beam)" d="M7 -5h51l14 46H-8z"/>
    </g>
    <g transform="translate(35 125) skewY(-12)">
      <path fill="#28203a" d="M0 0h39v28H0zM0 28h39l15 10H15z"/>
      <path fill="#41405c" d="M2 2h35v23H2zM5 29h32l9 6H14z"/>
      <path fill="#72db95" d="M4 5h12v12H4zM5 21h19v1H5z"/>
      <path stroke="#32304a" fill="none" d="M6 9q5-2 9 0M6 11q5-2 8 0M7 13q4-2 7 0"/>
      {[0,1,2,3,4].map(i=><rect className="bar" key={i} style={{animationDelay:-i*.37+'s'}} x={20+i*3} y="7" width="2" height="10" fill="#79eca5"/>)}
      <path stroke="#ddd3ef" d="M25 21h9M16 30h18m-15 2h19"/>
    </g>
    <path fill="#352642" d="M82 153l41-10 15 7-42 10z"/>
    <path stroke="#ae90b8" strokeDasharray="3 1" strokeWidth="2" d="M88 153l34-8m-30 10 34-8"/>
  </>
}

function Programmer() {
  return <g stroke="#36213e" strokeWidth="2" strokeLinejoin="bevel">
    <path fill="#393252" d="M140 166h39v34h-57v18h-17v-34h7v-6h28z"/>
    <path fill="#fcdeb8" d="M105 211h17v12H95v-7h10z"/>
    <g className="breath">
      <path fill="#dc885f" d="M138 119h16v16h-16z"/><g transform="translate(11 -10)"><path fill="#efa074" d="M122 114h30v28h-13v-9h-14v-5h-3v-4h-3v-5h3z"/>
      <path fill="#ffda77" d="M118 114v-10h4v-5h6v-4h19v3h7v5h5v17h-4v7h-5v4h-10v-9h-4v-7h-6v-5h-4v5h-4v3h-5z"/>
      <path stroke="none" fill="#fff5bb" d="M123 104h5v-4h10v3h-5v4h-6v4h-4zM141 99h6v3h4v4h-6v-3h-4z"/>
      <path stroke="none" fill="#cc773a" d="M140 116h6v-4h6v-5h6v12h-4v7h-5v4h-8z"/>
      <path stroke="none" fill="#35213d" d="M124 119h2v4h-2z"/>
      <path fill="white" stroke="none" d="M134 118h3v3h-1v3h-1v-3h-1z"/></g>
      <path fill="#a0dfff" d="M136 129h6v3h10v-4h9v3h7v4h5v7h3v43h-46v-34h-5v-13h4v-5h7z"/>
      <path stroke="none" fill="#639bd2" d="M146 145h4v10h6v5h18v16h-39v-12h8z"/>
      <path stroke="#e0f6ff" d="M136 132h5v3h12v-3h4M128 144h5"/>
      <g className="typing">
        <path fill="#ffb584" d="M124 151v6h-9v-4h-10v4h-4v5h12v3h20v-3h4v-10z"/>
        <path fill="#9ad7ff" d="M137 140h-9v4h-5v6h-3v5l17 4v-5h4v-9"/>
      </g>
    </g>
    <path fill="#332844" d="M153 201h10v20l22 6v5h-8v-3l-18-3-18 7v3h-7v-7l19-8z"/>
    <path fill="#514363" d="M122 192h59v7h-6v5h-48v-5h-5zM145 154h40v4h5v24h-4v8h-4v5h-39v-7h-4v-29h6z"/>
    <path fill="#342a49" stroke="none" d="M146 160h37v21h-3v7h-32v-6h-2z"/>
    <path stroke="#675574" strokeDasharray="1 2" strokeWidth="17" d="M150 171h30"/>
    <path fill="#31243f" d="M115 168h23v4h-8v19h-5v-19h-10zM158 177h9v19h-9z"/>
  </g>
}

function Westie() {
  return <g transform="translate(80 174) scale(.94)">
    <ellipse cx="22" cy="21" rx="29" ry="5" fill="#522e51" opacity=".55"/>
    <g className="sleep">
      <path stroke="#604058" strokeWidth="2" fill="#fff5dd" d="M9 10h8V6h6V3h14v3h5v5h4V6h4v9h-4v4h-6v3H5v-8h4z"/>
      <path fill="#e2c6be" d="M18 18h10v-4h9v3h-5v4H18zM40 11h3v7h-6v-3h3z"/>
    </g>
    <path stroke="#604058" strokeWidth="1.5" fill="#fff9e6" d="M0 13H3V3h3v3h4V4h5v2h3V3h3v10h2v6h-4v3H0v-3h-4v-5h4z"/>
    <path stroke="#f3a99b" strokeWidth="2" d="M6 8v3m12-3v3"/>
    <path stroke="#39233f" d="M4 15h4m5 0h4"/>
    <path fill="#39233f" d="M7 17h5v3H7z"/>
    <text className="zzz" x="-4" y="0" fill="#fff9da" fontSize="9" fontFamily="monospace">z</text>
  </g>
}

export default function Studio() {
  const [paused,setPaused] = useState(false)
  return <section className={paused ? 'studio paused' : 'studio'}>
    <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid meet" shapeRendering="crispEdges" role="img"
      aria-label="Pikselowy pokój. Blondyn w błękitnej koszulce programuje przy prawej ścianie. Na parapecie stoją kaktus i zwisająca roślina. Pod oknem na wykładzinie w kształcie boiska śpi westie.">
      <defs>
        <linearGradient id="beam" x2="0" y2="1">
          <stop stopColor="#fff5a8"/><stop offset="1" stopColor="#ffdc97" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path className="wall" d="M-1000-1000H1300V1200H-1000Z"/>
      <path className="side" d="M179-1000H1300V1200H179Z"/>
      <PitchCarpet/>
      <path fill="none" stroke="#61344e" strokeWidth="6" d="M-1000 468L179 148 1300 474"/>
      <WindowView/>
      <Westie/>
      <g transform="translate(325 14) scale(-.84 .84)">
        <ellipse cx="147" cy="231" rx="65" ry="12" fill="#492743" opacity=".22"/>
        <Desk/>
        <Programmer/>

      </g>
    </svg>
    <MagneticButton aria-label={paused?'Wznów animację':'Zatrzymaj animację'} onClick={()=>setPaused(!paused)}>{paused ? <PlayIcon /> : <StopIcon />}</MagneticButton>
  </section>
}







