
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { DimensionScores } from '../types';

interface CompassChartProps {
  scores: DimensionScores;
}

export const CompassChart: React.FC<CompassChartProps> = ({ scores }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 450;
    const height = 400;
    const margin = 70;
    const radius = Math.min(width, height) / 2 - margin;

    const data = [
      { axis: "Daten", value: scores.daten },
      { axis: "Strategie", value: scores.strategie },
      { axis: "Adoption", value: scores.adoption },
      { axis: "Performance", value: scores.performance },
      { axis: "Governance", value: scores.governance },
      { axis: "One-Team", value: scores.individuum_kollektiv }
    ];

    const svg = d3.select(svgRef.current)
      .attr("width", width)
      .attr("height", height)
      .html("") 
      .append("g")
      .attr("transform", `translate(${width / 2},${height / 2})`);

    const rScale = d3.scaleLinear()
      .domain([0, 4])
      .range([0, radius]);

    const angleSlice = (Math.PI * 2) / data.length;

    const axisGrid = svg.append("g").attr("class", "axisWrapper");
    [1, 2, 3, 4].forEach(level => {
      axisGrid.append("circle")
        .attr("r", rScale(level))
        .attr("fill", "none")
        .attr("stroke", "rgba(255,255,255,0.05)")
        .attr("stroke-width", "1px");
    });

    const axis = axisGrid.selectAll(".axis")
      .data(data)
      .enter().append("g")
      .attr("class", "axis");

    axis.append("line")
      .attr("x1", 0)
      .attr("y1", 0)
      .attr("x2", (d, i) => rScale(4) * Math.cos(angleSlice * i - Math.PI / 2))
      .attr("y2", (d, i) => rScale(4) * Math.sin(angleSlice * i - Math.PI / 2))
      .attr("class", "line")
      .style("stroke", "rgba(255,255,255,0.05)")
      .style("stroke-width", "1px");

    axis.append("text")
      .attr("class", "legend")
      .style("font-size", "10px")
      .style("font-weight", "700")
      .attr("text-anchor", "middle")
      .attr("dy", "0.35em")
      .attr("x", (d, i) => rScale(4.4) * Math.cos(angleSlice * i - Math.PI / 2))
      .attr("y", (d, i) => rScale(4.4) * Math.sin(angleSlice * i - Math.PI / 2))
      .text(d => d.axis)
      .style("fill", "rgba(255,255,255,0.3)")
      .style("text-transform", "uppercase")
      .style("letter-spacing", "0.05em");

    const radarLine = d3.lineRadial<any>()
      .radius(d => rScale(Math.min(4, d.value)))
      .angle((d, i) => i * angleSlice)
      .curve(d3.curveLinearClosed);

    svg.append("path")
      .datum(data)
      .attr("d", radarLine)
      .style("stroke-width", "3px")
      .style("stroke", "#54BAB6")
      .style("fill", "rgba(84, 186, 182, 0.2)")
      .style("filter", "drop-shadow(0 0 4px rgba(84, 186, 182, 0.3))");

    svg.selectAll(".radarCircle")
      .data(data)
      .enter().append("circle")
      .attr("class", "radarCircle")
      .attr("r", 4)
      .attr("cx", (d, i) => rScale(Math.min(4, d.value)) * Math.cos(angleSlice * i - Math.PI / 2))
      .attr("cy", (d, i) => rScale(Math.min(4, d.value)) * Math.sin(angleSlice * i - Math.PI / 2))
      .style("fill", "#54BAB6")
      .style("stroke", "#193250")
      .style("stroke-width", "2px");

  }, [scores]);

  return (
    <div className="flex flex-col items-center">
      <svg ref={svgRef}></svg>
      <div className="mt-2 flex space-x-6 text-[10px] text-white/30 uppercase tracking-widest font-bold">
        <div className="flex items-center space-x-1">
          <span className="w-2 h-2 rounded-full bg-white/5 border border-white/10"></span>
          <span>Start</span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="w-2 h-2 rounded-full bg-atedo-teal/20 border border-atedo-teal/30"></span>
          <span>Entwicklung</span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="w-2 h-2 rounded-full bg-atedo-teal"></span>
          <span>Exzellenz</span>
        </div>
      </div>
    </div>
  );
};
