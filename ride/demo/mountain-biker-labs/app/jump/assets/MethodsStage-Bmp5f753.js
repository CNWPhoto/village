import{D as e,S as t,a as n,i as r,o as i}from"./src-CW_PuQfG.js";import{n as a,t as o}from"./limits-BCZ2cPm9.js";var s=e(),c=`# Bike Jump Lab: methods

How every number in Bike Jump Lab is calculated, and what it assumes. Code is in \`packages/jump-physics\`; the bike and rider come from \`packages/suspension-physics\`, whose own methods are in \`docs/METHODS.md\`. Tests that check the claims here are listed in section 14.

Bike Jump Lab is a design aid, not a safety certification. It shows numbers and the thresholds they are compared with; it never calls a design safe.

## 1. Scope, units and conventions

- SI units inside the code: meters, seconds, kilograms, radians. Line files use meters and degrees.
- The line is described in a vertical plane that follows the riding line. \`x\` is horizontal distance along the line, \`z\` is height. Berms and hips turn the line as seen from above; the profile is the line unrolled.
- A grade is the slope of the ground in the direction of travel, positive downhill. A lip angle is positive upward from horizontal. A landing angle is positive downward.
- Curvature \`κ\` is positive where the surface is concave (a transition, the trough of a roller) and negative where it is convex (a knuckle, a crest).
- Gravity is \`g = 9.80665 m/s²\`. Air density is \`ρ = 1.2 kg/m³\`.
- "Speed" for a jump or drop always means speed at its **entry station**: the bottom of the takeoff transition, or the point where the approach levels onto a drop's deck. It is not speed at the lip (lower, by the climb) and not speed at the top of the run-in.

## 2. Geometry

### 2.1 Pieces

Every profile is drawn from a starting point and heading with five kinds of piece (\`path.ts\`):

| Piece | Definition |
|---|---|
| Straight | Constant heading for a given length |
| Arc | Constant radius \`R\` from the current heading to a target heading. Center at \`(x0 ∓ R sin θ0, z0 ± R cos θ0)\`, upper signs for a concave arc |
| Spiral | Two clothoids back to back: curvature rises linearly from 0 to \`1/R_min\` at the middle and falls linearly back to 0. Total length \`2·|Δθ|·R_min\`. Integrated by the midpoint rule at 1 mm |
| Curve | A given height function (rollers) |
| Face | A vertical step up or down at one \`x\` |

Each piece keeps an exact height function. The simulation grid (section 2.4) is sampled from those functions, not from a polyline.

### 2.2 Features

**Jump** (tabletop, gap, step-up, step-down, hip). In order: run-in straight at the hill's slope; transition (arc or spiral) from that slope to the lip angle; a straight ramp at the lip angle if the transition alone does not reach the lip height; the lip; then either a filled table (a straight from the lip to the knuckle, level for a tabletop, sloping for a step) or an open gap (a face down to the native ground, along it, and a face up to the knuckle); a convex arc (the knuckle) to the landing angle; the straight landing; a concave arc (the runout curve) back to the hill's slope; a straight runout.

- Lip height is measured from the lowest point of the takeoff. For an arc on a downhill run-in that is where the arc passes through level, \`R(1 − cos θ_grade)\` below its start.
- If the transition reaches the lip height before it reaches the lip angle it is cut off there. The lip angle actually built is reported and a warning shown. For an arc from level ground the height gained by the time it reaches angle \`θ\` is \`R(1 − cos θ)\`.
- **Straight ramp at the top** is the length of the straight between the end of the curve and the lip. It matters (section 13): with about a wheelbase of it, both wheels are on the same slope as the bike leaves.

**Drop.** Run-in; an arc of radius 6 m to level; a level deck; a vertical face of the drop height; then level ground ("flat"), or an optional level pad followed by knuckle, straight landing and runout curve ("slope"), or knuckle followed directly by the runout curve ("transition": a landing that starts at the landing angle and eases out on the runout radius).

**Rollers.** \`count\` rollers of height \`h\` and spacing \`λ\` on the hill's slope: \`z = tan(θ)·u + (h/2)(1 − cos(2πu/λ))\`. Crest curvature is \`−(h/2)(2π/λ)²\`; the steepest face is \`atan(πh/λ)\`.

**Berm.** In profile a berm is a straight at the hill's slope, \`R·turn\` long. Seen from above it is an arc of radius \`R\`. Its bank angle varies along it from the entry value to the apex value to the exit value with a smoothstep in each half (\`bermBankAt\`).

**Drop-in** (start ramp). A level platform; a convex arc (the edge radius) from level over to the ramp angle; a straight ramp; a concave arc (the bottom radius) out onto the hill's slope; a straight runout. Height is from the platform to the end of the bottom curve. The two curves drop \`R_edge(1 − cos a) + R_bottom(cos g − cos a)\` for ramp angle \`a\` and hill slope \`g\`; the straight makes up the rest, \`(height − curves) / sin a\`. If the height is less than the curves need, both radii are scaled down together to fit and a note says by how much. The native ground is the hill's slope through the foot of the ramp carried back under the platform, so the drop-in stands on a mound and its dirt volume is the mound. The bike starts at rest with the front tire on the downslope and the back tire on the platform. The quick model spreads the initial height change over the first half wheelbase so gravity can start the bike on a rounded edge. The full model uses tire contact with the ramp. Platform length sets the space behind the rider. The speed at the foot comes from the descent, and the speed at the next feature also includes the runout and approach.

**Hip.** A jump whose riding line turns through the hip angle between the lip and the knuckle, at a constant rate (a circular arc seen from above).

### 2.3 The landing, and where it ends

The surface meant to be landed on runs from the start of the knuckle to the point on the runout curve where the slope has eased **half way** from the landing angle to the hill's slope. The upper half of the runout curve is still steep enough to land on; the lower half is treated as overshoot. For a drop to flat there is no far end.

### 2.4 The grid

The profile is sampled every 10 mm. From the node heights:

\`\`\`
slope of cell i          θ_i = atan((z_{i+1} − z_i) / dx)
curvature at node i      κ_i = (θ_i − θ_{i−1}) / ds,   ds = mean length of the two cells
smoothed curvature       κ̄_i = (θ_{i+m} − θ_{i−m}) / (arc length between them),   over 0.3 m
wheelbase chord at i     χ_i = atan((z_i − z(x_i − L)) / L)
\`\`\`

The smoothed curvature spreads a sharp corner over 0.3 m, roughly what a wheel and tire bridge. It is what load and takeoff use. The chord \`χ\` is the slope a bike of wheelbase \`L\` lies along with its rear wheel one wheelbase behind node \`i\`.

### 2.5 Lines and imported ground

Features are placed end to end; each starts where the last one ended. With typed grades the native ground under a feature is its hill slope. With an imported elevation profile (CSV of distance and elevation, or a GPX track; distance by the haversine formula on a sphere of radius 6 371 008.8 m), each feature is built on the **mean slope of the imported ground under its own footprint** and its relief (shape minus that mean slope line) is added to the imported ground. Run-ins therefore follow the imported ground exactly, and lip and landing angles stay true as long as the ground under one feature is close to straight. GPS elevation is too noisy to give the shape of the ground under a single jump; it is for the overall grade.

## 3. Ground, drag and rider

### 3.1 Surface table

| Surface | Rolling resistance \`Crr\` | Grip \`μ\` |
|---|---|---|
| Hardpack dirt | 0.025 | 0.70 |
| Loose over hard | 0.040 | 0.55 |
| Wet dirt | 0.045 | 0.45 |
| Grass | 0.060 | 0.50 |
| Wood | 0.015 | 0.60 |

These are estimates, and both numbers can be overridden per line. What they rest on:

- **Rolling resistance.** Measured values for mountain-bike tires off-road: mean 0.0219 (range 0.0205 to 0.0237) for nine 29-inch cross-country tires on a course of typical surfaces (Maier et al. 2018), and 0.0298 on a cross-country course (Maier et al. 2019). The hardpack value sits between them. Steyn & Warnich (2014) report much lower coast-down values (grass 0.007, gravel 0.006, sand 0.030); car-tire tables give 0.02 for rolled gravel and 0.05 for an unpaved road (Wong 2008, Table 1.1). The loose, wet and grass values are set above hardpack by judgment within that spread. No measured value for wood was found.
- **Grip.** No peer-reviewed measurement for knobby tires on dirt was found. The values follow car-tire road-adhesion averages (Wong 2008, Table 1.2, after Taborek): dry earth road 0.68 peak, wet earth 0.55 peak and 0.4 to 0.5 sliding, gravel 0.6. Grass and wood are judgment. Wet wood is far lower than the table value and is not offered.

### 3.2 Drag

Drag force is \`½ρ·CdA·v²\`. Drag area \`CdA\` for bike and rider at a height of 1.78 m: attack position 0.55 m², upright 0.65 m², low tuck 0.42 m²; it scales with the square of rider height. Published values bracket these: 0.357 m² for a seated mountain biker (Bertucci et al. 2013), 0.836 m² for a standing person facing forward and 0.279 m² tucked (Hoerner, as cited by Levy et al. 2015). No measurement of a standing "attack" position on a mountain bike was found, so these are estimates inside that bracket. In the equations below \`k_d = ρ·CdA / (2m)\` with \`m\` the mass of rider and bike.

Over the length of a bike jump drag is a small effect: Levy et al. (2015) note that for jumps under about 12 m it changes results at about the 10 % level. It matters more for the speed carried along a line.

## 4. The fast model on the ground

The fast model is one point: the middle of the bike at ground level. On the ground it moves along the surface. Per grid cell of length \`ds = dx / cos θ\` its specific kinetic energy \`e = v²/2\` changes by

\`\`\`
de = ds · ( −g sin θ − Crr · N − k_d v² ) + pump + pedal
N  = max( g cos θ + v² κ̄ , 0 )                  load normal to the surface, per unit mass
N  = sqrt( N² + (v² / R_berm)² )                 inside a berm
\`\`\`

With no losses this is exact energy conservation, because \`ds·sin θ\` is the height gained in the cell. \`N/g\` is reported as the load in g; on a transition of radius \`R\` it is \`1 + v²/(Rg)\`.

**Pumping.** The rider's center of mass moves by \`h\` relative to the bike, within a stroke \`S = pump × (rider's pumping stroke)\`. Moving toward the center of curvature while loaded does work \`m v² κ dh\` beyond what is stored as height. The model moves the body at the ideal moment: \`dh = S·κ̄·ds / (π/6)\`, limited to \`±S/2\`, so the whole stroke is used over 30° of turning. This is an upper bound on what pumping gives. The gain per roller for a full cycle is \`m v² S (κ_trough + |κ_crest|)\`.

**Rollers.** Riding rollers costs energy that a point on the ground does not lose: the suspension, the tires and the rider's body all work as the load swings. On roller features the fast model takes off \`0.028 · |v² κ|\` per meter and per kilogram, a share of the swing in load. The number is fitted to the full model (section 7.2): it makes the fast model leave the rollers of the "Pump track section" and "Jump line from a start ramp" presets, ridden without pumping, at about the full model's speed (6.4 against 6.0 km/h from 16 km/h, and 27.3 against 26.9 km/h). It is a fit on one bike and two sets of rollers, not a law.

**Braking** on a run-in holds speed to \`v² ≤ v_target² + 2·(0.4 g)·(distance left to the entry station)\`: the rider brakes as late as possible at 0.4 g. **Pedaling** adds \`P / (m·max(v, 1.5 m/s))\` per unit distance.

**Arriving at a set speed.** A run-in can instead be given the speed to arrive with at the feature's entry station. Where the rider comes onto the run-in, the fast model first rides it coasting. If that already arrives at the set speed or faster, the rider brakes, by the rule above. If it arrives slower, the rider pedals at one steady power the whole way along the run-in, and that power is found by bisection on the fast model itself (so it allows for the slope, the drag and the rolling resistance) between zero and the most the rider is allowed, 600 W unless changed. If even that is not enough, the rider pedals at that limit and arrives slower than asked, and the Line page says so: over a 10 m run-in at 30 km/h, 600 W is worth about 3 km/h. The pedaling is only on the feature's own run-in, not on the runout of the feature before. For the first feature the set speed is simply the speed the line starts with. In the replay every leg is the full model coasting in at the speed carried into its feature, so the speed changes with it; the cranks are turned for show over the pedaled run-ins (a whole number of turns at about 85 rpm), and nothing is read from them.

**Small hops.** Where the surface is convex and not a built takeoff (a roller crest, a knuckle), the point would leave the ground when \`N\` falls to zero. Before letting it, the model flies the hop; if the point would rise less than \`(rider's pumping stroke) × (0.5 + 0.5·pump)\` above the ground, the rider's legs are taken to follow the ground and the wheels stay down. On a roller feature the rider also holds the bike down: each end of it is pushed down the back of every crest with the arms and the legs (7.2), so there the point is kept on the ground until following the crest would take more than 3.5 g on top of gravity. That figure is fitted to the full model, whose rider keeps both wheels on the pump-track preset's rollers (0.5 m high, 4.2 m apart) at 28 km/h and is in the air for 0.4 s of the section at 32 km/h; before it, the fast model reported the bike leaving the ground there from 24 km/h.

## 5. Takeoff in the fast model

### 5.1 Where and in what direction

The point leaves the ground where \`g cos θ + v² κ̄ < 0\`, or at a vertical face. It rides on to the sharpest point of the edge. If the slope drops by more than 0.035 rad across one grid cell there, the edge is sharp (a lip or the edge of a drop) and the rest of this section applies; otherwise it leaves along the surface.

A bike is a wheelbase long. As it leaves a lip its direction is that of the line through its two contact points, which is the chord \`χ\` over the last wheelbase, not the lip angle. On a lip with at least a wheelbase of straight ramp the two are the same. On a lip that curves to its top edge the chord is lower: for an arc of radius \`R\`, \`χ = θ_lip − L/(2R)\` (3.6° for a 1.25 m wheelbase on a 10 m radius, 7° on 5 m).

### 5.2 The rear-wheel-only phase

From the moment the front wheel passes the edge until the rear wheel reaches it, the bike is supported by the rear wheel alone. For a rigid bike and rider with center of mass a distance \`b\` ahead of the rear contact and radius of gyration \`k\` in pitch, the rear contact force \`F\` must both carry weight and keep the rear contact on the surface while the body starts to pitch nose-down:

\`\`\`
m a_n = F − m g cos θ            (normal to the ramp)
m k² α = −F b                    (pitch, nose-up positive)
a_n = α b                        (rear contact stays on the ramp)
⇒  F = σ · m g cos θ,   σ = k² / (k² + b²)
\`\`\`

With \`b ≈ 0.46 m\` and \`k² ≈ 0.21 m²\` for a standing rider on a mountain bike, \`σ ≈ 0.5\`: a rider who does nothing has half their weight carried and falls at half of gravity relative to the ramp line, while pitching nose-down at \`g b cos θ (1 − σ) / k² · t\`.

The fast model applies this over the time the rear wheel takes to cover a wheelbase, \`τ = L / v\`:

\`\`\`
launch point  = lip + (L/2)·(cos χ, sin χ) + d_n·n̂        n̂ = (−sin χ, cos χ)
v along χ:      v_t² = v_lip² − 2 g (L/2) sin χ
v normal to χ:  v_n = −(1 − s) g cos χ · τ  + v_move
d_n = ½ v_n τ
\`\`\`

\`s\` is the **share of weight carried**: 0.5 for the "does nothing" rider, 0.8 for the default rider who holds the bike level off the lip (weight back, bars forward). The value 0.8 was fitted to the full model, whose rider holds the bike's attitude with a torque limited to 300 N·m and cannot hold it completely.

**Pop and squash.** The rider's move on the takeoff (section 7.2) changes the speed normal to the ramp by

\`\`\`
v_move = move × A × S / v        A = 10.5 m/s² for a pop (move > 0), 13 m/s² for a squash (move < 0)
\`\`\`

with \`S\` the rider's stroke and \`v\` the speed at the lip. \`A\` was fitted to the full model on five presets (beginner and intermediate tabletop, pro-line double, step-down, drop to flat) at their set speeds with \`S = 0.25 m\`, where a full pop added 0.25 to 0.47 m/s and a full squash took away 0.32 to 0.52 m/s. The product \`v_move × v\` was the steadier quantity across them (2.2 to 3.2 for a pop, 2.8 to 3.5 for a squash), hence the \`1/v\`: the faster the bike, the less time the stroke has to act before the rear wheel leaves. The fit is only a starting point: the full-model runs behind the correction in section 5.4 are made with the same move, so the corrected window carries the full model's answer.

### 5.3 Rolling off nose-first

The nose-down rotation picked up in the rear-wheel-only phase is estimated as \`α = 21.5·(1 − s)·cos χ\` rad/s² (21.5 = \`g b / k²\`) acting for \`τ\`, giving attitude \`½ατ²\` and rate \`ατ\` as the rear wheel leaves. In the air the rider can take back up to \`½·6.7·T²\` (6.7 rad/s² is 300 N·m on about 45 kg·m²). If more than 25° of nose-down attitude is left at touchdown, the landing is put in the **nose-dives** zone. This is what sets the slow end of a drop's window. It is a rigid-body estimate with a stated rider budget, not a prediction of what a particular rider can save.

### 5.4 Correction from the full model

At each designed takeoff the fast model adds kinetic energy \`½[(v_e + δ)² − v_e²]\`, where \`v_e\` is the entry speed and \`δ(v_e)\` is the speed shift measured against the full model (section 9.3). Without full-model runs \`δ = 0\`.

## 6. Flight and landing

### 6.1 Flight

\`\`\`
dv_x/dt = −k_d |v| v_x
dv_z/dt = −g − k_d |v| v_z
\`\`\`

integrated with fixed-step fourth-order Runge–Kutta at 1/400 s. With \`k_d = 0\` RK4 is exact for this system. Hips are flown in three dimensions over the riding line as seen from above, with a midpoint (second-order) step; the rider takes off heading half the hip angle toward the landing.

### 6.2 Landing point

The point lands where its path first meets the surface; the crossing inside the last step is found by linear interpolation. Because the point stands for the middle of the bike at ground level, this is the classical construction of the ski-jump literature: the center of mass is taken to be the same height above the surface at takeoff and landing.

### 6.3 Equivalent fall height

Equivalent fall height (EFH) is the height of a vertical drop onto level ground that gives the same speed into the surface:

\`\`\`
EFH = v⊥² / (2g),      v⊥ = v_x sin θ_s − v_z cos θ_s      (θ_s = slope of the surface, positive uphill)
\`\`\`

This is the definition of Hubbard (2009) and Levy, Hubbard, McNeil & Swedberg (2015, Eq. 5). For a drag-free point their closed form for EFH at horizontal distance \`x\` from a takeoff at angle \`θ_T\` onto a surface \`y_L(x)\` is (Levy et al. 2015, Eq. 10; origin at the takeoff):

\`\`\`
h(x) = [ x² / (4 (x tan θ_T − y_L) cos² θ_T) − y_L ] · sin²[ atan(2 y_L / x − tan θ_T) − atan(y_L') ]
\`\`\`

Bike Jump Lab's simulation is checked against this and against Swedberg's (2010, Eq. 2.36) flat-table form \`h = y_t + x² tan² θ_0 / (4 (x tan θ_0 + y_t))\`.

**One departure from the point definition.** A bike is a wheelbase long and its wheels can meet different slopes: rear wheel on the table, front wheel over the knuckle. Bike Jump Lab evaluates EFH with the same velocity against the surface under the middle of the bike (slope averaged over 0.5 m) and under each wheel (\`x ± L/2\`, averaged over 0.3 m) and reports the **largest** of the three. On a uniform slope all three are equal and the published definition is recovered. On a knuckle or at the end of a landing the value is higher than the point definition gives, which is the direction a rider would expect.

The velocity component along the surface is kept after landing; the component into it is lost.

**Thresholds.** Defaults: gentle up to 0.5 m, hard above 1.5 m. Sources:

- 1.5 m: "the US Terrain Park Council recommends that the EFH for any jump landing surface be less than 1.5 m", based on how much an athletic adult can absorb in the legs (Levy et al. 2015, section 2.1). Petrone et al. (2017) note that smaller values can still injure a rider who lands badly and recommend "substantially smaller" designs.
- 0.5 m: "An EFH of h = 0.5 m corresponds to a relatively gentle landing surface" (Petrone et al. 2017); it is also the recommended value in the \`skijumpdesign\` software (Moore & Hubbard 2018).

Both come from snow sports, where the rider lands on their own legs. No equivalent has been published for bikes, where tires and suspension take part of the landing. They are editable, and they are comparison lines, not safety limits. They are given for the usual trail bike; for another bike both are multiplied by the landing height it takes next to that one (section 7.5, an estimate).

EFH says nothing about attitude at touchdown, about a wheel hitting an edge, or about the speed carried along the ground afterward. That is why the window also uses where the wheels land, and why results show attitude and landing loads beside it.

### 6.4 Landing zones

With \`x_m\` the middle of the bike at touchdown and \`L\` the wheelbase:

| Zone | Condition |
|---|---|
| Cannot get up the lip | Kinetic energy runs out before the middle of the bike is over the edge |
| Rolls over | Never leaves the ground |
| Short / on the table | \`x_m\` before the start of the knuckle |
| Into the gap | \`x_m\` over an open gap |
| Cases the knuckle | Rear wheel (\`x_m − L/2\`) before the start of the knuckle, middle past it |
| Nose-dives | Section 5.3, or in the full model more than 25° nose-down of the surface at touchdown |
| Lands on the landing | Rear wheel past the start of the knuckle and \`x_m\` before the end of the landing (section 2.3) |
| Overshoots | \`x_m\` past the end of the landing |

## 7. The full model

### 7.1 What it is

\`runFeature\` rides one feature with the multibody bike and rider of Suspension Lab, unchanged: 11 degrees of freedom (frame position and pitch, rear suspension, fork, two wheel rotations, crank, rider upper body position and pitch), radial-element tires, air or coil springs, dampers, friction, a rider on spring-damper arms and legs, fixed-step RK4 at 4 kHz. Bike Jump Lab supplies the ground and the scripted rider inputs.

- **Ground**: the line's own 10 mm grid, resampled to the model's 2 mm grid, continued on its end slopes beyond both ends. Friction coefficient from the surface table, times the share each tire's casing gets of it (7.5).
- **Rolling resistance and drag**: the same \`Crr\` and \`CdA\` as the fast model, applied by the bike model, with each tire's own part added to \`Crr\` (7.5).
- **Start**: the bike is settled at rest on level ground (isothermal springs, as in Suspension Lab), then placed parallel to the ground under its wheels a distance \`max(4 m, 0.6 s × speed) + L\` before the entry station. Its speed there is set from an energy balance with the same losses, \`v_s² = v_e² + 2g(z_e − z_s) + 2·lead·(Crr g cos θ + k_d v_e²)\`, so that it arrives at the entry station at the speed asked for. The speed actually reached is reported; a test holds it within 1 %.

### 7.2 The scripted rider

Pop, squash and pump are **movements of the body on the legs**, each a share of the rider's stroke \`S\` (set under Rider, 0.25 m by default). A movement \`d\` is applied as a leg force \`k_leg · d\`, with \`k_leg\` the leg stiffness of the Suspension Lab rider (1.8 Hz on the rider's upper-body mass). That shifts the length the legs hold by \`d\`; how the body, bike and suspension then move comes out of the model. The total is kept within \`±S/2\`.

- **Pop** (\`move > 0\`): the body sinks by \`move · S/2\` as the bike comes up the takeoff, then rises to \`+move · S/2\`. **Squash** (\`move < 0\`) is the mirror image: stand tall, then fold as the lip comes up. The main stroke takes 0.25 s (its length along the ground is \`0.25 s × entry speed\`, at least 0.8 m and at most the length of the takeoff). It ends when the rear axle is 0.8 of a wheelbase short of the lip for a pop and 0.4 for a squash. Those lead distances are the timing that gave the largest effect in the full model on five presets: a pop that ends later pushes while only the rear wheel is on the lip, which tips the bike forward instead of lifting it. The wind-up the other way is spread over 1.5 stroke lengths before the main stroke. **Timing** shifts the whole move along the line. In the air the legs return to the middle of their travel over the first 60 % of the predicted flight.
- **Pump**: the body moves toward the center of the curve while the curve loads it, by the same rule as the fast model (section 4): \`dh = pump · S · κ̄ · v · dt / (π/6)\`, kept within \`±pump · S/2\`, relaxing to zero in the air.
- **Rollers**: on a roller feature the rider also lets the bike come up and go down under the body. The wanted leg length is minus the height of the ground under the middle of the bike (the mean of the heights under the two wheels) above its own average over one roller spacing, up to \`(S/2)·(0.5 + 0.5·pump)\` each way, an allowance of its own on top of the stroke that pop, squash and pump share. Left to their 1.8 Hz spring the legs would bounce at the rate rollers come at (the bike used to leave the ground over the start-ramp preset's rollers and arrive at its first tabletop at 25 km/h where the fast model said 31). So on rollers the legs are worked instead: the force along them is what they carry standing still plus a correction toward the wanted length (5 Hz, damping ratio 0.7), kept between zero (legs cannot pull the bike up) and three times what they carry standing still. The following fades in and out over the first and last 1.5 m of the feature.
- **The stance on rollers.** Rollers are ridden standing tall with a flat back, the legs and the arms doing the moving. Coming onto a roller feature the rider takes 0.3 s to rise 0.10 m from the neutral stance and to hinge forward at the hips by 0.24 rad (14°), which puts the back about 26° above level. From there the hips and back hold the torso at that angle to the ground's own grade (the slope of the ground averaged over one roller spacing), not to the bike: a torque about the hips toward that angle (4 Hz, damping ratio 0.7, at most 180 N·m), reacted on the frame. The limit matters: with 260 N·m the reaction lifted the front wheel over crests (about 1 s in all on the pump-track preset); with 150 N·m the chest falls forward in the hollows. The body then stays level while the bike rises, falls and pitches under it; the legs take up the height of the pedals and the arms the height of the bars. For the arms to do that they stop holding the shoulders to one place on the bike: along their length they carry what they carry standing still, across it nothing. The hips are held over the pedals instead, fore and aft, twelve times more stiffly than in the relaxed stance, and they stay part of the way plumb as the bike pitches: 0.25 of the bike's pitch away from the grade is taken out of the line of the legs. Leg length on rollers is kept between 0.015 m and 0.18 m longer than neutral at low speed (more travel at speed, next item), which keeps the hips at least 0.13 m above the saddle and the knees bent (the drawn front knee opens to 134° at most, and folds to about 94°). On the pump-track preset the hips move between 0.71 and 0.88 m above the pedals (the dropped saddle's top is at 0.57 m), the distance from shoulder to bar between 0.26 and 0.48 m, and the back between 17° and 31° above level (20° to 30° for nine tenths of the time: it tips forward a little in each hollow, where the load is highest). Before this stance the model rider's chest fell onto the bars over each crest (shoulder to bar down to 0.03 m) and the hips came down to saddle height.
- **Rollers at speed.** Three things change with speed, all phased in smoothly between 18 and 32 km/h. (1) The legs get more travel: up to 0.085 m more fold over a crest and 0.025 m more reach into a hollow, so leg length runs from 0.07 m shorter to 0.205 m longer than neutral, and the ends of that range are approached softly (a tanh limit) instead of being hit. Below 18 km/h the legs take up 0.75 of each roller and the body rides the rest, which is the calmer movement a slow pump track gets; at speed they take up all of it. (2) The arms work the bars: a torque on the bike's pitch toward the angle of the line through the ground under its two wheels (10 rad/s on 25 kg·m², critically damped, at most 300 N·m, the strength the model rider turns the bike with in the air). Without it the front wheel floats off the back of each crest from about 24 km/h; with it both wheels stay down on the pump-track preset at 28 km/h (0 s in the air; 0.8 s without it) and the chest no longer comes down onto the bars (back at most 33° from its rest angle; 48° without it). At 32 km/h and above the bike still leaves the ground there, and the fast model says so too (4). (3) The pumping movement of the body is drawn at 0.6 of the stroke. The speed pumping gives is unchanged, since it is applied as a force from the fast model's figure (below), not earned by the movement.
- **Why 0.25 plumb.** With the hips held fully plumb over the pedals the legs themselves drive the bike down each back side, and the model leaves the pump-track preset at 27 km/h where the fast model says 17.5: the legs' own pumping on top of the pumping the fast model already credits (next item). With the hips square to the bike it left at 14 km/h. (Both figures were measured with a slightly taller first version of the stance.) The share 0.25 is the one at which the two models agree on all three roller presets; it is a fit, not a measurement of how riders stand.
- **What pumping gives.** The model rider is one body on one pair of legs. A person pumps the front wheel and then the rear, with arms and legs; this rider cannot, and when its legs make the pumping movement over the pump-track preset they do about 4 J per kg of work of which under 1 J/kg arrives as speed (the rest goes into the fork, the shock and the tires). So the speed pumping gives is not left to come out of the movement. The work the fast model credits to the movement, \`m v² κ dh\` (section 4), is applied to the bike and rider as a force along the direction of travel, shared by mass, while the legs make the movement. The full model's pumping gain is therefore the fast model's upper bound, less what the full model loses on the way. On the three presets with rollers the two models then leave the rollers within 0.4 km/h of each other (17.5 against 17.7 km/h on the pump track, 30.3 against 29.9 on the start-ramp line, 29.1 against 29.0 on the bike park line); on the pump track with the pump share set to 0.4 they are 0.9 km/h apart (11.3 against 12.2) and with no pumping 1.2 km/h apart (6.4 against 7.6) (\`pump.test.ts\`). The rider rides through the rollers with the wheels on the ground: on the three presets neither wheel leaves it, except the front for 0.05 s in all on the start-ramp line (before the roller stance the front wheel was off for 2.2 s in all over the pump track's five rollers). With pumping turned off on the start-ramp line's rollers, which are ridden at 27 km/h, the wheels also stay down but the hips' torque is at its limit for 44 % of the time and the chest sags to near level.
- **Together**: the movements add and the sum is clipped at \`±S/2\`. Pumping stands the rider up in the transition, which is the wind-up of a squash and the opposite of the wind-up of a pop, so pump adds to a squash and takes away from a pop.

At the presets' set speeds with \`S = 0.25 m\`, a full pop lengthens the flight by 0.4 m (pro-line double, 9.0 m) to 1.1 m (beginner tabletop, 3.3 m) and a full squash shortens it by 0.2 m to 2.4 m; on the beginner tabletop a full squash keeps the wheels on the ground over the lip. These are for one fixed way of moving. A person also uses arms and hips and times the move to the jump, so treat the size as rough.

- **Holding the bike level off the lip** (active technique only): from the moment the front wheel is past the lip and off the ground until the rear wheel leaves, a torque on the frame holds the pitch it had when the front wheel left. It is a critically damped controller (8 rad/s on 25 kg·m²) limited to 300 N·m.
- **In the air**: the same limited torque steers the frame toward the slope of the ground where a ballistic flight from the takeoff state would come down (the rider "spots the landing"), reaching it half way through the predicted flight.

Both torques are external: they stand in for a rider moving their body, which a passive spring-mass rider cannot do. They are the same for every design and every bike, and they are limited, so a lip that kicks hard is not hidden: the results report how much of the limit was needed.

### 7.3 What is read from a run

- **Entry**: the middle of the bike passes the entry station.
- **Takeoff**: the first instant both tires carry no force once the rear axle is within 0.1 m of the lip. The **takeoff vector** is the velocity of the combined center of mass of bike and rider then; its angle is \`atan(v_z / v_x)\`.
- **Load and travel on the lip**: largest rider acceleration (what an accelerometer on the rider's body would read) and deepest travel between entry and takeoff.
- **Landing**: the first instant either tire carries force again, at least 0.04 s after takeoff. Position is the midpoint of the two axles. EFH is computed as in 6.3 from the center-of-mass velocity one step before. Which wheel touched first counts as "both" if they are within 15 ms.
- **Landing loads**: peak rider acceleration, deepest travel, bottom-outs (stroke reaches the hard stop) and rim strikes after landing, from Suspension Lab's own metric code.
- **Buck risk**: the takeoff pitch rate \`ω\`, and where the bike would be at touchdown if that rate simply continued: \`drift = pitch_takeoff + ω·T − (landing slope)\`. Only nose-down drift counts as being bucked: under 10° low, 10° to 25° moderate, over 25° high. Arriving nose-high is the ordinary case, since every jump needs the rider to bring the front down to meet the landing. The bands are a rule of thumb, not a published scale.
- **Crash**: the run stops if the bike lies more than 0.9 rad off the ground between its wheels with both down, passes 1.5 rad of pitch with a wheel down, or its bottom bracket reaches the ground.

### 7.4 What the rider being passive means

The model rider is a sprung mass. It is pressed down by the lip and extends in the air, where a skilled rider does the reverse. Two consequences, both visible in results:

- The wheels meet the ground earlier than a point flying from the lip would, so the full model lands shorter than the fast model by 0.5 to 2 m. The correction in section 9.3 moves the window accordingly, typically by 1 to 7 km/h. A rider who pops flies further and one who squashes lands shorter; set the takeoff move on the feature to see by how much.
- Peak g and travel at landing are for a rider who does not absorb. They are for comparing designs and bikes under an identical rider, and are labeled that way.

### 7.5 How the bikes differ

The usual trail bike (160 mm, 440 mm chainstays) is the measure: every factor below is exactly 1 for it, and a test holds its ride to the last digit. Travel, geometry, weight, springs, damping, tires and gears of any other bike act through the bike model itself. What the model has no part for comes from factors worked out from the design. **Their directions follow from the bike; their sizes are estimates.**

| What | Where it acts | Usual bike | Downhill | Enduro | All-mountain | Cross-country |
|---|---|---|---|---|---|---|
| Power to the wheel | ride by hand, and pedaling in the fast model | 1 | 0.92 | 0.99 | 1.02 | 1.06 |
| Brakes, as far as the tires hold | ride by hand | 1 | 1.10 | 1.05 | 1 | 0.88 |
| Drag area | both models | 1 | 1.02 | 1.01 | 1.00 | 0.96 |
| Landing thresholds and the crash limits by EFH | windows, verdicts, colors, ride by hand | 1 | 1.27 | 1.06 | 0.94 | 0.75 |
| How far nose-down is over the bars (38°) | ride by hand | 1 | 1.13 | 1.03 | 0.97 | 0.87 |
| How fast the rider's weight moves, and pitch in the air | ride by hand | 1 | 0.81 | 0.96 | 1.10 | 1.35 |
| Push of a hop | ride by hand | 1 | 0.97 | 1.00 | 1.01 | 1.05 |
| Height the front is held at in a manual | ride by hand | 1 | 0.89 | 1.02 | 1.06 | 1.18 |
| Loss on rollers | fast model | 1 | 0.91 | 0.98 | 1.03 | 1.12 |
| Gain from pumping | both models | 1 | 0.92 | 0.98 | 1.02 | 1.08 |

- **Tires.** Each casing adds its own part to the ground's rolling resistance and takes its own share of the ground's grip. In the full model each wheel does this for itself. The fast model and the berm limits use the mean of the two, so nothing is counted twice.
- **Hop:** \`sqrt(usual mass / mass) × (1 − 0.1 (landing − 1))\`, masses with the rider: the same work lifts a light bike faster, and long travel swallows part of the push. **Manual:** \`(usual moment / moment)^2.5\` kept between 0.8 and 1.25, with the weight of bike and rider about the rear axle, so short chainstays and a light bike help.
- **Rollers:** the loss of section 4 times \`landing^−0.4\`. The power was picked against the full model on ten sets of rollers (0.25 to 0.5 did best). Pumping gain: \`1 − 0.3 (landing − 1)\`.
- **Not in Jump Lab.** Nothing here steers, so how quickly a bike turns or leans plays no part, and there are no rocks to be thrown by.

Measured on the ride by hand, 80 kg rider:

| | Usual bike | Downhill | Enduro | All-mountain | Cross-country |
|---|---|---|---|---|---|
| Pedaling from 1 m/s to 25 km/h | 6.2 s | 8.2 s | 6.6 s | 5.9 s | 5.1 s |
| Speed held up an 8 % climb | 18.6 km/h | 16.3 | 17.9 | 19.0 | 20.8 |
| Stopping from 35 km/h, hardpack | 9.7 m | 9.0 | 9.3 | 9.7 | 10.7 |
| Hop, tapped | 20 cm | 16 | 19 | 22 | 27 |
| Highest drop to flat ridden away from | 2.4 m | 3.0 | 2.5 | 2.2 | 1.8 |
| Drop of 1 m to flat, peak at the rider | 5.9 g | 5.4 | 5.9 | 6.0 | 6.0 |

**Picking a bike.** The button with the bike's name, under Setup on Design and on the picture on Line, opens the bike garage: the trail bike, the four ready ones, any sent from Bike Lab and the bikes saved in My Garage. A saved bike whose suspension does not work is left out, with the reason under the button. Whatever is picked is the bike everywhere: windows, line, build sheet, replay and the ride by hand. The rider stays as set. The plain suspension layouts are under Setup, in "Plain layout". Compare puts up to five bikes on the same jump, each at its own ideal speed. The bars in the garage ("Climbs", "Big landings" and the rest) compare each bike with the trail bike, from the same factors as above. How far apart they are is chosen to be easy to see, and their sizes are estimates.

## 8. Berms

Point mass on a surface banked at angle \`β\`, turning on radius \`R\` at speed \`v\`, with \`a = v²/R\`:

\`\`\`
load normal to the surface    N/m = g cos β + a sin β
force along the bank          F/m = a cos β − g sin β       (positive: the tire must hold the bike from sliding outward)
grip needed                   |F| / N
no-grip (neutral) speed       v² = g R tan β
slides down below             v² = g R (tan β − μ) / (1 + μ tan β)     if tan β > μ, otherwise no minimum
slides out above              v² = g R (tan β + μ) / (1 − μ tan β)     if μ tan β < 1, otherwise no maximum
over the top above            the same with β + (extra bank in the top lip)
lean from vertical            atan(a / g)
load in the bike's plane      sqrt(1 + (a/g)²)
\`\`\`

These are evaluated at the entry, apex and exit with the bank angle and the speed the fast model has there. The berm's window is the overlap of the three; the station that sets each end is named. If no bank is steeper than the friction angle \`atan μ\` there is no minimum speed, and the app says so instead of inventing one.

Suspension travel in the berm comes from Suspension Lab's compression test in its berm setting: gravity scaled up in the plane of the leaned bike to the load factor of the turn, held, and released.

## 9. The speed window

### 9.1 Sweep

The fast model is run from the entry station (the ground is followed to just past the lip, then the flight to wherever it lands) at speeds from 1 m/s in steps of 0.1 m/s (0.3 m/s while a handle is being dragged) until the rider has been overshooting for 3 m/s, or 22 m/s. Each speed gives a zone (6.4), a landing point and an EFH. Boundaries between zones are refined by bisection (12 halvings).

### 9.2 What is reported

- **Lands on the landing**: the widest run of speeds in the landing zone.
- **Usable window**: the longest stretch inside it with EFH at or below the hard threshold.
- **Gentle window**: the longest stretch with EFH at or below the gentle threshold.
- **Ideal speed**: the speed with the lowest EFH among those that leave at least 30 % of the usable window as room for error on each side.
- **Forgiveness**: the width of the usable window, in speed and as a percentage of the ideal speed.
- **Threshold marks**: every speed at which EFH crosses a threshold.
- A landing with no far end (a drop to flat) has no upper limit; the bar stops at 14 m/s and no forgiveness figure is given.

### 9.3 Correcting the fast model with the full model

Once an edit has rested for 0.35 s:

1. From the current window take three speeds: 0.6 m/s below its slow end, the ideal, and 0.6 m/s above its fast end.
2. Run the full model at each.
3. For each run, find the entry speed \`u\` at which the uncorrected fast model lands at the same point. The speed shift there is \`δ = u − v\` (limited to ±2.5 m/s). The EFH scale is the ratio of the full model's EFH to the fast model's at \`u\`, limited to 0.5 to 2.
4. \`δ\` and the scale are interpolated linearly in speed between the runs and held constant beyond them. The window is recomputed with them.
5. Repeat from step 1, up to three rounds, until the three speeds move by less than 0.12 m/s. All runs made so far take part in each correction.

The three runs of the last round are the three riders shown ("too slow", "ideal", "too fast"). A test requires the corrected fast model to land within 0.4 m of each of them. Between and beyond the three speeds the window rests on the fast model's shape; this is listed as a limitation.

While dragging, the previous correction stays applied and the bar says the quick model is in use.

## 10. Lines

The line is ridden once with the fast model from its start, with corrections applied at each takeoff, rider inputs on each run-in, and speed carried through landings (6.3). Each feature is then judged at the speed carried into it: jumps and drops by the zone and EFH of that flight, berms by section 8, rollers by whether the bike leaves the ground (after section 4's allowance for small hops). Full-model runs are made per feature, at that feature's three speeds; for these verdicts the line is not run through the full model in one piece ("Ride it", below, is the one place it is).

**Replay of the whole line.** The Line page's replay is made of one more full-model run per feature, each entering its feature at the speed the fast model carries into it and riding on to the entry of the next feature. Neighboring runs therefore overlap on the ground between features, and the replay switches from one to the next at a station in that overlap (the start of the next feature, or 2 m past the landing if that is later), where both are rolling on the same ground. Position is continuous there. Speed would not be, because the full model leaves a feature at a slightly different speed from the fast model (a few percent after a jump; more over rollers, which only the fast model pumps). So the end of each leg is replayed a little faster or slower: the playback rate eases from 1 to (speed at the start of the next leg) / (speed at the end of this leg), over the ground after the landing, or over the whole leg where there is no landing. That changes timing only; every pose shown is one the bike model produced. The replay is a picture of the ride, and the verdicts and the speed chart remain the fast model's. If a run crashes or stops before the next feature, the replay ends there.

A drop-in always starts at zero speed. On lines without a drop-in, "speed at feature 1" uses bisection to find the starting speed needed to reach the chosen entry speed.

**Riding the line by hand.** "Ride it" on the Line page is one continuous run of the full model (section 7) over the whole line, stepped in real time at the same 1/4000 s step, with the rider's inputs taken from a keyboard or a standard controller. It starts where the line's own ride starts and at the same speed. The ground is the line's profile, continued on its end slopes. The bike is the one on the page, coasting with the chain disconnected, exactly as in the scripted runs. With no key pressed it is the scripted rider with no pop: on the standard tabletop at 9.5 m/s the takeoff speed agrees to better than 1 % and the landing point to 15 cm (\`ride.test.ts\`). The rider still pumps features that have a pump set, and still holds the bike's attitude between the wheels leaving a lip, by the rules of 7.2.

- *Space* moves the body on the legs, the same input as pop and squash. Held, the legs fold at a rate that reaches half the rider's stroke in 0.28 s. Let go on the ground, they extend by as much as they were folded, at the pop's rate (the full stroke in 0.25 s), hold for 0.18 s or until the bike is in the air, then come back to the middle. Let go about a bike length before the lip this is the scripted pop; let go at the lip it arrives too late and the jump goes shorter than coasting, as in 7.2. Kept held through the lip it is a squash.
- *W* on the ground turns the cranks: 550 W, capped at 110 N·m at the crank, through the bike's own chain and gears (the gear is chosen to keep the cadence between about 55 and 115 rpm). The chain is connected only while pedaling.
- *S* on the ground is both brakes at 0.5 g of braking torque split 70/30 front to rear; *Shift* is the rear brake alone at 0.45 g, which is more than the rear tire can hold, so it skids.
- Under braking the rider's weight goes back by itself (\`backFor\` in \`grab.ts\`, \`brakeStance\` in \`ride.ts\`). It starts at 0.15 g of braking and is all there at 0.55 g, where the hips have gone 0.4 rad round over the pedals; it moves with a time constant of 0.12 s and comes forward again the same way. It adds to the stick up to the stick's own limit, a rider who pushes forward gets none of it, and ground with a friction coefficient under 0.75 gets less, down to none at 0.45, where the front tire needs the weight. The front brake is also let go as far as it takes to pull with 0.9 of what lifts the back wheel, so both brakes never throw the rider: tried on five bikes, on hardpack, loose ground and ground with more grip, down slopes of 0 to 35 degrees, with these brakes and with brakes 1.3 times as strong (\`flip.test.ts\`). Without it, brakes 1.3 times as strong threw the downhill and enduro bikes on the steepest slopes. These numbers are estimates chosen by feel. The automatic stop after the finish does not use any of it.
- *E*, *H* or pressing the right stick starts a bunny hop. The rider loads the legs for up to 0.48 s. Release starts a 0.1 s front lift. With rear support, an upward impulse targets 2.4 to 2.7 m/s relative to the slope, counting rebound already present. A short leveling torque brings up the rear. This is an assisted move in live rides only.
- Moving the right stick fore or aft shifts the hips and assists pitch about a supported wheel. Speed, drive, brakes, tire forces and mass distribution affect the lift. The right stick also trims pitch in flight. Sideways movement, bank-dependent lean and wheel steering affect the drawing on the fixed line. They leave the scripted run, speed windows and berm checks unchanged.
- In the air a new press of *W* or *S* puts 150 N·m on the frame, nose-down or nose-up, until the bike is turning at 8 rad/s. With neither held, the model rider's own correction toward the landing (7.2, up to 300 N·m) takes over, so a short touch is recovered. A long hold of *W* is not. A long hold of *S* is a backflip where there is air enough for one, and otherwise lifts the nose only so far that it can still be landed.
- **Backflips** (\`flip.ts\`; \`foresee\`, \`turnOver\` and \`spin\` in \`ride.ts\`). The stick held back in the air for 0.05 s, or on the lip with only the back wheel left on it, turns the rider all the way round if there is time for it; *S* pressed no more than 0.12 s before the lip counts too. Every 0.024 s the ride works out where, when and on what slope the center of mass will come down, and turns as fast as it takes to be level then and to keep both wheels clear of the knuckle on the way: 4 to 9 rad/s on most jumps, never more than 11. Let go before 100 degrees it comes back to level, after that it is finished. Held on, it goes round again only if there is 1.3 times the time the next turn needs. A stick held back for more than 1 s before is weight for a manual, and no flip. The turn is given to rider and bike together, about their shared center of mass. No rider can do that in the air, so it is a help and not physics. The flight path does not change. On landing, whole turns are taken off every angle, so a flip is judged like any other landing, and the display names it. Tried on five bikes over about 40 tabletops and 20 gaps, step-ups and step-downs with 0.75 to 2.3 s of air: from about 0.95 s on there is a flip, and it touches down within 15 degrees of level. The ones that fail are jumps ridden so slowly that the plain jump only just reaches the landing: pulling back on the lip costs a little height, and the flip cases the knuckle. In the picture rider and bike turn over as one beyond 40 degrees, and the rider's own view goes round with them (\`overOf\` in \`scene3d/flip.ts\`). All of these numbers are estimates chosen by feel (\`flip.test.ts\`).

Each flight is reported with the quantities of 7.3, read the same way: takeoff speed of the center of mass as the rear wheel leaves, air time, distance from the lip to the middle of the bike at first touch, EFH (6.3), landing zone (6.4), and the largest rider acceleration in the 0.35 s after touchdown. Next to them are the same numbers from the feature's ideal-speed run. Hops from somewhere other than a lip are reported if they last 0.25 s.

A crash is one of: touching down more than 38° nose-down or 60° nose-high of the surface, whole turns left out; landing in a gap; casing a landing with EFH over the danger limit; any landing with EFH over 1.5 times the danger limit (these limits are the bike's own, section 7.5); the bike lying more than 0.9 rad off the ground between its wheels, or past 1.5 rad with one wheel down (the scripted runs' own tests); the bottom bracket or the rider's body reaching the ground. At that instant the recorded values freeze. Two separate bodies continue under gravity, friction and contacts along the profile for the fall animation. This approximate motion has no effect on landing metrics. The next attempt starts at the top.

Ride it uses the full model continuously, so its speed can differ from the quick estimate on the Line page. This matters especially on very short ramps where the tires can span the entire slope. On the "Jump line from a start ramp" preset, the rider starts at rest, pumps over the rollers automatically (section 7.2), and can land both tabletops without pedaling. Holding or releasing Space on a roller gives the player control of the legs. The display shows the speed window of the next takeoff so the rider can pedal or brake to it.

**Hips.** Crossing a landing's fall line at angle \`δ\` makes the slope along the direction of travel \`atan(tan α · cos δ)\`, flatter than the landing angle \`α\`. EFH uses the true three-dimensional normal velocity, \`v · n\` with \`n = (−sin θ cos ψ, −sin θ sin ψ, cos θ)\` for surface slope \`θ\` and landing heading \`ψ\`.

## 11. Build sheet

- **Lip template**: height of the takeoff above its lowest point every 10 cm (4 in when imperial units are on) along the ground from that point to the lip, with the surface angle at each station. Read from the simulation grid, so good to a few millimeters.
- **Landing profile**: the same from the knuckle to the end of the straight landing, relative to the knuckle.
- **Dirt in place**: slices across the line every 50 mm. Where the surface is \`d\` above the native ground the slice is a trapezoid with a top as wide as the riding surface \`w\` and sides at the side-slope angle \`φ\`: area \`d (w + d cot φ)\`. Where it is below, the cut is \`|d|·w\`. Differences under 30 mm are ignored.
- **Native ground**: under a jump, the hill's own slope from the start to the knuckle and then a straight line to the end of the runout. Under a drop, the ledge is part of the native ground. With an imported profile, the imported ground. Wherever the built shape would sit below that line (a long or steep landing, a step-down, a takeoff let into the slope), the ground is taken to follow the shape down: the hillside falls away with it and nothing is counted as dug out. The 3D view and the side view draw the hill that way, and the build sheet says by how much. Only an imported profile is ground as it is, so only there is digging drawn and measured.
- **Berm wall**: a wedge under the banked surface, height \`wall height × (bank / largest bank)\`, run \`height / tan(bank)\`, with a back slope at the side-slope angle, swept along the arc at the radius of its center.
- **Loose dirt** = dirt in place × the loose-per-packed factor (default 1.25). **Footprint**: length and greatest width including side slopes, and the ground covered.
- Defaults: side slopes 40°, factor 1.25. Both editable. A wheelbarrow load is taken as 0.08 m³.

## 12. Presets and scenes

The app no longer offers the presets as lines to open: it starts on the intermediate tabletop, and everything else is built from there. What the picker in the header chooses is the **scene**, one of three settings for the 3D view (backyard dirt jumps, bike park, forest trail). A scene changes what stands around the trail and the light and the look of the dirt, and nothing else: the features, the hill and every number in the results stay as they were. The presets are still in the code, where the tests and the fits described in this document use them, and a link ending in \`?preset=<id>\` still opens one.

The eleven presets are archetypes, not copies of real features. Their sizes follow the ranges in the New Zealand Mountain Bike Trail Design Guidelines (Recreation Aotearoa 2025, "Rider expectations for jumps", p. 37): table length 1 to 4.5 m at Grade 3 and 1 to 7 m at Grade 4, ramp angle 10° to 25° and 10° to 30°, takeoff height up to 1.5 m and 2 m, gaps only from Grade 5; roller spacing about ten times roller height; berm banks up to 30° (Grade 3) and 40° (Grade 4). The same document gives example jump lengths that match \`v² sin 2θ / g\`; that table is reproduced in a test. Its Grade 4 example (a 4.7 m jump, 25° lip, 30 to 35 km/h) is close to the intermediate tabletop preset (4 m table, 25° lip, window about 34 to 37 km/h at the bottom of the takeoff).

Each preset's starting speed is its own ideal speed, and the two lines (five features on a hill; a drop-in, rollers and two tabletops from a standing start) are tuned so that every feature works at the speed carried into it; a test fails if that stops being true.

## 13. Riders' instincts, and where the model disagrees

| Instinct | What the model shows |
|---|---|
| Tight transitions buck you | Yes, with a condition. At the same speed and lip angle, a 0.4 m lip on a 2.5 m radius gives about 4.1 g on the lip and twice the nose-down pitch rate of a 0.8 m lip on a 4 m radius. The kick comes from the lip still curving where the bike leaves it. The same 2.5 m radius followed by 0.9 m of straight ramp gives a third of the pitch rate, though the g on the curve is higher still. Tight is fine if the lip has a straight top; short and still curving is what bucks |
| Knuckle cases hurt | Yes. With the rear wheel on the table and the front over the knuckle, EFH is above the sweet spot's, and in the full model riders who come up short take more g and use more rear travel than the gentlest clean landing |
| Drops to flat hit hard | Yes. EFH is the full drop height at any speed. A sloped landing takes a fraction of it at the right speed |
| Steeper landings are more forgiving | Partly. Steeper is gentler: at the ideal speed EFH falls as the landing steepens from 12° to 30°, and more of the window is gentle. **But** a steeper landing of the same length covers fewer speeds, because the ground falls away faster under it and each extra km/h carries the rider further along. And steeper than the flight path comes down stops helping. What makes a landing forgiving is being long and matched to the flight path, which gets steeper the further you fly. This agrees with the snow-sport research, which finds that straight tabletop landings do not limit EFH and that the surfaces that do are curved (Levy et al. 2015) |
| A sloped landing is always gentler than flat | No. Arrive too fast and the rider flies further down the slope, falling further before touching. The test shows EFH more than doubling 1.5 m/s past the window |
| Go slowly and roll it | For a drop, no: below a few m/s the front wheel falls while the rear is still on the deck and the bike arrives nose-first (section 5.3) |

## 14. Validation

All in \`packages/jump-physics/test\`; run with \`pnpm test\`.

| Claim | Test | Reference |
|---|---|---|
| Flight without drag | \`flight.test.ts\` | Closed-form range, time and apex; the published jump-length table |
| Flight with drag | \`flight.test.ts\` | \`v = v_t tanh(g t / v_t)\` and \`z = (v_t²/g) ln cosh(g t / v_t)\` for a vertical fall, to 1e-6; range lost to weak drag against first-order theory \`(4/3) k_d v² sin θ / g\`, within 8 %; half-step convergence under 1 mm |
| Ground speed | \`flight.test.ts\` | Exact energy conservation with no losses; the \`skijumpdesign\` sliding regression (20 m at −20°, friction 0.03, drag area 0.279 m², ρ 0.85) within 0.5 % (that code applies drag per axis and uses g = 9.81) |
| EFH | \`efh.test.ts\` | Swedberg (2010) Fig. 16 values from Eq. 2.36, and Fig. 18 values from Levy et al. (2015) Eq. 10, to 1 mm (the thesis shows them as plots; the numbers are computed from its printed equations and agree with the plotted end points); velocity definition against closed form to 1e-9; the fast model's own flights against the closed form within 2 %; drop to flat equals its height |
| Berm | \`berm.test.ts\` | Frictionless speed; friction limits against force balance; flat-turn limit \`sqrt(μ g R)\`; no upper limit when \`μ tan β ≥ 1\` |
| Landing dynamics vs Suspension Lab | \`dynamics.test.ts\` | Same bike: a Bike Jump Lab landing on flat ground against a Suspension Lab drop from the EFH measured here. Peak g within 20 %, rear travel within 12 points, fork within 8, at 0.6, 1.0 and 1.4 m. They are not the same event (forward speed, some pitch), so agreement is to tens of percent |
| Full model | \`dynamics.test.ts\` | Deterministic; entry speed within 1 %; half-step results within 1 %; takeoff below the lip angle on a curved lip; corrected fast model within 0.4 m of the full model |
| Instincts | \`instincts.test.ts\` | Section 13 |
| Geometry, build sheet, files | \`geometry.test.ts\` | Lip height and angle; curvature of arcs and spirals; landing fitted to ground; volume against a hand calculation; CSV and GPX import; rejection of damaged files |
| Bikes | \`bikes.test.ts\` | Clear gaps in the right order between the bikes; the usual bike's rides equal to the digit to those recorded before bikes were told apart |
| Every preset | \`presets.test.ts\` | Works at its carried speed; snapshot of window, flight, berm and volume numbers |

## 15. Integrators and determinism

- Fast model on the ground: one explicit energy step per 10 mm cell. Flight: RK4 at 2.5 ms. Full model: RK4 at 0.25 ms with Suspension Lab's friction splitting.
- All trigonometry in the physics uses Suspension Lab's own deterministic functions, so results do not depend on the browser's math library. No wall-clock time or random numbers enter any result.
- Convergence: halving the flight step moves a landing point by less than 1 mm; halving the full model's step moves takeoff speed, distance flown and peak landing g by less than 1 % (measured: under 0.1 %).
- Speed, measured on an M-series Mac with \`pnpm bench:jump\`: everything a drag recomputes (geometry, the quick window, the three flight paths and the line) takes 11 to 17 ms, so it keeps up with the pointer; a full-detail window takes about 20 ms; one full-model run takes 0.15 to 0.3 s. The five-feature preset line takes about 4.2 s of computing in all on one thread; the app spreads the full-model runs over workers.

## 16. Model limitations

- The ground is rigid and dry. It does not rut, give or wear.
- No wind.
- The rider is a sprung mass with scripted leg movements (pop, squash, pump: one fixed way of moving, section 7.2) and two limited external torques. Absolute landing g and travel are not predictions.
- The speed window is corrected at three speeds and interpolated between them.
- EFH thresholds are from snow sports.
- How much one bike differs from another in pedaling, braking, hopping and what it can land is partly set by judgment (section 7.5).
- The full bike model works in the side view. Berms are closed-form and point-mass; there is no tire side-force model.
- **Hips are switched off in the app.** The geometry, the three-dimensional flight and the "small hip" preset described here are still in the code and the tests, but the style is not offered until it is reworked. A saved line that already has a hip still opens.
- The nose-dive zone and the buck bands are rules of thumb with stated constants.
- Surface and drag values are estimates (section 3).
- Pumping is an upper bound. In the full model its gain in speed is the fast model's own figure applied as a force, not something the model rider's body produces (section 7.2); the loss on rollers in the fast model is a fit to the full model on two presets (section 4), and how far the model rider's hips stay plumb over the pedals on rollers is set so that the two models' speeds agree (section 7.2).
- The model rider does not gap from one roller to the next. A rider does it with a hop far bigger than this rider's stroke gives: left firm on its legs the model bike flies under 3 m off a 0.3 m roller at 50 km/h, not the 5 m to the next one.
- In the air the model rider aims to land with both wheels together and gets there late on short flights: on the intermediate tabletop it touches down rear wheel first, about 10° nose-high of the surface. Riders aim for the front wheel just first. Turning the model bike sooner raised the landing loads it reports (peak load 2.7 g to 4.2 g on that tabletop), which would move every landing verdict, so it has been left as it is.
- Dirt volume is geometry against an assumed native ground, and that ground is assumed to fall away under anything deeper than the hill's slope. A site that does not fall away there needs digging the build sheet does not count; import the ground profile to measure it.
- The sky and reflections in the 3D view are generated, not a photographed environment. Lean in berms is drawn for readability.
- "Ride it" has no steering or balance and its crashes are rules (section 10). It is the only single full-model run of a whole line; the Line page's verdicts are still made feature by feature.
- Not built: wallrides.

## 17. References

- Bertucci WM, Rogier S, Reiser RF (2013). Evaluation of aerodynamic and rolling resistances in mountain-bike field conditions. Journal of Sports Sciences 31(14):1606–1613. Read from the abstract.
- Hubbard M (2009). Safer ski jump landing surface design limits normal impact velocity. Journal of ASTM International 6(1). (Paywalled; cited through Levy et al. 2015 and Petrone et al. 2017, which restate its definition and equation.)
- Levy D, Hubbard M, McNeil JA, Swedberg A (2015). A design rationale for safer terrain park jumps that limit equivalent fall height. Sports Engineering 18:227–239. https://link.springer.com/article/10.1007/s12283-015-0182-6
- Maier T et al. (2018). Journal of Sports Sciences 36(2):156–161 (PubMed 28282753). Rolling resistance of nine 29-inch cross-country tires on a course of typical surfaces; read from the abstract.
- Maier T et al. (2019). Journal of Sports Sciences 37(7):833–838 (PubMed 30558492). Read from the abstract.
- Moore JK, Hubbard M (2018). skijumpdesign: A Ski Jump Design Tool for Specified Equivalent Fall Height. Journal of Open Source Software 3(28):818. https://github.com/moorepants/skijumpdesign
- Petrone N, Cognolato M, McNeil JA, Hubbard M (2017). Designing, building, measuring, and testing a constant equivalent fall height terrain park jump. Sports Engineering 20:283–292. https://link.springer.com/article/10.1007/s12283-017-0253-y
- Recreation Aotearoa (2025). New Zealand Mountain Bike Trail Design Guidelines. ISBN 978-1-7386253-4-5.
- Steyn WJvdM, Warnich J (2014). Comparison of tire rolling resistance for different mountain bike tire diameters and surface conditions. South African Journal for Research in Sport, Physical Education and Recreation 36(2):179–193.
- Swedberg AD (2010). Safer ski jumps: design of landing surfaces and clothoidal in-run transitions. MS thesis, Naval Postgraduate School.
- Wong JY (2008). Theory of Ground Vehicles, 4th ed. Wiley. Tables 1.1 and 1.2.

The 1.5 m threshold is often attributed to Minetti et al. (1998, Ergonomics 41(12):1771–1791). That paper's abstract gives safe landing heights of 1.6 to 2.0 m for sedentary subjects and does not state 1.5 m; the figure is cited here as the US Terrain Park Council recommendation reported by Levy et al. (2015).
`,l=t(),u=i(c),d=n(u).filter(e=>e.level===2);function f(){let e=(0,s.useRef)(null),[t,n]=(0,s.useState)(`limits`),i=(0,s.useMemo)(()=>[{id:`limits`,text:`Model limitations`},{id:`shortcuts`,text:`Keyboard shortcuts`},...d.map(e=>({id:`m-${e.id}`,text:e.text}))],[]);(0,s.useEffect)(()=>{let t=e.current;if(!t)return;let r=()=>{let e=t.getBoundingClientRect().top+90,r=i[0].id;for(let t of i){let n=document.getElementById(t.id);n&&n.getBoundingClientRect().top<=e&&(r=t.id)}n(r)};return t.addEventListener(`scroll`,r,{passive:!0}),()=>t.removeEventListener(`scroll`,r)},[i]);let c=e=>document.getElementById(e)?.scrollIntoView({block:`start`,behavior:`smooth`});return(0,l.jsxs)(`div`,{className:`methods`,ref:e,children:[(0,l.jsxs)(`nav`,{className:`methods-index`,"aria-label":`Sections`,children:[(0,l.jsx)(`div`,{className:`pbl-micro`,children:`On this page`}),i.map(e=>(0,l.jsx)(`button`,{type:`button`,"data-active":e.id===t,onClick:()=>c(e.id),children:e.text},e.id))]}),(0,l.jsxs)(`div`,{className:`methods-inner`,children:[(0,l.jsx)(`div`,{className:`pbl-micro`,children:`Model limitations`}),(0,l.jsx)(`h1`,{id:`limits`,children:`What Bike Jump Lab does and does not model`}),(0,l.jsx)(`dl`,{className:`limits`,children:o.map(([e,t])=>(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`dt`,{children:e}),(0,l.jsx)(`dd`,{children:t})]},e))}),(0,l.jsx)(`div`,{className:`pbl-micro`,style:{marginTop:40},children:`Reference`}),(0,l.jsx)(`h1`,{id:`shortcuts`,children:`Keyboard shortcuts`}),(0,l.jsx)(`dl`,{className:`keys`,children:a.map(([e,t])=>(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`dt`,{className:`pbl-mono`,children:e}),(0,l.jsx)(`dd`,{children:t})]},e))}),(0,l.jsx)(`div`,{className:`pbl-micro`,style:{marginTop:40},children:`Methods`}),(0,l.jsx)(`article`,{className:`md`,children:(0,l.jsx)(r,{blocks:u,idPrefix:`m-`})})]})]})}export{f as MethodsStage};