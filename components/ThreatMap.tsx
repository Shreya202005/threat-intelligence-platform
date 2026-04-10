
import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { ThreatEvent, ThreatSeverity } from '../types';

// FIX: Declare topojson as a global variable to resolve the "Cannot find name 'topojson'" error, as it's loaded via a script tag.
declare const topojson: any;

interface ThreatMapProps {
  threats: ThreatEvent[];
}

const severityColors: Record<ThreatSeverity, string> = {
  [ThreatSeverity.CRITICAL]: '#ef4444',
  [ThreatSeverity.HIGH]: '#f97316',
  [ThreatSeverity.MEDIUM]: '#eab308',
  [ThreatSeverity.LOW]: '#3b82f6',
  [ThreatSeverity.INFO]: '#14b8a6',
};

const ThreatMap: React.FC<ThreatMapProps> = ({ threats }) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [worldGeoJson, setWorldGeoJson] = useState<any>(null);
  const [isTopoJsonReady, setIsTopoJsonReady] = useState(false);

  // Effect to load the topojson script safely
  useEffect(() => {
    if ((window as any).topojson) {
      setIsTopoJsonReady(true);
      return;
    }
    const script = document.createElement('script');
    script.src = "https://unpkg.com/topojson@3";
    script.async = true;
    script.onload = () => setIsTopoJsonReady(true);
    document.body.appendChild(script);
    return () => {
      if (script.parentNode) {
        document.body.removeChild(script);
      }
    };
  }, []);

  // Effect to load the map data
  useEffect(() => {
    d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json')
      .then(data => {
        setWorldGeoJson(data);
      });
  }, []);

  // Effect to render the map, now dependent on data AND script readiness
  useEffect(() => {
    if (!worldGeoJson || !isTopoJsonReady || !containerRef.current || !svgRef.current) return;

    const { width, height } = containerRef.current.getBoundingClientRect();
    const svg = d3.select(svgRef.current).attr('width', width).attr('height', height);
    svg.selectAll('*').remove();

    const projection = d3.geoMercator().fitSize([width, height], {type: "Sphere"});
    const path = d3.geoPath().projection(projection);

    svg.append('path')
      .datum({type: "Sphere"})
      .attr('d', path)
      .attr('fill', '#121a31');

    svg.append('g')
      .selectAll('path')
      .data((topojson.feature(worldGeoJson, worldGeoJson.objects.countries) as any).features)
      .enter().append('path')
      .attr('d', path)
      .attr('fill', '#1a2441')
      .attr('stroke', '#0a0f1e')
      .attr('stroke-width', 0.5);

    const points = svg.append('g');
    const recentThreats = threats.slice(0, 50);

    const circles = points.selectAll('circle')
      .data(recentThreats, (d: any) => d.id);
      
    circles.enter()
      .append('circle')
      .attr('cx', d => projection([d.geolocation.longitude, d.geolocation.latitude])![0])
      .attr('cy', d => projection([d.geolocation.longitude, d.geolocation.latitude])![1])
      .attr('r', 0)
      .attr('fill', d => severityColors[d.severity])
      .attr('fill-opacity', 0.7)
      .attr('stroke', d => severityColors[d.severity])
      .attr('stroke-width', 2)
      .attr('stroke-opacity', 1)
      .transition()
      .duration(500)
      .attr('r', d => d.riskScore / 10)
      .transition()
      .duration(1000)
      .attr('stroke-opacity', 0)
      .attr('fill-opacity', 0)
      .attr('r', d => d.riskScore / 5)
      .remove();

  }, [worldGeoJson, threats, isTopoJsonReady]);

  return (
    <div ref={containerRef} className="w-full h-full">
      <svg ref={svgRef}></svg>
    </div>
  );
};

export default ThreatMap;
