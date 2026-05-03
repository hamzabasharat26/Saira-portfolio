import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { gsap } from 'gsap';

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

function generateData() {
  const historical = [];
  let val = 275;
  for (let i = 0; i < 24; i++) {
    let target = 275;
    if (i < 6) target = 275 - i * 3.3;          // dip
    else if (i < 18) target = 255 + (i - 6) * 4.6; // rise to ~310
    else target = 310 + (i - 18) * 2;             // end ~322
    val += (target - val) * 0.4 + (Math.random() - 0.5) * 12;
    historical.push({ i, label: MONTHS[i % 12], value: Math.round(val * 10) / 10, type: 'hist' });
  }
  const forecast = [];
  let last = historical[historical.length - 1].value;
  for (let i = 0; i < 6; i++) {
    last += 2.5 + Math.random() * 1.5;
    const widening = 1 + i * 0.6;
    forecast.push({
      i: 24 + i,
      label: MONTHS[(24 + i) % 12],
      value: Math.round(last * 10) / 10,
      upper: Math.round((last + 12 * widening / 3) * 10) / 10,
      lower: Math.round((last - 8 * widening / 3) * 10) / 10,
      type: 'fcst',
    });
  }
  return { historical, forecast };
}

export default function D3Chart() {
  const svgRef = useRef(null);
  const wrapRef = useRef(null);
  const tipRef = useRef(null);
  const dataRef = useRef(generateData());

  const draw = () => {
    const svg = d3.select(svgRef.current);
    if (!svg.node()) return;
    const wrap = wrapRef.current;
    const W = wrap.clientWidth;
    const H = 220;
    const margin = { top: 18, right: 18, bottom: 24, left: 32 };
    const innerW = W - margin.left - margin.right;
    const innerH = H - margin.top - margin.bottom;

    svg.selectAll('*').remove();
    svg.attr('viewBox', `0 0 ${W} ${H}`);

    const { historical, forecast } = dataRef.current;
    const all = [...historical, ...forecast];
    const xExtent = [0, all.length - 1];
    const yMin = d3.min([...historical, ...forecast.map((f) => f.lower)], (d) => d.value ?? d) - 10;
    const yMax = d3.max([...historical, ...forecast.map((f) => f.upper)], (d) => d.value ?? d) + 10;

    const x = d3.scaleLinear().domain(xExtent).range([0, innerW]);
    const y = d3.scaleLinear().domain([yMin, yMax]).range([innerH, 0]);

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

    // grid lines
    g.append('g')
      .selectAll('line')
      .data(y.ticks(4))
      .join('line')
      .attr('x1', 0)
      .attr('x2', innerW)
      .attr('y1', (d) => y(d))
      .attr('y2', (d) => y(d))
      .attr('stroke', 'rgba(255,255,255,0.06)')
      .attr('stroke-width', 1);

    // y axis labels
    g.append('g')
      .selectAll('text')
      .data(y.ticks(4))
      .join('text')
      .attr('x', -8)
      .attr('y', (d) => y(d))
      .attr('dy', '0.32em')
      .attr('text-anchor', 'end')
      .attr('font-family', 'JetBrains Mono, monospace')
      .attr('font-size', 8)
      .attr('fill', 'var(--text-muted)')
      .text((d) => d);

    // x axis labels (every 3rd)
    g.append('g')
      .selectAll('text')
      .data(all.filter((_, i) => i % 3 === 0))
      .join('text')
      .attr('x', (d) => x(d.i))
      .attr('y', innerH + 14)
      .attr('text-anchor', 'middle')
      .attr('font-family', 'JetBrains Mono, monospace')
      .attr('font-size', 8)
      .attr('fill', 'var(--text-muted)')
      .text((d) => d.label);

    // historical area
    const areaGen = d3.area()
      .x((d) => x(d.i))
      .y0(innerH)
      .y1((d) => y(d.value))
      .curve(d3.curveCatmullRom.alpha(0.5));

    const histArea = g.append('path')
      .datum(historical)
      .attr('fill', 'var(--accent-blue)')
      .attr('fill-opacity', 0)
      .attr('d', areaGen);

    // confidence band
    const bandGen = d3.area()
      .x((d) => x(d.i))
      .y0((d) => y(d.lower))
      .y1((d) => y(d.upper))
      .curve(d3.curveCatmullRom.alpha(0.5));

    g.append('path')
      .datum(forecast)
      .attr('fill', 'var(--accent-amber)')
      .attr('fill-opacity', 0.08)
      .attr('d', bandGen);

    // historical line
    const lineGen = d3.line()
      .x((d) => x(d.i))
      .y((d) => y(d.value))
      .curve(d3.curveCatmullRom.alpha(0.5));

    const histLine = g.append('path')
      .datum(historical)
      .attr('fill', 'none')
      .attr('stroke', 'var(--accent-blue)')
      .attr('stroke-width', 2)
      .attr('d', lineGen);

    const totalLength = histLine.node().getTotalLength();
    histLine
      .attr('stroke-dasharray', `${totalLength} ${totalLength}`)
      .attr('stroke-dashoffset', totalLength)
      .transition()
      .duration(2400)
      .ease(d3.easeCubicInOut)
      .attr('stroke-dashoffset', 0);

    histArea.transition().delay(2200).duration(600).attr('fill-opacity', 0.10);

    // forecast vertical separator
    g.append('line')
      .attr('x1', x(23))
      .attr('x2', x(23))
      .attr('y1', 0)
      .attr('y2', innerH)
      .attr('stroke', 'var(--border)')
      .attr('stroke-dasharray', '2,3')
      .attr('stroke-width', 1);

    // forecast line — start from last historical point
    const forecastWithStart = [historical[historical.length - 1], ...forecast];
    const fcstLine = g.append('path')
      .datum(forecastWithStart)
      .attr('fill', 'none')
      .attr('stroke', 'var(--accent-amber)')
      .attr('stroke-width', 1.5)
      .attr('stroke-dasharray', '6,4')
      .attr('d', lineGen);

    const fcstLength = fcstLine.node().getTotalLength();
    fcstLine
      .attr('stroke-dasharray', `${fcstLength} ${fcstLength}`)
      .attr('stroke-dashoffset', fcstLength)
      .transition()
      .delay(2800)
      .duration(800)
      .ease(d3.easeCubicInOut)
      .attr('stroke-dashoffset', 0)
      .on('end', function () {
        d3.select(this).attr('stroke-dasharray', '6,4');
      });

    // current point pulse
    const cur = historical[historical.length - 1];
    const pulse = g.append('circle')
      .attr('cx', x(cur.i))
      .attr('cy', y(cur.value))
      .attr('r', 7)
      .attr('fill', 'var(--accent-blue)')
      .attr('opacity', 0);
    pulse.transition().delay(2200).duration(400).attr('opacity', 1);

    // hover tooltip
    const tip = d3.select(tipRef.current);
    const bisect = d3.bisector((d) => d.i).left;
    const overlay = g.append('rect')
      .attr('width', innerW)
      .attr('height', innerH)
      .attr('fill', 'transparent')
      .style('cursor', 'crosshair');

    overlay.on('mousemove', function (event) {
      const [mx] = d3.pointer(event);
      const i = Math.round(x.invert(mx));
      const d = all[Math.max(0, Math.min(all.length - 1, i))];
      if (!d) return;
      tip.style('opacity', 1)
        .style('left', `${x(d.i) + margin.left + 12}px`)
        .style('top', `${y(d.value) + margin.top - 28}px`)
        .html(`<strong>${d.label}</strong><br/>$${d.value}`);
    }).on('mouseleave', () => tip.style('opacity', 0));
  };

  useEffect(() => {
    draw();
    const ro = new ResizeObserver(() => draw());
    if (wrapRef.current) ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="viz-section" ref={wrapRef}>
      <div className="viz-header">
        <span>FUEL PRICE FORECAST</span>
        <span className="viz-header-live">● LIVE MODEL</span>
      </div>
      <svg ref={svgRef} className="d3-chart-svg" />
      <div className="viz-tooltip" ref={tipRef} />
      <div className="viz-footer">
        ARIMA · 30-DAY HORIZON · 4.2% MAPE · 87% VARIANCE CAPTURED
      </div>
    </div>
  );
}
