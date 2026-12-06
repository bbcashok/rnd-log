---
title: "VAT Crowd System: thousands of animated characters, one track"
date: 2026-12-03
status: works
summary: "Claude, connected to Unreal through MCP, turned crowd animation cycles into a controllable crowd system with atmosphere. How it is built, and how to replicate it in a new scene."
tags: [crowd, pcg, vat, mcp, unreal]
tools: [Unreal Engine, PCG, Niagara, Movie Render Queue, Claude via MCP]
cover: ../../assets/entries/vat-crowd-system/crowd-render.jpg
coverAlt: "A dense crowd of red-robed characters on a desert floor, with ground mist and dust"
coverCaption: "Multiple character types in one area, with ground mist and dust."
---

Each character is a static mesh with its animation baked into two textures and played in the material. Thousands of instances cost about the same as a few. Crowds are placed by a shared PCG graph, so the sequencer needs a single track.

## How the MCP built it

Claude, connected to Unreal through MCP, worked hands-on inside the editor. The starting input was a set of crowd animation cycles for the characters. The result is a fully controllable crowd system with atmosphere.

- **Vertex animation tool.** Claude built a tool that converts the animation cycles into VAT meshes. They are lightweight animated characters, so thousands can play at low cost.
- **Crowd generation with PCG.** A PCG system fills a drawn spline area with these characters on the ground. It supports multiple areas, each with its own set of characters.
- **Control tools.** Simple panels let each area be adjusted without opening the graph: density and spacing, orientation towards a target, position, rotation and scale variation, animation offset, which characters appear and how often, and keeping clear of props.
- **Atmosphere.** A mist and dust material with its own generated textures, then Niagara systems for ground mist, dust and floating particles. They were kept light so they run alongside the heavy grass and crowd.
- **Delivery.** Each step was tested and checked inside the editor. The system is documented, with a list of which files to copy to other projects.

It turned animation cycles into a crowd system that can be tuned per area, and saved a lot of technical setup time.

## How an area is built

One crowd area is a closed spline (the shape), a PCG volume (settings plus eight character slots) and an optional cone (a look-at target). They are linked by a shared tag, `CrowdGroup:N`, and the volume's Area Tag holds the same text. The system finds actors by tag, not by name, so spelling must be exact.

![A large circular crowd of dark characters in rows, seen from above with long shadows](../../assets/entries/vat-crowd-system/crowd-rows.jpg)

*One crowd area filling a drawn spline, with low jitter so the rows show.*

## Pipeline

1. **Import the FBX.** Skeletal mesh plus a cleanly looping animation. Note the animation frame rate (30 for one character, 24 for another), because the bake needs it.
2. **Bake the VAT.** An editor utility widget bakes position and normal textures and builds the mesh, data asset and material instance. Loop frames are set to frames minus one. Re-running with the same name re-bakes an updated animation.
3. **Scatter with the PCG graph.** Fill the spline, thin the edges, drop points onto the ground, remove steep slopes and points near props, set facing, randomize animation offset and scale, pick characters by weight, then spawn instanced meshes.
4. **Drive time from the sequencer.** The crowd material reads time from a material parameter collection. One keyed track, linear from 0 to N seconds, plays every character. Render with the movie render queue.

## Tags the system looks for

| Tag | On | Effect |
| --- | --- | --- |
| `CrowdVolume` | each PCG volume | listed in the panels |
| `CrowdArea` | each closed spline | the crowd outline |
| `CrowdGroup:N` | spline and cone | pairs them with the volume's Area Tag |
| `CrowdTarget` | cones | look-at targets |
| `CrowdGround` | ground meshes | the only surface points drop onto |
| `staticObj` | props, rocks, buildings | kept clear of characters |

## Settings that matter

Crowd spacing 160, edge softness 800, jitter plus or minus 30, scale variation 10%, static clearance 80. Spacing 100 gives roughly four times the density of 200, and 140 about twice. Character weights are relative, so 3 and 1 means 75 and 25 percent. If the crowd looks like a grid, raise jitter toward 90. If characters face sideways, try a facing offset of 0, 90 or 180.

![The Crowd Control editor panel in Unreal Engine, with per-area settings and the crowd in the viewport](../../assets/entries/vat-crowd-system/control-panel.jpg)

*The crowd control panel: per-area settings, applied without opening the graph.*

## When it breaks

- **Empty area.** Area Tag mismatch, spline not closed, or no `CrowdGround` mesh.
- **Frozen render.** The crowd time parameter is not keyed in the sequence.
- **Wrong speed.** The frame rate entered during the bake is wrong.
- **Ignores the cone.** Face Target is off, or the cone tag does not match.
- **Gaps.** Steep ground, static objects, or the edge band.
