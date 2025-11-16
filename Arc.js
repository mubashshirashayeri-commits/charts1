// arc-diagram.js
// Requires: d3 v7, and data.js (loomArcData)

(function() {
  const data = loomArcData;

  // ----- basic setup -----
  const svg = d3.select("#loom-arc");
  const width  = parseInt(svg.style("width"))  || 1200;
  const height = parseInt(svg.style("height")) || 700;

  const margin = { top: 80, right: 60, bottom: 140, left: 60 };
  const baselineY = height * 0.6;

  const nodes = data.nodes.slice();
  const links = data.links.slice();

  // sort: programs/circulation first, then hybrids, then by label
  nodes.sort((a, b) => {
    const order = (t) => (t === "hybrid" ? 1 : 0);
    const oa = order(a.type), ob = order(b.type);
    if (oa !== ob) return oa - ob;
    return d3.ascending(a.label, b.label);
  });

  // assign x positions evenly along width
  const xScale = d3.scalePoint()
    .domain(nodes.map(d => d.id))
    .range([margin.left, width - margin.right]);

  nodes.forEach(d => {
    d.x = xScale(d.id);
    d.y = baselineY;
  });

  const nodeById = new Map(nodes.map(d => [d.id, d]));

  // ----- arc path -----
  function arcPath(link) {
    const s = nodeById.get(link.source);
    const t = nodeById.get(link.target);
    if (!s || !t) return "";
    const sx = s.x, tx = t.x;
    const radius = Math.abs(tx - sx) / 2;
    const sweepFlag = sx < tx ? 1 : 0;
    // single baseline arc
    return `M${sx},${baselineY} A${radius},${radius} 0 0,${sweepFlag} ${tx},${baselineY}`;
  }

  // ----- visual encodings -----

  // Color by hybrid zone (target)
  const hybridNames = Array.from(new Set(links.map(d => d.hybrid).filter(Boolean)));
  const color = d3.scaleOrdinal()
    .domain(hybridNames)
    .range(["#ff6bb5", "#7f7bff", "#5ee0ff", "#ffd76b",
            "#8aff8a", "#ff9e6b", "#c96bff", "#6bffc7", "#ff6b6b", "#b3b3ff"]);

  // Thickness by CombinedWeight
  const wDomain = d3.extent(links, d => d.CombinedWeight);
  const wScale = d3.scaleLinear()
    .domain(wDomain)
    .range([0.8, 4.2]);

  // Line style by LinkType
  function dash(linkType) {
    if (linkType === "direct")      return null;        // solid
    if (linkType === "indirect")    return "4 3";       // dashed
    if (linkType === "circulation") return "2 2";       // dotted
    if (linkType === "transition")  return "6 3";       // long dash
    return null;
  }

  // ----- draw links -----
  svg.append("g")
    .attr("class", "links")
    .selectAll("path")
    .data(links)
    .enter()
    .append("path")
      .attr("class", "arc-link")
      .attr("d", arcPath)
      .attr("fill", "none")
      .attr("stroke", d => color(d.hybrid))
      .attr("stroke-width", d => wScale(d.CombinedWeight))
      .attr("stroke-dasharray", d => dash(d.LinkType))
      .attr("opacity", 0.75);

  // ----- draw nodes -----
  const nodeG = svg.append("g")
    .attr("class", "nodes")
    .selectAll("g")
    .data(nodes)
    .enter()
    .append("g")
      .attr("transform", d => `translate(${d.x},${d.y})`);

  nodeG.append("circle")
    .attr("r", 5)
    .attr("fill", d => d.type === "hybrid" ? "#111119" : "#050508")
    .attr("stroke", "#f5f5f5")
    .attr("stroke-width", 0.8);

  nodeG.append("text")
    .attr("class", "node-label")
    .attr("dy", 18)
    .attr("text-anchor", "middle")
    .attr("fill", "#f5f5f5")
    .style("font-size", "11px")
    .text(d => d.label);

  // OPTIONAL: make labels vertical (if you want)
  // .attr("transform", "rotate(-60)")
  // and adjust dy/dx accordingly.

  // ----- legends -----

  // Color legend (hybrid zones)
  const legendColor = svg.append("g")
    .attr("class", "legend-color")
    .attr("transform", `translate(${margin.left}, ${margin.top})`);

  const legendEntry = legendColor.selectAll("g")
    .data(hybridNames)
    .enter()
    .append("g")
      .attr("transform", (d, i) => `translate(0, ${i * 16})`);

  legendEntry.append("rect")
    .attr("x", 0)
    .attr("y", -10)
    .attr("width", 14)
    .attr("height", 10)
    .attr("fill", d => color(d));

  legendEntry.append("text")
    .attr("x", 22)
    .attr("y", 0)
    .attr("fill", "#f5f5f5")
    .style("font-size", "11px")
    .text(d => d);

  // Line style legend
  const styleLegend = svg.append("g")
    .attr("class", "legend-style")
    .attr("transform", `translate(${width - margin.right - 220}, ${margin.top})`);

  const styleData = [
    { label: "direct (core)",             linkType: "direct" },
    { label: "indirect (peripheral)",     linkType: "indirect" },
    { label: "circulation",               linkType: "circulation" },
    { label: "transition (Lobby → Loom)", linkType: "transition" }
  ];

  const styleEntry = styleLegend.selectAll("g")
    .data(styleData)
    .enter()
    .append("g")
      .attr("transform", (d, i) => `translate(0, ${i * 18})`);

  styleEntry.append("path")
    .attr("d", "M0,0 L40,0")
    .attr("fill", "none")
    .attr("stroke", "#ffffff")
    .attr("stroke-width", 1.5)
    .attr("stroke-dasharray", d => dash(d.linkType));

  styleEntry.append("text")
    .attr("x", 50)
    .attr("y", 4)
    .attr("fill", "#f5f5f5")
    .style("font-size", "11px")
    .text(d => d.label);

})();
