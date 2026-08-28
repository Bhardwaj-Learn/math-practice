import { useId } from 'react';
import type { QuestionVisual as QuestionVisualData } from '../types';

interface QuestionVisualProps { visual:QuestionVisualData }

export default function QuestionVisual({visual}:QuestionVisualProps){
  const titleId=useId(),descriptionId=useId();
  if(visual.type==='circle-diagram'){
    const width=520,height=300,cx=260,cy=150,radius=105;
    const line=visual.measurement==='radius'
      ?{x1:cx,y1:cy,x2:cx+radius,y2:cy}
      :{x1:cx-radius,y1:cy,x2:cx+radius,y2:cy};
    return <figure className="question-visual circle-visual">
      <figcaption><b>{visual.title}</b><span>Given {visual.measurement}: {visual.value} {visual.unit}</span></figcaption>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby={`${titleId} ${descriptionId}`}>
        <title id={titleId}>{visual.title}</title>
        <desc id={descriptionId}>A circle with its {visual.measurement} labelled {visual.value} {visual.unit}.</desc>
        <circle className="circle-shape" cx={cx} cy={cy} r={radius}/>
        <line className="circle-measure" {...line}/>
        <circle className="circle-centre" cx={cx} cy={cy} r="5"/>
        <text className="circle-label" x={visual.measurement==='radius'?cx+radius/2:cx} y={cy-16} textAnchor="middle">{visual.measurement==='radius'?'r':'d'} = {visual.value} {visual.unit}</text>
      </svg>
    </figure>;
  }
  const width=640,height=360,left=68,right=24,top=28,bottom=72;
  const plotWidth=width-left-right,plotHeight=height-top-bottom;
  const largest=Math.max(...visual.bars.map(bar=>bar.value));
  const maximum=Math.max(visual.tickStep,Math.ceil(largest/visual.tickStep)*visual.tickStep);
  const ticks=Array.from({length:maximum/visual.tickStep+1},(_,index)=>index*visual.tickStep);
  const slot=plotWidth/visual.bars.length,barWidth=Math.min(104,slot*.55);
  const description=visual.bars.map(bar=>`${bar.label}: ${bar.value}`).join(', ');
  const fills=['#24746c','#df694d','#e8a95c','#6579a6'];

  return <figure className="question-visual">
    <figcaption><b>{visual.title}</b><span>Scale: each grid line represents {visual.tickStep}</span></figcaption>
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby={`${titleId} ${descriptionId}`}>
      <title id={titleId}>{visual.title}</title>
      <desc id={descriptionId}>Bar graph. {description}. The horizontal axis is {visual.xLabel}. The vertical axis is {visual.yLabel}.</desc>
      {ticks.map(tick=>{const y=top+plotHeight-(tick/maximum)*plotHeight;return <g key={tick}>
        <line className="graph-grid-line" x1={left} x2={width-right} y1={y} y2={y}/>
        <text className="graph-tick" x={left-12} y={y+5} textAnchor="end">{tick}</text>
      </g>})}
      <line className="graph-axis" x1={left} x2={left} y1={top} y2={top+plotHeight}/>
      <line className="graph-axis" x1={left} x2={width-right} y1={top+plotHeight} y2={top+plotHeight}/>
      {visual.bars.map((bar,index)=>{const barHeight=bar.value/maximum*plotHeight,x=left+index*slot+(slot-barWidth)/2,y=top+plotHeight-barHeight;return <g key={bar.label}>
        <rect className="graph-bar" x={x} y={y} width={barWidth} height={barHeight} rx="6" fill={fills[index%fills.length]}/>
        <text className="graph-category" x={x+barWidth/2} y={top+plotHeight+28} textAnchor="middle">{bar.label}</text>
      </g>})}
      <text className="graph-axis-label" x={left+plotWidth/2} y={height-12} textAnchor="middle">{visual.xLabel}</text>
      <text className="graph-axis-label" transform={`translate(18 ${top+plotHeight/2}) rotate(-90)`} textAnchor="middle">{visual.yLabel}</text>
    </svg>
  </figure>;
}
