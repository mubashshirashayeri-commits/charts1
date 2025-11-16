// data.js

const loomArcData = {
  nodes: [
    // LEFT SIDE: programs + circulation (sources)
    { id: "Bar Outdoor",              label: "Bar Outdoor",              type: "program",          side: "left" },
    { id: "Bathroom 1",               label: "Bathroom 1",               type: "program",          side: "left" },
    { id: "Bathroom 2",               label: "Bathroom 2",               type: "program",          side: "left" },
    { id: "Bathroom 3",               label: "Bathroom 3",               type: "program",          side: "left" },
    { id: "Bathroom 4",               label: "Bathroom 4",               type: "program",          side: "left" },
    { id: "Bathroom 5",               label: "Bathroom 5",               type: "program",          side: "left" },
    { id: "Bathroom 6",               label: "Bathroom 6",               type: "program",          side: "left" },
    { id: "Bicycle Parking Zone 1",   label: "Bicycle Parking Zone 1",   type: "program",          side: "left" },
    { id: "Bicycle Parking Zone 2",   label: "Bicycle Parking Zone 2",   type: "program",          side: "left" },
    { id: "Classroom 1",              label: "Classroom 1",              type: "program",          side: "left" },
    { id: "Classroom 2",              label: "Classroom 2",              type: "program",          side: "left" },
    { id: "Editing Room",             label: "Editing Room",             type: "program",          side: "left" },
    { id: "Equipment Room",           label: "Equipment Room",           type: "program",          side: "left" },
    { id: "Indoor Circulation",       label: "Indoor Circulation",       type: "circulation",      side: "left" },
    { id: "Lobby",                    label: "Lobby",                    type: "program",          side: "left" },
    { id: "Office",                   label: "Office",                   type: "program",          side: "left" },
    { id: "Outdoor Circulation",      label: "Outdoor Circulation",      type: "circulation",      side: "left" },
    { id: "Ramps",                    label: "Ramps",                    type: "circulation",      side: "left" },
    { id: "Screening Room 1",         label: "Screening Room 1",         type: "program",          side: "left" },
    { id: "Screening Room 2",         label: "Screening Room 2",         type: "program",          side: "left" },
    { id: "Tunnels",                  label: "Tunnels",                  type: "circulation",      side: "left" },
    { id: "Vertical Drops",           label: "Vertical Drops",           type: "circulation",      side: "left" },

    // RIGHT SIDE: hybrid zones (targets)
    { id: "Projection Corridor",      label: "Projection Corridor",      type: "hybrid",           side: "right" },
    { id: "Soundstage Pavilion",      label: "Soundstage Pavilion",      type: "hybrid",           side: "right" },
    { id: "Projection Plaza",         label: "Projection Plaza",         type: "hybrid",           side: "right" },
    { id: "Lantern Field",            label: "Lantern Field",            type: "hybrid",           side: "right" },
    { id: "Studios",                  label: "Studios",                  type: "hybrid",           side: "right" },
    { id: "The Loom",                 label: "The Loom",                 type: "hybrid",           side: "right" },
    { id: "Support Band",             label: "Support Band",             type: "hybrid",           side: "right" },
    { id: "Ops Bridge",               label: "Ops Bridge",               type: "hybrid",           side: "right" },
    { id: "Capture Spine Dock",       label: "Capture Spine Dock",       type: "hybrid",           side: "right" },
    { id: "Compression Lab",          label: "Compression Lab",          type: "hybrid",           side: "right" },
  ],

  // 🔗 LINKS = program → hybrid with weights
  // CombinedWeight = SpatialRole × TPW
  //   SpatialRole: 4 = core, 2 = peripheral, 2–4 for Loom circulation
  //   TPW: 1.00 or 0.75 (18h) from the 744-row daily matrix
  // LinkType: "direct" / "indirect" / "circulation" / "transition"
  links: [
    // ---- EXAMPLES (you will have ~70 of these) ----

    // STUDIOS – core
    { source: "Bathroom 6",        target: "Studios", hybrid: "Studios",
      SpatialRole: 4, TPW: 0.75, CombinedWeight: 3.0, LinkType: "direct" },
    { source: "Editing Room",      target: "Studios", hybrid: "Studios",
      SpatialRole: 4, TPW: 1.00, CombinedWeight: 4.0, LinkType: "direct" },
    { source: "Equipment Room",    target: "Studios", hybrid: "Studios",
      SpatialRole: 4, TPW: 0.75, CombinedWeight: 3.0, LinkType: "direct" },
    { source: "Classroom 2",       target: "Studios", hybrid: "Studios",
      SpatialRole: 4, TPW: 0.75, CombinedWeight: 3.0, LinkType: "direct" },

    // STUDIOS – indirect
    { source: "Screening Room 1",  target: "Studios", hybrid: "Studios",
      SpatialRole: 2, TPW: 1.00, CombinedWeight: 2.0, LinkType: "indirect" },
    { source: "Classroom 1",       target: "Studios", hybrid: "Studios",
      SpatialRole: 2, TPW: 0.75, CombinedWeight: 1.5, LinkType: "indirect" },

    // COMPRESSION LAB – core
    { source: "Bathroom 6",        target: "Compression Lab", hybrid: "Compression Lab",
      SpatialRole: 4, TPW: 0.75, CombinedWeight: 3.0, LinkType: "direct" },
    { source: "Editing Room",      target: "Compression Lab", hybrid: "Compression Lab",
      SpatialRole: 4, TPW: 1.00, CombinedWeight: 4.0, LinkType: "direct" },

    // COMPRESSION LAB – indirect
    { source: "Screening Room 1",  target: "Compression Lab", hybrid: "Compression Lab",
      SpatialRole: 2, TPW: 1.00, CombinedWeight: 2.0, LinkType: "indirect" },
    { source: "Classroom 1",       target: "Compression Lab", hybrid: "Compression Lab",
      SpatialRole: 2, TPW: 0.75, CombinedWeight: 1.5, LinkType: "indirect" },

    // THE LOOM – circulation core
    { source: "Indoor Circulation",  target: "The Loom", hybrid: "The Loom",
      SpatialRole: 2, TPW: 1.00, CombinedWeight: 2.0, LinkType: "circulation" },
    { source: "Outdoor Circulation", target: "The Loom", hybrid: "The Loom",
      SpatialRole: 3, TPW: 1.00, CombinedWeight: 3.0, LinkType: "circulation" },
    { source: "Ramps",              target: "The Loom", hybrid: "The Loom",
      SpatialRole: 4, TPW: 1.00, CombinedWeight: 4.0, LinkType: "circulation" },
    { source: "Tunnels",            target: "The Loom", hybrid: "The Loom",
      SpatialRole: 4, TPW: 1.00, CombinedWeight: 4.0, LinkType: "circulation" },
    { source: "Vertical Drops",     target: "The Loom", hybrid: "The Loom",
      SpatialRole: 4, TPW: 1.00, CombinedWeight: 4.0, LinkType: "circulation" },
    { source: "Lobby",              target: "The Loom", hybrid: "The Loom",
      SpatialRole: 3, TPW: 0.75, CombinedWeight: 2.25, LinkType: "transition" },

    // 👉 CONTINUE the rest of the mapping from the PDF + notes:
    // - Projection Corridor, Soundstage Pavilion, Projection Plaza,
    //   Lantern Field, Support Band, Ops Bridge, Capture Spine Dock
    //   with direct / indirect sources and the same formula.
  ]
};
