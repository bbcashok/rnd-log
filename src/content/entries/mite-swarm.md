---
title: "Mite swarm: a Geometry Nodes crowd, delivered to Unreal as USD"
date: 2026-12-06
status: works
summary: "Mites hatch from a source and crawl over a floor and a character, steered by simple forces and snapped to the surface. Baked in Blender, exported as one USD point instancer of about 13 MB, and played in Unreal."
tags: [blender, geometry-nodes, simulation, usd, crowd, unreal]
tools: [Blender 5.2 Geometry Nodes, USD point instancer, Unreal Engine USD Stage, Level Sequence]
cover: ../../assets/entries/mite-swarm/blender-swarm.png
coverAlt: "Blender 5.2 with the mite swarm crawling over a floor, a box and a character, and the MiteSwarm_NearestSurface node graph below"
coverCaption: "The swarm in Blender 5.2: the mites on the floor, box and character, with the Geometry Nodes graph and its controls."
---

Mites hatch from a source point and spread across the floor and a character over time. The simulation lives in Blender Geometry Nodes and reaches Unreal as one lightweight USD file.

## How the setup works

1. **Simulation in Blender.** Each frame, every mite steers using a few simple forces: random wandering, a pull outward from the source, keeping its distance from neighbours, and a tendency to climb walls and the character. After moving, each mite is snapped to the nearest point on the surface, so it stays attached to the floor or the character and can climb up and over them.
2. **Repel locator.** An animated locator pushes mites away within a set radius, clearing a hole in the crowd. Mites near it turn and speed up, and the ones at the edge pack into a dense ring. The radius is adjusted by scaling the locator.
3. **Orientation and walk cycle.** Each mite lies flat on the surface it is on and faces the way it is moving. The walk cycle comes from a short looping leg animation stored as a set of poses. Each mite steps through the poses based on the distance it walks, so its feet keep up with its speed.
4. **Bake.** The simulation is baked so every frame is fixed and repeatable before export.
5. **Export as USD point instancing.** Instead of hundreds of animated meshes, the swarm is written as one USD point instancer. The file stores the walk-cycle poses once, plus each mite's position, rotation, size and current pose for every frame. An export script cleans up issues in Blender's own USD export so the file comes out correct.
6. **Play it in Unreal.** A USD Stage actor loads the file, and its time is keyed in a Level Sequence, so playing the sequence plays the swarm. Re-exporting from Blender overwrites the same file, so Unreal picks up changes after a reload.

## Size

The exported USD file is about 13 MB, with the poses stored once. The same swarm as baked, animated geometry would be several GB.

## Controls in the modifier

The graph exposes its settings in the modifier panel: the surfaces the mites crawl on, the source and repel locator, the walk cycle length and poses per meter, then emission (count, source size, emit frames, seed) and motion (speed, speed randomness, turn rate, wander strength). In this scene the count is 800 mites with a 40-frame walk cycle.
