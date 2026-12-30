import{n as e,t}from"./jsx-runtime-C3cWAN_r.js";import{n,t as r}from"./limits-CV3qxxLl.js";var i=e(),a=`# Suspension Lab: Methods

How every number in Suspension Lab is calculated: kinematics, the dynamic model, the ten tests, the strength of the frame, whether a bike can be built, what the 3D view shows, and how comparisons, sweeps and exports are produced. Equations are written so they can be checked by hand.

If you find an error, the code that implements each section is named next to it.

## 1. Scope and conventions

**Planar model.** Everything is computed in the vertical plane through the bike's centreline (the side view). All parts are rigid. Pivots are ideal pins with no play or friction.

**Coordinates.** Origin at the bottom bracket (BB) axis. +x points toward the front wheel, +y points up. Coordinates are defined with both suspensions fully extended and the bike standing on level ground, so at full extension the x-axis is parallel to the ground. This matches how geometry charts are published.

**Units.** Kinematics work in millimetres, degrees (radians internally), newtons, N/mm and bar. The dynamic model works in SI units (metres, kilograms, seconds, newtons, radians). Displayed values can be switched to imperial; stored values do not change.

**Angles** are positive counter-clockwise. The bike faces +x, so a rear wheel rolling forward rotates clockwise (negative).

**Notation.** \`J(v)\` rotates a vector 90° counter-clockwise: \`J(x, y) = (-y, x)\`. A prime (′) means a derivative with respect to vertical wheel travel \`z\`, so \`A′\` is how far the axle moves per millimetre of travel.

**Deterministic arithmetic.** The physics package uses its own \`sin\`, \`cos\`, \`atan\`, \`exp\`, \`log\` and \`pow\` built from \`+ - * /\` and \`sqrt\`, which the JavaScript standard requires to be correctly rounded on every engine. The platform's \`Math.sin\` etc. are not used, because they are allowed to differ between browsers. Kernels follow the fdlibm polynomial forms and agree with the platform functions to within 4e-16 on the tested ranges. For the same reason squares are written as products (\`x * x\`, never \`x ** 2\`) and lengths as \`sqrt(x·x + y·y)\` (never \`Math.hypot\`). *(Code: \`math/dmath.ts\`)*

## 2. Linkage model

A linkage is a set of rigid bodies and a list of points. *(Code: \`schema/design.ts\`, \`kinematics/solver.ts\`)*

- The **front triangle** is the fixed body (\`frame\`).
- Every other part (swingarm, chainstay, seatstay, rocker, link) is a moving body.
- A **point** lists the bodies it belongs to. A point on one body is an attachment (rear axle, shock eye). A point on two or more bodies is a pin joint connecting them.
- Roles pick out the rear axle point, the two shock eyes, and the body that carries the brake caliper.

No layout is special-cased. The eight templates are just different point lists.

### 2.1 Mobility check

For a planar mechanism with only pin joints,

\`\`\`
M = 3 · (moving bodies) − 2 · (pin joints)
\`\`\`

A point shared by \`k\` bodies counts as \`k − 1\` joints. The linkage is accepted only if \`M = 1\`. Otherwise the editor reports whether it is under- or over-constrained.

### 2.2 Position solution

Each moving body \`b\` has three unknowns: a translation \`t_b = (tx, ty)\` and a rotation \`θ_b\`, both measured from the full-extension pose. A point with design coordinates \`p₀\` on body \`b\` is at

\`\`\`
P = R(θ_b) · p₀ + t_b
\`\`\`

For the frame, \`θ = 0\` and \`t = 0\`.

Each pin joint between bodies \`a\` and \`b\` at design point \`p₀\` contributes two equations:

\`\`\`
R(θ_a) p₀ + t_a − R(θ_b) p₀ − t_b = 0
\`\`\`

One more **driver** equation fixes the single degree of freedom. Two drivers are used:

\`\`\`
travel driver:  y_axle − y_axle,0 − z = 0
shock driver:   |P_shockA − P_shockB| − (L₀ − c) = 0
\`\`\`

where \`z\` is vertical wheel travel, \`c\` is shock compression and \`L₀\` is the eye-to-eye length at full extension.

With \`M = 1\` this is a square system \`F(q) = 0\` in \`3 · bodies\` unknowns. It is solved by Newton–Raphson with an analytical Jacobian, using

\`\`\`
∂P/∂t = I,      ∂P/∂θ = J(R(θ) p₀)
\`\`\`

Each travel step starts from the previous step's solution. Rotation per iteration is limited to 0.2 rad so a poor starting point cannot jump to the mirror-image assembly. Convergence tolerance is 1e-10 mm on every equation.

The linear systems are solved by LU factorisation with partial pivoting. If the ratio of smallest to largest pivot falls below 1e-9 the Jacobian is treated as singular: two links have lined up and the linkage is locking. The sweep stops there and the app reports the travel at which it binds.

### 2.3 Travel sweep

1. **Direction check.** After 0.01 mm of wheel travel the shock must be shorter. If not, the shock would extend under compression and the design is rejected.
2. **Find the travel.** The shock driver steps compression from 0 to the full stroke in steps of at most 1 mm. Wheel travel at full stroke is \`z_max\`. If wheel travel ever decreases, the sweep stops and reports it.
3. **Sample.** The travel driver steps \`z\` from 0 to \`z_max\` in \`N\` uniform steps, with \`N = round(z_max / 0.5 mm)\`. Every body pose is stored at every step.

**Wheel travel** therefore means vertical displacement of the rear axle in frame coordinates, and total travel is a result of the stroke and the linkage, not an input.

### 2.4 Velocities

At each converged step the same Jacobian gives the rates with respect to travel:

\`\`\`
(∂F/∂q) · q′ = e_driver
\`\`\`

where the right-hand side is 1 on the driver row and 0 elsewhere. This gives \`t_b′\` and \`θ_b′\` for every body. The velocity (per mm of travel) of the body point currently at world position \`X\` is

\`\`\`
V(X) = t_b′ + θ_b′ · J(X − t_b)
\`\`\`

All derived curves below use these rates. Nothing is obtained by differencing positions, except where stated.

## 3. Derived kinematic curves

*(Code: \`kinematics/analyze.ts\`)*

### 3.1 Leverage ratio

With shock eyes at \`P_A\`, \`P_B\` and \`L = |P_A − P_B|\`,

\`\`\`
L′ = (P_A − P_B) · (P_A′ − P_B′) / L
leverage ratio  LR = dz/dc = −1 / L′
\`\`\`

**Progression** is reported as \`(LR_start − LR_end) / LR_start × 100 %\`. Positive means the ratio falls through the travel (progressive).

**Average leverage** is \`z_max / stroke\`.

### 3.2 Axle path and instant centre

The axle path is the stored axle position at each step. **Rearward offset** is \`x_axle,0 − x_axle\`, positive when the axle is behind its full-extension position.

The instant centre (IC) of a body is the point with zero velocity:

\`\`\`
IC = t_b + (−t_y′ / θ′,  t_x′ / θ′)
\`\`\`

The IC shown by default is that of the body carrying the axle. If \`θ′ = 0\` the body is translating and the IC is at infinity; the app then draws no marker, and the calculations below still work because they use velocities, not the IC position.

### 3.3 Ground line and attitude

Anti-squat, anti-rise and dynamic geometry need the ground. At rear travel \`z\` the fork is assumed compressed by \`f(z)\`:

\`\`\`
f = f_sag · z / z_sag                                   for z ≤ z_sag
f = f_sag + (f_max − f_sag) · (z − z_sag)/(z_max − z_sag)   for z > z_sag
\`\`\`

so both ends reach their reference sag together and reach full travel together. \`z_sag\` and \`f_sag\` are the reference sag percentages set in the design. This pairing is an assumption; it will be replaced by simulated attitudes in the dynamic tests.

The front axle is at \`A_f = A_f,0 − f · s\`, where \`s\` is the unit vector down the steering axis.

The ground is the common tangent under both tires. With \`d = A_f − A_r\`, \`D = |d|\` and tire radii \`R_r\`, \`R_f\`, the unit ground direction \`g\` satisfies \`d · J(g) = R_f − R_r\`:

\`\`\`
sin δ = (R_f − R_r)/D
g = Rot(−δ) · d / D,      u = J(g)   (unit normal, up)
\`\`\`

Contact patches are \`C_r = A_r − R_r u\` and \`C_f = A_f − R_f u\`. Wheelbase is \`WB = (C_f − C_r) · g\`.

### 3.4 Centre of mass

Anti-squat and anti-rise compare against the height of the combined rider-and-bike centre of mass (CoM) above the ground:

\`\`\`
h = (CoM − C_r) · u
\`\`\`

The CoM is a design input in frame coordinates (default: 30 mm behind and 775 mm above the BB, an estimate for a seated 80 kg rider on a 15 kg bike). **These percentages scale inversely with \`h\`.** Compare designs at the same CoM. The rider model in milestone 2 will supply this value from rider height and posture.

### 3.5 Chain line

Sprocket pitch radius for \`N\` teeth with 12.7 mm pitch:

\`\`\`
r = 12.7 / (2 sin(π/N))
\`\`\`

The upper chain run from a circle (centre \`C₁\`, radius \`r₁\`) to a circle (\`C₂\`, \`r₂\`) is the common tangent with both circles on its right when travelling from 1 to 2. With \`d = C₂ − C₁\`, its unit direction \`c\` satisfies \`d · J(c) = r₁ − r₂\`, and the tangent points are \`C₁ + r₁ J(c)\` and \`C₂ + r₂ J(c)\`.

Without an idler the run goes from the rear cog (centre at the axle) to the chainring (centre at the BB). With an idler it goes cog → idler (direction \`c₁\`) and idler → chainring (direction \`c₂\`).

### 3.6 Anti-squat

**Definition used.** Anti-squat is the ratio of (a) the vertical rear contact force that drive loads generate through the linkage to (b) the rear load transfer caused by acceleration, as a percentage. At 100 % the suspension neither squats nor rises under drive.

**Calculation (virtual work).** Let \`F\` be the drive force at the rear contact patch along \`g\`. The wheel spins freely on its axle, so moment balance about the axle gives chain tension

\`\`\`
T = F · R_r / r_cog
\`\`\`

and the wheel passes a force \`F g + T c₁\` to the linkage at the axle. The crank is assumed held (the rider resists the chain), so the chainring is fixed to the frame. A moving idler receives \`T (c₂ − c₁)\` at its centre \`I\`. Let \`N\` be the vertical contact force that exactly cancels the effect of these loads on the suspension coordinate:

\`\`\`
(F g + N u + T c₁) · A′ + T (c₂ − c₁) · I′ = 0

N/F = − [ (g + (R_r/r_cog) c₁) · A′ + (R_r/r_cog)(c₂ − c₁) · I′ ] / (u · A′)
\`\`\`

Load transfer for acceleration force \`F\` is \`F h / WB\`, so

\`\`\`
anti-squat % = (N/F) · WB / h × 100
\`\`\`

For a frame-mounted idler \`I′ = 0\`. Without an idler the idler term is absent.

**Equivalence with the graphical construction.** The standard method draws the line through the axle and the IC, intersects it with the chain line to get the instant force centre (IFC), then draws a line from the rear contact patch through the IFC to the vertical through the front contact patch and compares that height with \`h\`. This is the same quantity: the axle-to-IC line is the direction in which a force at the axle does no work, so the chain force, that workless force and the contact force must be concurrent at the IFC. The app draws this construction, and a unit test checks that the two calculations agree to 1e-6 percentage points on every template. The virtual-work form is the one reported because it also covers an idler mounted on a moving link.

Anti-squat is computed for every chainring and cog combination.

### 3.7 Anti-rise

The rear brake locks the wheel to the body that carries the caliper, so the contact patch moves as a point of that body with velocity \`V_c = V(C_r)\` from section 2.4. Braking force \`B\` acts rearward at the contact patch and unloads the rear wheel by \`B h / WB\`.

\`\`\`
anti-rise % = [ −(g · V_c) / (u · V_c) ] · WB / h × 100
\`\`\`

This equals the graphical construction: a line from the rear contact patch through the IC of the brake-carrying body, read at the vertical through the front contact patch. A unit test checks the agreement. Caliper mounting is chosen by naming the body: swingarm, chainstay, seatstay, or a floating arm modelled as its own body.

Only rear braking is considered. At 100 % the rear suspension holds its height under rear braking.

### 3.8 Chain growth and pedal kickback

**Assumption.** The rear wheel does not rotate (in frame coordinates) while the suspension compresses, and the chain stays taut.

For an upper run between two sprockets, the chain that must be supplied by turning the crank backward is, per mm of travel,

\`\`\`
growth′ = −A′ · c₁ + I′ · (c₁ − c₂)
\`\`\`

(the second term is zero for a frame-mounted idler or no idler). Derivation: the span changes length by \`(v₂ − v₁) · c − (r₂ − r₁) α′\` where \`α\` is the tangent angle; the cog pays out \`r_cog (α′ − φ′)\` and the chainring takes up \`r_ring (α′ − ψ′)\` for wheel rotation \`φ\` and crank rotation \`ψ\`. The \`α′\` terms cancel, leaving \`r_ring ψ′ = r_cog φ′ − A′ · c\`. Setting \`φ′ = 0\` gives the expression above.

\`\`\`
chain growth(z) = ∫₀ᶻ growth′ dz        (trapezoidal rule on the 0.5 mm grid)
pedal kickback  = chain growth / r_ring   (radians, reported in degrees)
\`\`\`

Two consequences worth knowing:

- Kickback depends on the cog. When the cog is larger than the chainring, swinging the axle about the frame wraps extra chain onto the cog, so large cogs show more kickback even though the centre distance is the same.
- A pivot concentric with the BB gives zero growth only when cog and chainring are the same size.

A unit test compares the integral against the directly measured change in upper-run path length (chainring arc + span + cog arc); they agree to 2e-4 mm.

**This is a geometric figure.** At speed the wheel is turning and the freehub can overrun, so the rider feels less than this. The dynamic tests will report kickback with wheel rotation and freehub engagement included.

### 3.9 Dynamic geometry

Front geometry inputs are reach, stack, head angle, effective seat angle, fork axle-to-crown length, fork offset and wheel radii. Because the frame x-axis is level at full extension, the front axle height is fixed by the rear axle height and the radii:

\`\`\`
y_Af = y_Ar − R_r + R_f
\`\`\`

That leaves one dependent dimension, taken to be the head tube length (including the lower headset). With \`L\` the distance from head-tube top to the axle measured along the steering axis and \`HA\` the head angle,

\`\`\`
L = (stack + offset · cos HA − y_Af) / sin HA
x_Af = reach + L cos HA + offset · sin HA
head tube = L − axle-to-crown
\`\`\`

A warning is shown if the implied head tube is outside 70–190 mm.

**Wheelbase is always derived**, never entered. Chainstay length and BB drop are the position of the rear axle point; editing either moves that point.

At any pose, with ground direction \`g\` and normal \`u\` from section 3.3 and \`pitch = atan2(g_y, g_x)\`:

\`\`\`
head angle  = HA + pitch
seat angle  = SA + pitch
BB height   = −C_r · u
wheelbase   = (C_f − C_r) · g
reach       = H · g,   stack = H · u      (H = head-tube top)
\`\`\`

## 4. Shock spring (static)

*(Code: \`components/spring.ts\`)*

This section is the spring force for slow loading. It is used for the wheel-rate chart and for finding static sag. Fast loading is covered in section 6.1.

### 4.1 Coil

\`\`\`
F(c) = k (c + preload) + k · p · c² / (2 · stroke)
\`\`\`

\`k\` is the rate, \`p\` the fractional rate increase at full stroke (0 for a linear coil). The rate at compression \`c\` is \`k (1 + p c / stroke)\`.

### 4.2 Air, isothermal

Two chambers. The positive chamber acts on the full air-piston area \`A₊ = π bore² / 4\`. The negative chamber is the annulus between the sleeve and the damper body, \`A₋ = A₊ − π body² / 4\`.

\`\`\`
V₊(c) = V₊,₀ − n_spacers · V_spacer − A₊ c
V₋(c) = V₋,₀ + A₋ c
\`\`\`

The set pressure \`p_set\` is gauge pressure in the positive chamber at full extension (what a shock pump reads). The chambers are connected only at the transfer port, at compression \`c_p\`, so they hold equal pressure there:

\`\`\`
P₊(c) = (p_set + p_atm) · V₊(0) / V₊(c)
P_eq  = P₊(c_p)
P₋(c) = P_eq · V₋(c_p) / V₋(c)

F(c)  = P₊ A₊ − P₋ A₋ − p_atm (A₊ − A₋)
\`\`\`

with \`p_atm = 1.01325 bar\`. Pressures are absolute. Near full extension the negative chamber is at high pressure and the net force can be negative, which is the real behaviour that a top-out bumper resists.

**Isothermal (exponent 1) is correct for slow loading such as setting sag, and too soft for fast impacts.** The dynamic model compresses the gas polytropically from the equilibrated sag state (section 6.1).

Default dimensions (46 mm piston, 31 mm body, 12 cm³ negative volume, port at 10 mm) are representative values chosen so that typical pressures give typical sag. They are not taken from a specific shock.

### 4.3 Wheel force and wheel rate

By virtual work, \`F_wheel dz = F_shock dc\`:

\`\`\`
F_wheel = F_shock / LR
wheel rate = dF_wheel / dz      (central difference on the 0.5 mm grid)
\`\`\`

## 5. Dynamic model

*(Code: \`dynamics/system.ts\`, \`dynamics/tracks.ts\`)*

### 5.1 Bodies and coordinates

The bike and rider are a planar multibody system with 11 coordinates:

| # | Symbol | Meaning |
|---|---|---|
| 0, 1 | x, y | Bottom bracket position in the world |
| 2 | θ | Frame pitch, counter-clockwise positive (nose-up positive) |
| 3 | s | Rear suspension coordinate: vertical wheel travel in frame axes |
| 4 | f | Fork compression along the steering axis |
| 5, 6 | φ_r, φ_f | Absolute rotation of each wheel |
| 7 | ψ | Absolute crank rotation |
| 8, 9, 10 | x_R, y_R, θ_R | Rider upper-body centre of mass and rotation |

Masses:

- **Front triangle** as one rigid body: frame mass at (200, 330) mm from the BB with a 330 mm radius of gyration, plus the rider's feet and lower legs (11 % of rider mass) at the BB and hands and forearms (4 %) at the bar.
- **Each rear linkage part**: the total rear-linkage mass is shared between parts in proportion to their size (perimeter of the part's points; half that for a two-point link). Centre of mass at the centroid of the part's points. Moment of inertia = mass × (mean squared distance of the points from the centroid) / 3, which is exact for a uniform bar.
- **Rear wheel** as a point mass at the axle plus a spin inertia. **Front wheel and fork lowers** as a point mass at the front axle plus the wheel's spin inertia. Spin inertia = 0.6 × wheel mass × (0.9 R)².
- **Rider upper body** (85 % of rider mass) as a rigid body with a 250 mm radius of gyration.

These distributions are estimates. Total masses are inputs.

### 5.2 Linkage kinematics inside the dynamics

The position of every rear-linkage mass, the axle and the shock length are functions of \`s\` alone, known from the kinematic sweep (section 2) at 0.5 mm spacing together with their exact first derivatives. Each is interpolated with a **cubic Hermite spline**. Value, first and second derivative are all taken from the same spline, so the dynamic model is an exact mechanical system for the interpolated linkage. Beyond the ends of travel the tables continue as straight lines, and the end stops (section 6.2) provide the restoring force.

### 5.3 Equations of motion

For a point fixed to, or moving in, the frame with frame coordinates \`p(u)\` (where \`u\` is \`s\` or \`f\`, or nothing), with \`o = (x, y)\` and \`R = R(θ)\`:

\`\`\`
r = o + R p
v = ȯ + θ̇ J R p + u̇ R p′
a = ö + θ̈ J R p + ü R p′  +  [ −θ̇² R p + 2 θ̇ u̇ J R p′ + u̇² R p″ ]
\`\`\`

The first four terms are linear in the accelerations with Jacobian columns \`(1,0)\`, \`(0,1)\`, \`J R p\`, \`R p′\`. The bracket is the acceleration that remains when all generalised accelerations are zero (\`a₀\`).

For each point mass \`m\` with applied force \`F\` (including gravity):

\`\`\`
M  += m Jᵀ J
Q  += Jᵀ (F − m a₀)
\`\`\`

A linkage part with inertia \`I\` and angle \`θ + θ_b(s)\` adds \`I\` to \`M_θθ\`, \`I θ_b′\` to \`M_θs\`, \`I θ_b′²\` to \`M_ss\`, and \`−I θ_b″ ṡ²\` and \`−I θ_b′ θ_b″ ṡ²\` to \`Q_θ\` and \`Q_s\`.

Because wheel and crank rotations are absolute angles and the rider is a separate body, the mass matrix is block-diagonal: a 5×5 block for \`(x, y, θ, s, f)\`, solved by Cholesky factorisation each evaluation, and scalar equations for the rest:

\`\`\`
M₅ · (ẍ, ÿ, θ̈, s̈, f̈)ᵀ = Q₅
I_w φ̈ = R_loaded · F_t                (each wheel)
m_R (ẍ_R, ÿ_R) = ΣF_limbs + m_R g
I_R θ̈_R = Στ_limbs + τ_hip
\`\`\`

There are no constraint equations, so there is no constraint drift. A twelfth state, the chain stretch, is described in section 6.5.

## 6. Force elements

*(Code: \`dynamics/elements.ts\`)*

### 6.1 Air spring under fast loading

Each chamber follows \`P Vⁿ = constant\` from a reference state:

\`\`\`
P₊(c) = P₊,ref · (V₊(c_ref) / V₊(c))ⁿ
P₋(c) = P₋,ref · (V₋(c_ref) / V₋(c))ⁿ
F(c)  = P₊ A₊ − P₋ A₋ − p_atm (A₊ − A₋)
\`\`\`

The reference is the **static sag position**: \`c_ref\` is the compression at which the bike rests, and the reference pressures are the isothermal values from section 4.2 at that compression. The reasoning is that the gas has had time to reach ambient temperature at rest, and a hit compresses it too quickly for much heat to escape. \`n\` is an editable setting, default **1.3**. \`n = 1.4\` is adiabatic for air; \`n = 1\` is isothermal. Real shocks lie between, closer to adiabatic on sharp hits; 1.3 is a commonly used middle value and is an assumption, not a measurement.

Flow through the transfer port during a dynamic event is ignored.

Potential energy (used for the energy check), for \`n ≠ 1\`:

\`\`\`
U(c) = P₊,ref V₊,ref/(n−1) · [(V₊,ref/V₊)ⁿ⁻¹ − 1]  −  P₋,ref V₋,ref/(1−n) · [(V₋/V₋,ref)¹⁻ⁿ − 1]  −  p_atm (A₊ − A₋)(c − c_ref)
\`\`\`

The same model, with its own dimensions, is used for the fork.

### 6.2 End stops

- **Bottom-out bumper:** engages over the last \`ℓ\` of stroke and reaches force \`F_b\` at full stroke: \`F = F_b (x/ℓ)²\`, \`x\` = distance into the bumper.
- **Hard stops** at full stroke and at full extension: linear springs of 4 MN/m (shock) and 0.8 MN/m (fork), with added damping only while engaged. A "bottom-out event" is counted when compression reaches full stroke.
- **Hydraulic bottom-out:** extra compression damping \`c_hbo · ((c/stroke − start)/(1 − start))² · v\`, in compression only, beyond the start fraction.

### 6.3 Damper

Separate curves for compression and rebound. With shaft speed magnitude \`a = |v|\`, low-speed slope \`c_L\`, high-speed slope \`c_H\` and knee speed \`v_k\`:

\`\`\`
F(a) = c_H a + (c_L − c_H) · a / (1 + a/v_k)
\`\`\`

The slope is \`c_L\` at zero speed and tends to \`c_H\` at high speed. \`c_H < c_L\` is digressive, \`c_H = c_L\` linear, \`c_H > c_L\` progressive. The force always opposes motion. Damping is specified at the shaft, not at the wheel.

Default values were chosen from damping ratios at the wheel (about 0.3 of critical in low-speed compression and 0.7 in low-speed rebound for the reference rider) and are generic. They do not represent a specific damper, and "clicks" are not modelled.

**Measured curves.** A dyno table (shaft velocity, force) can be imported for the shock or the fork. It replaces the two-slope curve for each direction it has points for; a direction with no points keeps the two-slope curve. Hydraulic bottom-out is still added on top in compression.

- Columns are separated by semicolons or tabs if the file uses either (numbers may then use a decimal comma), otherwise by commas.
- Positive velocity is compression, negative is rebound. Only the magnitude of the force column is used and it is given the sign of the velocity, so a file may list rebound forces as positive or negative. If every velocity is positive and the forces have both signs, rows with a negative force are read as rebound; the import message says so.
- Units are read from any row above the data (a title row, a name row or a separate unit row): m/s, mm/s or in/s for velocity; N, kN, lbf or kgf for force. With no force unit named, force is taken as N. With no velocity unit named, velocity is taken as m/s, unless a velocity above 30 appears, in which case it is taken as mm/s. The import message states every assumption, whether or not the file has a header.
- Repeated velocities are averaged, points are sorted, and the origin (0, 0) is added. A table whose forces are all zero is rejected. A stored curve that does not pass through the origin is dropped when a bike is opened, because it would push at rest.
- Between points the force is linearly interpolated. Beyond the fastest measured point the slope of the last segment continues, floored at zero so force never falls with speed outside the data. Simulated shaft speeds on big hits can exceed what a dyno run covers, so results for those events rest on this extrapolation.
- A table with a shaft speed above 10 m/s or a force above 50 kN is rejected as a unit error. More than 2000 points is rejected: the model wants a force–velocity table (peak force at each test speed), not a raw force–displacement trace.

A dyno curve is measured at one temperature, one stroke position and usually on a sinusoidal stroke. The model applies it as a pure function of shaft speed. Hysteresis, cavitation, temperature fade and position sensitivity in the real damper are not represented.

### 6.4 Seal and bushing friction

A bristle (LuGre-type) model with internal state \`z\`, the average elastic deflection of the contact:

\`\`\`
g(v)  = F_c + μ_b N_b + (F_s − F_c) / (1 + (v/v_s)²)
ż     = v − σ₀ |v| z / g(v)
F     = σ₀ z + σ₁ ż + σ₂ v
\`\`\`

\`F_s\` is breakaway force, \`F_c\` sliding (Coulomb) force, \`σ₂\` viscous coefficient, \`v_s = 0.01 m/s\`. \`σ₀ = F_c / 0.05 mm\`. Below breakaway the element behaves as a stiff spring and holds position; at speed the force tends to \`F_c\`. A rational Stribeck curve is used in place of the usual exponential; it has the same two limits.

**Fork bushing load.** \`N_b\` is the sum of the two bushing reactions caused by load across the fork. With the tire force component perpendicular to the steering axis \`F_⊥\`, a lower bushing 0.34 m from the axle and 0.14 m between bushings:

\`\`\`
N_b = F_⊥ · (2 · 0.34 + 0.14) / 0.14 = 5.9 F_⊥
\`\`\`

\`μ_b\` defaults to 0.03. The bushing positions are representative, not measured. For the shock, \`N_b = 0\`.

### 6.5 Drivetrain

The upper chain run is a one-way spring between chainring and cog. Its stretch \`e\` changes at the rate

\`\`\`
ė = r_ring · Ψ̇ − r_cog · Φ̇ + G′(s) · ṡ
\`\`\`

where \`Ψ̇\` is crank speed relative to the frame (forward positive), \`Φ̇\` is rear wheel speed relative to the frame (forward positive), and \`G(s)\` is the chain-growth curve of the selected gear from section 3.8, interpolated like the other kinematic tables. Chain tension is \`T = k_c e + c_c ė\` when \`e > 0\` and zero otherwise, with \`k_c = 800 kN/m\` (chain, freehub and chainstay together; an estimate) and \`c_c = 400 N·s/m\`. When \`e\` would go negative the freehub overruns: \`e\` is held at zero. Engagement is instant; pawl spacing is not modelled.

By virtual work the tension applies \`+T r_ring\` to the crank (resisting pedalling), \`−T r_cog\` to the wheel (driving it), \`−T (r_ring − r_cog)\` to frame pitch and **\`−T G′(s)\` to the rear suspension**. That last term is anti-squat: it is not added separately, it follows from the same chain-growth curve the kinematic charts show.

**Pedalling.** Crank torque is \`τ(α) = τ_mean · (1 − 0.65 cos 2α)\` with \`α\` the crank angle from top dead centre, so it peaks with the cranks level and falls to 35 % of the mean at the top and bottom. \`τ_mean = P / Ψ̇_s\`, where \`Ψ̇_s\` is crank speed smoothed with a 0.5 s time constant: the rider holds power. The pedal force \`τ / 0.17 m\` also acts as a force pair, down on the bottom bracket and up on the rider at the pedal, so the rider's own movement contributes to bob.

**Power, gradient, gear and cadence cannot all be chosen independently.** The climbing test takes power, gradient and gear; speed and cadence follow.

### 6.6 Brakes

Brake torque acts between each wheel and the part that carries its caliper (the fork lowers at the front; the body named in the design at the rear), equal and opposite. On the rear this applies \`−τ\` to the wheel, \`+τ\` to frame pitch and \`+τ θ_b′(s)\` to the suspension coordinate, where \`θ_b\` is the angle of the caliper-carrying part. Anti-rise follows from that term. The torque is \`T_b · clamp(ω_rel / 0.5 rad/s, −1, 1)\` so that a locked wheel settles instead of chattering.

## 7. Tire and ground

*(Code: \`dynamics/tire.ts\`, \`dynamics/terrain.ts\`)*

### 7.1 Ground

Ground height is stored on a uniform 2 mm grid and interpolated linearly. A vertical face is therefore a ramp 2 mm wide.

### 7.2 Radial ring (envelope) model

The tire is a ring of radial elements at fixed world angles, 1.5° apart, covering ±96° about straight down. Each element finds where the ground crosses its own line (root-finding along the element) and so measures its own deflection \`d\`. Its force acts along its line, toward the hub. On a square edge the elements that meet the corner point up and back, which produces the rearward force without special handling.

Element force comes from inflation pressure acting on the local contact width of a round carcass section of radius \`ρ\` (half the tire width):

\`\`\`
w(d) = 2 √(2ρd − d²)            (capped at 2ρ)
f(d) = p_eff · w(d) · R · Δangle
\`\`\`

**Carcass kink limit.** A real carcass cannot fold sharply around an obstacle. After each element's own deflection is found, deflections are spread to neighbouring elements so that they fall off by no more than **0.15 m per radian** of circumference (a bend of about 22°). Without this, a narrow edge would touch only two or three elements and cut straight to the rim at a few hundred newtons. With it, the tire pressed on a 20 mm-wide cleat carries 33 %, 41 % and 56 % of its flat-ground force at 10, 20 and 40 mm of deflection (unit-tested to lie between 30 % and 65 %). The 0.15 figure is an estimate chosen to give that behaviour; it is not fitted to a measured tire.

Summed over a flat contact patch, with \`d(a) ≈ Δ(1 − a²/a_c²)\` and \`a_c = √(2Δ/R)\` for hub deflection \`Δ\`, this gives a nearly linear vertical stiffness

\`\`\`
K = 2π · p_eff · √(ρ R)
\`\`\`

For a 61 mm tire on a 375 mm radius at 1.9 bar effective pressure, \`K ≈ 128 N/mm\`. The discrete model is within 10 % of this closed form near zero load and about 11 % softer at 6–12 mm of deflection (unit-tested).

\`p_eff\` = gauge pressure + a casing term: 0.10 bar (light), 0.20 (trail), 0.32 (enduro), 0.45 (downhill), + 0.08 with an insert. **The casing terms are estimates.** Overall tire stiffness should be treated as accurate to about ±25 %.

**Rim strike.** Section height is taken as 0.92 × width. When the deepest element exceeds that minus 6 mm, a 2 MN/m spring acts along that element; this is logged as a rim strike. An insert adds a 0.25 MN/m stage over the last 30 mm.

**Carcass damping** acts along the contact normal with coefficient \`2 · 0.08 · √(K m_wheel)\`, limited so the tire can never pull on the ground.

### 7.3 Tangential force

Tread shear is an elastic deflection \`z_t\` that grows with slip speed and is limited by friction:

\`\`\`
v_slip = v_hub · t + φ̇ · R_loaded        (t = tangent to the ground, forward)
ż_t = v_slip                              (held at ±μN/k_t when saturated)
F_t = −k_t z_t,   |F_t| ≤ μ N
\`\`\`

with \`k_t = 0.6 K\` and \`μ = 0.8 · g\`, where \`g\` is the tire's own grip from the table below, plus a damping term \`−c_t · v_slip\` with \`c_t = 2 · 0.3 · √(k_t · 1.4 kg)\` (30 % of critical for the wheel's rotational inertia on the tread-shear spring; an estimate). \`F_t\` acts on the hub and applies torque \`R_loaded · F_t\` to the wheel. 

**Rolling resistance** is a force \`C_rr · N\` at each hub opposing its motion along the ground (0.012 on smooth ground, 0.02 on rough, used in the climbing test). **Aerodynamic drag** is \`½ ρ C_dA v²\` with ρ = 1.2 kg/m³ and C_dA = 0.6 m², 30 % applied at the frame and 70 % at the rider (climbing test only). Other tests leave both at zero so that speed changes come only from the obstacle being tested.

**What a tire adds.** The casing of a tire stands for the whole tire: the tread and rubber usually sold on it come with it. Both numbers are measured from a trail tire, and front and rear count separately.

| Casing | Added to \`C_rr\` (\`CASING_ROLL\`) | Grip \`g\` (\`CASING_GRIP\`) |
|---|---|---|
| Light | −0.004 | 0.94 |
| Trail | 0 | 1 |
| Enduro | +0.003 | 1.03 |
| Downhill | +0.006 | 1.06 |

A tire's rolling resistance only counts where the ground's does, so the tests that leave it out leave both out. The order is well known: thick casings with soft rubber and tall knobs roll slower and hold harder. **The sizes are estimates.** With only the rear wheel braked and locked, the usual bike stops at 0.369 g on trail tires, 0.355 g on light ones and 0.381 g on downhill ones.

## 8. Rider

*(Code: rider part of \`dynamics/system.ts\`)*

The rider is **passive**: a sprung mass that does not react, brace or absorb deliberately. This matters. A skilled rider absorbs a landing with their legs, so the peak forces and accelerations reported here are higher than that rider would feel. Results are intended for comparing bikes under an identical rider.

**Posture (standing).** With rider height \`H\`: hip 0.39 H above the BB, torso length 0.30 H leaning 40° from horizontal, upper-body centre of mass 45 % of the way from hip to shoulder. The "weight on hands" setting \`w\` places the centre of mass at \`x = w · x_bar\` (feet at the BB), which sets the front/rear wheel load split.

**Legs and arms** are two-dimensional spring-dampers from the hip and the shoulder to the bike. For displacement \`e\` of the attachment from its unloaded position, resolved along the limb (\`e_a\`) and across it (\`e_t\`):

\`\`\`
F_a = −k_a e_a (1 + (e_a/e_ref)²) − c_a ė_a
F_t = −k_t e_t − c_t ė_t
\`\`\`

The across-limb stiffness stands in for joint torques. The reaction is applied to the frame at the point that coincides with the attachment, so linear and angular momentum are conserved.

**Hip torque** \`τ = −k_θ (θ_R − θ − θ₀) − c_θ (θ̇_R − θ̇)\` between upper body and frame represents the back and hip muscles holding the torso angle. Its preload supplies whatever moment the two limb forces leave unbalanced at rest.

**Preloads** are set so that at rest the legs carry \`(1 − w)\` and the arms \`w\` of the upper-body weight and the rider sits exactly in the posture above.

| Constant | Value | Basis |
|---|---|---|
| Upper body on legs, natural frequency | 1.8 Hz | Estimate for a crouched rider absorbing impacts |
| Arm stiffness / leg stiffness | 0.25 | Estimate |
| Across-limb stiffness / along-limb | 0.5 (legs), 1.0 (arms) | Estimate |
| Torso pitch about hips | 2.0 Hz | Estimate |
| Damping ratio, all rider springs | 0.35 | Estimate |
| Deflection at which limb stiffness doubles | 250 mm legs, 150 mm arms | Estimate of usable limb travel |

These are the weakest-sourced numbers in the model. They are constants in the code (\`RIDER\`), not yet user inputs.

**Seated (climbing test).** The hips sit on the saddle, 0.415 H + 60 mm from the BB along the seat-angle line, torso at 48°. The "leg" element becomes the saddle and soft tissue: 5 Hz natural frequency with stiffness doubling at 40 mm. The saddle cannot lift off in this version.

**Posture on a slope or under braking.** Two optional angles adjust the rest posture: the rider can be rotated back about the BB (as when bracing for braking or descending), and the direction the rider treats as "up" can be tilted (for a climb simulated with tilted gravity). Preloads are recomputed so the rider is balanced in that posture.

**Leg push (jump test).** An extra force along the legs, a chosen share of upper-body weight, pushing the rider up and the bike down. It is a scripted input identical for every bike.

## 9. Integration and static equilibrium

*(Code: \`dynamics/integrate.ts\`, \`sim/run.ts\`)*

**Integrator.** Fixed-step classical fourth-order Runge–Kutta at **4 kHz** by default. The friction bristle states are too stiff at high sliding speed for an explicit method, so they are advanced separately with an implicit step that is stable at any speed,

\`\`\`
z ← (z + h v) / (1 + h σ₀ |v| / g(v))
\`\`\`

applied for half a step before the Runge–Kutta stages and half a step after (Strang splitting).

**Convergence.** With friction off, key drop-test metrics change by less than 0.1 % between 2 kHz and 32 kHz. With friction on, the least converged metric (peak fork travel) differs from the 32 kHz result by about 1.1 % at 4 kHz and 0.4 % at 8 kHz; halving the step from 4 kHz changes it by 0.7 %. The unit test requires every key metric to change by less than 1 % when the step is halved. Peak pitch *rate* is the peak of a derivative and converges more slowly (about 3 %); it is reported but excluded from that test.

**Repeatability.** Fixed step, no wall-clock input, fixed summation order, and the deterministic functions of section 1. A unit test checks that two runs are bit-identical.

**Static equilibrium.** Before a test the bike and rider are placed on flat ground and integrated with heavy added damping until every velocity is below 1e-7 and every acceleration below 1e-5 (SI units). During this phase the air springs are isothermal and seal friction is off, so the rest position is unique. The resulting shock and fork compressions become the reference state for the polytropic springs, and friction is then switched on. Reported sag is this frictionless value; with friction a real bike rests anywhere in a small band around it. On level ground both wheels are free to roll, so nothing binds as the wheelbase changes with sag. When gravity is tilted (a climb, or a descent with the brakes dragging) the rear wheel is held, like a rider holding the rear brake, and the tires hold the bike.

**Performance.** A 10-second run takes about 0.1 s at 2 kHz and 0.2 s at 4 kHz on an Apple M-series laptop (\`pnpm bench\`), against a target of 2 s. The solver is plain TypeScript; no WASM is used.

## 10. Drop test

*(Code: \`sim/drop.ts\`)*

1. Find static equilibrium (section 9).
2. Lift bike and rider vertically by the drop height \`h\` and release from rest. **\`h\` is the lift from the resting position**, so it is the clearance under the tires at release. The wheels extend from sag toward full extension during the fall, so they touch down slightly before a rigid body would.
3. Sloped landing: the whole assembly is first rotated nose-down by the slope angle about the rear contact point, placed \`h\` above the slope, and given the chosen speed along the slope. The rider keeps the same posture relative to the bike, because a bike rolling freely down a slope accelerates with it and the load the rider feels stays perpendicular to the surface.
4. Integrate for the free-fall time plus 2.6 s.

Every channel is recorded at every step. Metrics, all taken from after first contact unless stated:

| Metric | Definition |
|---|---|
| Travel used (rear, fork) | Peak travel, in mm and as % of total |
| Bottom-outs | Times compression reached full stroke (hard stop) |
| Peak force at bottom-out | Largest total shock or fork force while on the hard stop |
| Peak tire force | Largest carcass force at each hub |
| Peak force at feet, hands | Largest limb force magnitude |
| Rim strikes | Times a tire reached the rim deflection |
| Peak rider acceleration | Largest proper acceleration of the upper-body mass, \`|a − g| / 9.80665\`. Reads 1 g at rest and 0 g in free fall |
| Rebound overshoot | Final rest travel minus the smallest travel after the deepest compression of that end |
| Time airborne after landing | Total time with both tire forces zero after both ends have passed their deepest compression |
| Settling time | From first contact until both ends stay within 2 % of their travel of their final value |
| Nose-up, nose-down pitch | Extremes of frame pitch relative to the landing surface |
| Peak pitch rate | Largest \`|θ̇|\` |

## 11. The other tests

*(Code: \`sim/tests.ts\`. Each metric's definition is also stored with the result and shown in the app.)*

All tests start from static equilibrium (section 9) and share a block of metrics: travel used, bottom-outs, peak tire forces, peak rider forces, rim strikes and peak rider acceleration, taken over the measured window of the run. Bottom-outs and rim strikes are counted only inside that window; the timeline still marks every one in the whole recording, so one on a jump's lip is visible but is not counted as a landing bottom-out.

### 11.1 Static setup

Reports sag, wheel loads, tire deflections, leverage ratio and wheel rate at sag, head angle and BB height at rest. **Recommended setting:** shock and fork pressure (or coil rate) are scaled by \`1 + 0.9 × (sag/target − 1)\` and the static balance repeated until both ends are within 0.4 % of target (at most 12 passes).

### 11.2 Square-edge hit

A step up of height \`h\`, free-rolling at the chosen speed, no rolling resistance or drag.

- **Speed lost:** mean speed over the 50 ms before the front wheel reaches the edge, minus speed at the end of the run.
- **Energy lost beyond the climb:** \`½ M (v₁² − v₂²) − M g h\`. What the tires, suspension and rider dissipated.
- **Rearward axle path:** the run is repeated with a synthetic bike whose rear axle moves straight up and down in frame axes with the same leverage curve. The differences in peak rear-axle force, peak rearward force and end speed are reported. This is a what-if, not a real design.
- **Rim deflection %:** deepest tire deflection divided by the rim-strike deflection.
- **Pinch-flat risk index:** peak force carried by the rim divided by 3 kN, capped at 1. **A heuristic with no validated model behind it.**

With a passive rider, larger edges at speed strike the rim. A real rider unweights.

### 11.3 Braking bumps and 11.4 Rock garden

Speed is held by a uniform fore-aft acceleration with proportional-plus-integral control (\`6·e + 25·∫e\`). A uniform acceleration acts through the centre of mass, so it adds no pitching moment. The force it represents is recorded.

**Braking at \`a\` g while holding speed** is modelled as descending a slope of \`asin(a)\` with the brakes dragging: gravity is \`(a g, −g √(1 − a²))\`, brake torques are \`M a g R\` split 65 % front and 35 % rear, and the rider's posture is set for that slope.

Bumps are smooth (\`3v² − 2v³\` rise and fall) at the chosen height and spacing. The rock garden places rounded rocks, blocky rocks and narrow roots one after another from a seeded generator (mulberry32, integer arithmetic), so a seed always gives the same garden.

Measured window: from the front wheel reaching the section to the rear wheel leaving the last obstacle. The bumps are a whole number, \`round(length ÷ spacing)\`, so they can end up to half a spacing before or after the nominal length; the last rock starts inside the nominal length and can reach past it. The window follows where the obstacles really end.

- **Pack-down:** mean travel over the last 40 % of the section minus travel at rest. With brakes on this includes brake dive.
- **Contact force variation:** standard deviation of tire force divided by its mean.
- **Wheel unloaded:** share of time tire force is below 5 % of its resting value.
- **Rider acceleration RMS**, and its parts below 5 Hz, 5–20 Hz and above 20 Hz from the spectrum (section 11.9).
- **Rolling loss:** mean hold force over the section (N, equal to J per metre).

### 11.5 Climbing

Level ground with gravity tilted by the gradient angle. Rider seated. Inputs: gradient, power, gear, smooth or rough surface (30 mm seeded rocks). Rolling resistance and drag are on. Measured over a whole number of pedal strokes after the first 3 s.

- **Bob:** peak-to-peak travel of rear wheel, shock and fork.
- **Squat under power:** mean rear travel while pedalling minus rear travel at rest on the gradient (held by the rear brake).
- **Power lost in suspension:** mean of (damper + friction force) × velocity for shock and fork, in W and as a share of mean crank power. Energy absorbed by the rider model is excluded.
- **Pedal kickback from suspension movement:** (chain growth at deepest travel − at shallowest) ÷ chainring radius.
- **Traction used:** largest rear drive force ÷ (μ × rear tire force), with the grip of the rear tire in μ (section 7.3).
- **Front-wheel lift:** lowest front tire force as a share of its resting value on the gradient, and time spent below 5 %.

### 11.6 Compressions and berms

Gravity is scaled by a load factor that ramps in, holds for 1.6 s and ramps out:

\`\`\`
G-out:  n = 1 + v² / (r g)
berm:   n = √(1 + (v² / (r g))²)
\`\`\`

The berm figure is the resultant of gravity and centripetal acceleration, which lies in the plane of the leaned bike. There is no lateral tire force, lean geometry or flex. Reports settled travel under load, travel per extra g (support), bottom-out margin, head-angle change and BB drop.

### 11.7 Braking

Brake torques sized for the requested deceleration ramp in over 0.2 s with a chosen front share. The run ends when speed falls below 0.8 m/s.

**Rider bracing** \`b\` (0–100 %): the rider starts rotated back by \`b × atan(a)\`. At 0 % the passive rider is thrown onto the bar; at 100 % they are fully braced in advance. The default is 50 %. This choice affects pitch and dive results and is shown with them.

Reports achieved deceleration, distance, nose-down pitch, fork dive, rear rise, rear tire load and the share of time each tire is sliding at more than half of road speed.

### 11.8 Jump

A circular-arc take-off to the lip, a flat table, a straight downslope and a curved run-out ending one lip height below the approach. The table is half the range of a point mass leaving the lip at the design speed. "Actual speed" runs the same jump faster or slower.

**In-air attitude assist.** A passive rider is pitched nose-down off the lip (the rear suspension rebounds as it leaves) and cannot correct it. While both wheels are off the ground, an **external torque** \`25 kg·m² × (8² (φ − θ) − 2·8·θ̇)\`, capped at 300 N·m, turns the frame toward the flight-path angle \`φ\`. This is not physical: it stands in for the rider moving their body. It is identical for every bike and off on the ground. Pitch rate at take-off is reported before it acts.

- **Pop:** vertical speed of the combined centre of mass at take-off ÷ \`√(v² − 2gh) · sin γ\`. A bike always scores below 100 % because its wheelbase spans the curve; compare bikes with each other.
- **Launch angle:** \`atan(vertical speed ÷ horizontal speed)\` of the combined centre of mass at take-off.
- **Landed on:** table (short), landing (as intended) or flat beyond (long), by the midpoint between the wheel axles at first touch. Axle positions are taken from the solver at each step, not estimated from the frame position.
- **No take-off.** If the bike never has both wheels off the ground (too slow, or too small a lip), there is no flight and no landing: air time is 0, "landed on" reads "never left the ground", the landing distance and landing pitch are not given, and the shared travel, force and rider figures cover the whole ride over the jump. The run's notes say so.

### 11.9 Histograms and spectrum

*(Code: \`signal/signal.ts\`)*

- **Shock and fork velocity histograms:** share of time in each of 40 equal velocity bins over the measured window.
- **Travel usage histograms:** share of time in each 5 % band of travel.
- **Spectrum:** Welch's method on rider acceleration. Hann window, segments of up to 4096 samples, 50 % overlap, mean removed per segment, one-sided scaling so that the integral over frequency equals the variance. Band RMS values are the square root of that integral over the band.

### 11.10 Strength

*(Code: \`sim/strength.ts\`, and \`runStrength\` in \`sim/tests.ts\`)*

Shows how close every pivot, moving part and front tube comes to its limit, and how much the rear end gives to the side. It answers whether a layout with more pivots is still strong enough.

**Model.** A 3D frame of beams (six degrees of freedom at each node). Both sides of every moving part, the pivot bolts, the axle, the shock and the front triangle's tubes stretch, bend and twist. A pivot shares its three translations, turns freely about its own axis, and resists being tilted with 800 N·m/rad. A bolt goes right across the bike unless the seatpost needs that room. Stays run past the tire and the chainring as they are drawn. The beams take the shape the linkage has at that point of the travel.

**Forces.** Three runs of the dynamic model give the forces at the axles, pedals and grips: a landing on flat ground (1.5 m by default), a 100 mm square edge at 25 km/h, and a rock garden. The strength is worked out at the moments when each force peaks. Along its legs the fork passes on only what its spring and damper hold. Added to these: the same landing with a push to the side of 15 % of the force up, a full sprint with 1.5 times the rider's weight on the pedals in the easiest gear and the weight shift that goes with it, and hard braking of both wheels with 0.8 of the load as grip, times the grip of each tire (section 7.3). The chain pulls on the axle, on the idler if there is one, wherever that is mounted, and on the cranks. What the forces do not balance speeds the bike up, and is given back as inertia on the bike's heavy parts, so nothing hangs on the place where the model is held. The inertia of the wheel and the linkage acts along the axle path, so that the shock in this model carries the force it had in the run.

**Sizes.** A design does not say how thick its tubes are. Their outsides are fixed: 20 × 32 mm stays, 34 mm deep links, usual aluminium front tubes. The walls of the rear end are as thick as the weight in **Rear linkage** allows, once 0.45 kg of fittings and 40 g for each pivot are taken off. So a pivot more, at the same weight, leaves thinner walls, and a heavier rear end has stronger stays and links. Pivots and front tubes do not grow with it: a stiffer rear end can even ask more of them. The walls of the stays stay between 0.26 and 6.6 mm. The test says so when the design's weight asks for less or more.

**Limits.** Share of the limit = stress ÷ what the material takes, or force ÷ what the bearings take.

| | Once | Over and over |
|---|---|---|
| Tubes (6061 aluminium) | 240 MPa | 110 MPa, with stress × 1.3 at welds |
| Links | 270 MPa | 130 MPa |
| Bolts | 480 MPa | 210 MPa |
| Bearings, for each 6902 (static rating 2260 N) | 2 × rating | 1 × rating |

A pivot on the front triangle counts two bearings a side, the others one and a half. The rock garden is judged as something that happens over and over, at the force that is only passed 1 % of the time.

**Stiffness to the side** is the push at the rear axle that moves it 1 mm, with the front triangle held still. Wheel, hub and front triangle do not add to the give here, so it is higher than what magazines measure on whole frames.

**How far to trust it.** Sizes, materials, bearings, the push to the side and the limits for over and over are estimates. The numbers are good for comparing layouts and for finding the part that would go first. They do not show that a real frame is safe.

## 12. What the 3D view shows

*(Code: \`apps/suspension-lab/src/scene3d\`)*

The 3D view adds no physics. It draws the planar result:

- **The bike is built from the design.** Frame tubes run between the design's own points (bottom bracket, head tube, seat tube, pivots, shock mounts). Each linkage part is drawn from its points and placed at each instant with the pose from the kinematic sweep, so moving a pivot changes the model. Tube diameters, widths across the bike and wheel details are drawing choices, not inputs.
- **Shock, fork, wheels and cranks** move with the simulated shock length, fork compression, wheel rotation and crank angle. The O-ring sits where the deepest compression so far left it.
- **Tires** are flattened against the ground by the simulated tire deflection, with a cosmetic sidewall bulge.
- **Rider:** hips and shoulders from the simulated upper-body position and angle; arms and legs solved by two-bone inverse kinematics to the grips and pedals. The head is drawn ahead of and above the chest with the eyes near level. The figure itself (full-face helmet, jersey, guards, shoes) is the rider model from the Fall Line game, scaled to the rider's height; its look, limb thicknesses and elbow position are drawing choices and carry no physics.
- **Ground** is the exact profile the simulation ran on, swept sideways. Scenery (trees, rocks beside the trail, the gantry) is decoration.
- **Overlays (side camera):** axle path, instant centre, chain line, anti-squat line from the kinematics at the current travel, and tire force vectors at 1 m per 2 kN.
- **Climbs** are simulated on level ground with tilted gravity and are drawn tilted back to the gradient.

Rendering uses the Three.js WebGPU renderer, which falls back to WebGL 2 by itself. Quality steps down (ambient occlusion off, then lower resolution and shadow detail) if the median frame time exceeds 24 ms.

### 12.1 Whether it can be built

*(Code: \`packages/bike-scene/src/fits.ts\` and \`part-shapes/fits.ts\`; the original is in Bike Lab)*

The parts that the 3D view draws are measured against each other, a moment after every change to a design:

- the rear tire to the frame, the moving parts, the shock and the lowered saddle, through all of the travel
- the front tire to the fork and the frame, through all of the fork's travel
- the bars and the fork to the frame, as they turn
- the shock, the moving parts and the cranks to the frame and to each other
- the seatpost: the seat tube is straight, nothing may stand in the post's way for 180 mm, and nothing may go through the post above the frame
- every mount on the frame: a tube has to be within 115 mm
- two links that are bolted together: they have to lie in different layers, or they would fill the same space at their pivot
- the idler to the shock and the moving parts

What goes through something else is an error, and what leaves too little room is a warning. Both say where in the travel it happens. The editor marks the place with a ring, except for the front wheel and what turns with the bars. Every layout and ready-made bike passes, which a test checks. The bike is measured as it is drawn, so a real frame with other tubes can have more or less room.

### 12.2 Adding pivots and links

*(Code: \`schema/pivots.ts\`, \`place.ts\` in \`packages/bike-scene\`, and \`pivots.ts\` in the app)*

A linkage has to move in exactly one way (section 2.1). One more link with a pivot at each end locks it, and one more pivot in the middle of a part lets it flop, so neither can be added alone. The lab adds them together: the part you click is cut in two at the new pivot, and a new link holds the loose piece to the frame or to another moving part. That is two moving parts and three pivots more, and still one way to move. When the shock is mounted on the part, it may go onto the new link, which makes that link a rocker. "Add a shock rocker" allows only that.

**Finding the place.** Up to 24 searches mix many places with each other (differential evolution) and keep what rides most like before: travel, leverage, and the path of the axle. A quick side view of the tubes, wheel, shock and links, each in the layer it is drawn in, keeps them out of each other's way. The new pivot may end up 15 mm from where you clicked (40 mm for the rocker), and the shock keeps its length when it moves. The same click on the same bike always gives the same result.

**Checking it.** The best 14 places at most are then measured like any other bike: nothing may touch (section 12.1), and the strength test (section 11.10) must stay within its limits. A place that is a little too weak is nudged first. The new parts add weight to the rear end at the tube walls it had, and up to 0.3 kg more goes in if a part needs it. If nothing passes, nothing is added, and a bike where parts touch already gets no pivot until that is fixed. The search is a search: "no room" means that it found none, not that there can't be any.

**Taking one out** does the same backwards: the two parts at the pivot become one, and one link goes with it. If the shock was on that link it gets a new place, with the same length, tried leaning each way. The same two checks decide, and the travel may change by 12 % at most. A plain swingarm is not strong enough for some of the bigger bikes, and then the pivot stays. A bike that had something wrong before may keep it, but it does not get weaker, and the lab says what is still to fix.

## 13. Comparing, sweeps, sensitivity and export

*(Code: \`apps/suspension-lab/src/compare\`, \`apps/suspension-lab/src/export\`, \`apps/suspension-lab/src/stages/CompareStage.tsx\`)*

Nothing in this section adds physics. Every number comes from the same \`runTest\` call the Test page uses, run on a pool of Web Workers (one per spare CPU core, at most 8). Each run is deterministic, so running them side by side cannot change a result.

### 13.1 Bikes side by side

Up to four saved bikes run the selected test with **the same test settings**. For each result the table shows the first bike's value and, for the others, their value and

\`change % = (value − first) ÷ |first| × 100\`

No change is shown when the first bike's value is zero. A change is coloured as better or worse only for results with an unambiguous direction (lower peak acceleration, fewer bottom-outs, less speed lost, more minimum wheel load, and so on; the list is \`BETTER\` in the code). Results where the better direction is a matter of taste, such as travel used or sag, are left uncoloured.

Each bike keeps its own rider, springs and damping. If two bikes have different sag, part of any difference between them is set-up, not kinematics. The static values are shown so this can be seen.

### 13.2 Radar chart and composite score

Both are a picture of the table and nothing more; the raw results come first. Up to six results with a clear better direction are used: the test's headline results first, then peak rider acceleration, peak rear tire force and peak foot force. A result that is zero or negative for the first bike is left out. For each one

- where lower is better: \`score = first ÷ this × 100\`
- where higher is better: \`score = this ÷ first × 100\`

clipped to 40–160. The first bike is 100 everywhere and higher is better. A bike with zero where lower is better (for example no rim strikes against the first bike's two) gets 160; zero or below where higher is better gets 40. A missing result counts as 100.

The **radar** draws these scores, one spoke per result.

The **composite score** of a bike is

\`composite = Σ (weight × score) ÷ Σ weight\`

over the same results. The weights are shown beside each result, start at 1 and can be edited (0 removes a result). Equal weights are a neutral starting point, not a judgement about what matters; nothing in the physics says a 10 % lower peak acceleration is worth the same as 10 % less speed lost. The score depends on the weights, on which results are included and on the clipping, and it is relative to the first bike, so it is only meaningful within one comparison. With fewer than three usable results neither the radar nor the score is shown.

### 13.3 Sweep of one input

One input of the current design is changed across a range (default ±20 %, 5 steps; whole numbers for counts) and the selected test is run once per step. Everything else is held fixed, **including air pressures**: sweeping rider mass does not re-set sag, it shows what happens when a heavier rider gets on the same set-up. A step the linkage solver rejects is marked "failed" and left out of the chart. Steps always run from the lower to the higher value, inside the input's allowed range, whichever way round the two limits are entered. The default range is rebuilt when the design changes.

Pivot and linkage point positions can be swept. A point is moved on the drawing with the bike at full extension; the shock's eye-to-eye length follows, exactly as when dragging the point with the shock-length lock off.

### 13.4 Sensitivity

A local one-at-a-time study. Each input is increased by a small step and the test is re-run:

- most inputs: +5 % of the current value
- volume spacers: +1
- head angle: +0.5°
- pivot positions on the frame: +5 mm fore-aft and +5 mm up, separately

The bar for an input is \`(result with the step − result now) ÷ |result now| × 100\`, sorted by size. Steps are clamped to each input's allowed range, and the label beside each bar is the step that was really applied. An input already at the top of its range is stepped down instead (shown with a minus sign). An input whose value is zero, or that has no room to move, is left out and counted in the note under the chart; it is not shown as "no effect".

What this does not tell you: interactions between inputs, anything about steps much larger than the one taken, or what a different starting design would show. Because the steps are in different units (5 % of a pressure against 5 mm of a pivot), the ranking answers "which of these particular nudges matters most", not "which input is most important" in an absolute sense. The step is printed beside each bar for this reason.

### 13.5 Files and links

- **Bike file** (\`.bike.json\`): the design document as described in \`docs/BIKE_FORMAT.md\`. On import every field is checked for type and for a sane range, list sizes are capped, and anything the format does not define is discarded, before anything is replaced (\`docs/BIKE_FORMAT.md\`, "Opening a file"). A file that fails is not opened and the reason is shown. Linkage problems found by the solver are shown as warnings. The same check is applied to a bike in a shared link and to designs saved in the browser by an earlier session.
- **CSV**: every channel at every solver step (4000 rows per simulated second), one header line with names and units, preceded by a comment line with the test, solver version and time step.
- **Run JSON** (\`pbl.suspension.run\`, version 1): test settings, solver version, time step, state at rest, every result with its written definition, events, and the bike. Optionally the full time series.
- **Share link**: the bike and the test settings that differ from defaults, as JSON, compressed with raw DEFLATE and written base64url into the part of the address after \`#\`. Browsers do not send that part to the server. Test settings read from a link are checked against the known settings and clamped to their ranges; unknown ones are dropped. A link longer than 200 000 characters, or one that unpacks to more than 1 MB, is refused. Opening a link replaces the design that was open; that design is kept in the browser and offered back until you choose between the two. Because the solver is deterministic and uses its own math functions (section 2), a link opened elsewhere gives the same numbers for the same solver version. This is checked in one browser engine (Chromium) and in Node; other engines are expected to match and have not been tested.
- **PDF report**: drawn directly as vector text and lines (no screenshot of the page). It contains the geometry and kinematic summary, leverage and anti-squat curves, and for each test that has been run **on the design as it is now**: settings, state at rest, every result, the main charts, the run's notes and the definition of every result, followed by the limitations list. Chart lines are thinned to about 260 buckets per series keeping the lowest and highest sample in each bucket, so peaks survive. Runs made before the design last changed are left out, because they are not this bike's results.

### 13.6 The Bike garage

*(Code: \`apps/suspension-lab/src/garage\`, \`packages/bike-scene/src/garage\`)*

The Bike garage shows every bike in 3D: the Trail bike (the Horst-link layout as it is), the four ready-made bikes, bikes sent from Bike Lab and bikes saved in My Garage. It opens from the top bar, the Design page, the Compare page and with the G key. A design that was changed and is in none of those lists is shown as "The bike you have open".

Opening a bike replaces the design in the whole lab and can be undone. The rider stays the same, except with a bike from My Garage, which comes with the rider it was saved with. A test that was run before keeps showing the bike it was run on and says so. On the Test page the test is run again for the new bike. The bars under "How it rides" are explained in section 14.2.

## 14. Templates

Eight generic layouts are provided: single pivot, linkage-driven single pivot, Horst-link four-bar, split pivot, dual short link, six-bar, high single pivot with idler, and high-pivot four-bar with idler.

They are archetypes with plausible trail and enduro dimensions (29-inch wheels of 375 mm radius, 480 mm reach, 64° head angle, 32-tooth chainring, 10–52 cassette). Pivot positions were placed by hand and then adjusted numerically toward round-number targets for travel, leverage curve and anti-squat. Shock mounts sit exactly one standard shock length apart (230 mm, 210 mm for the split pivot and 205 mm for the single pivot). Air pressures are set so the default 80 kg rider gets 30 % rear and 20 % fork sag. **They are not measurements of any production bike** and should not be read as representing one.

### 14.1 Ready-made bikes

Four bikes come with their own geometry, suspension, tires and weights: downhill (203 mm, dual crown fork, coil, high pivot with an idler), enduro (170 mm), all mountain (150 mm) and cross country (120 mm). They follow what such bikes have in common and are not copies of a production bike. Their tires differ in casing, width and pressure, and with the casing in rolling resistance and grip (section 7.3). Those two are estimates. The small pivot near the axle of the cross country bike stands in for a stay that flexes on most real ones.

### 14.2 How a bike rides

*(Code: \`schema/feel.ts\`, tested in \`test/feel.test.ts\`)*

The side view model knows a bike's travel, springs, damping, weight, tires and gears. It does not know how quickly a bike leans over, how good its brakes are or how big a landing its rider gets away with. The labs and games in which a bike is ridden need that as well, and \`feelOf(design)\` gives it to them. It works out nine factors from the design's own measurements, so nothing has to be saved with a bike, and a change to the design changes them. Each is a comparison with the usual bike, the Horst-link layout, for which every one is exactly 1.

**The tests in this lab do not use these factors.** Of what is described here they use only the rolling resistance and the grip of the tires.

| Factor | What it stands for | Worked out from |
|---|---|---|
| \`pedal\` | Power that gets to the wheel for the same legs | \`1 − 0.0015 (T − T₀)\`, and 0.02 less with an idler |
| \`brakes\` | Braking for the same squeeze | Tire casing, for the brakes usually found with it: 0.88 light, 1 trail, 1.05 enduro, 1.10 downhill |
| \`air\` | Air drag | \`√(bar width) · stack^0.7\`, as a ratio |
| \`quick\` | How fast it leans and its bars answer | \`(b₀/b)^2.5 · (f₀/f)^0.5 · (w₀/w)^0.25\`, times 0.88 with a dual crown fork |
| \`turn\` | How fast it comes round | \`√quick\` |
| \`tightest\` | Radius of the tightest turn | \`(b/b₀)^1.5\` |
| \`landing\` | Height of the hardest landing | \`T/T₀\` |
| \`knock\` | How much rough ground throws it about | \`(T/T₀)^−1.2 · quick^0.2\` |
| \`strike\` | Speed at which a rock head on stops it | \`√(T/T₀)\` times the front wheel's radius ÷ 375 mm |

\`T\` is the mean travel of both ends in mm, \`b\` the wheelbase, \`f = trail · cos(head angle)\` how far the front drops as the bars turn, and \`w\` the weight of both wheels times their radius squared. The zero marks the usual bike. Every factor is kept in a range (\`quick\` from 0.75 to 1.35, for example), so an odd design stays rideable.

| | \`pedal\` | \`brakes\` | \`air\` | \`quick\` | \`turn\` | \`tightest\` | \`landing\` | \`knock\` | \`strike\` |
|---|---|---|---|---|---|---|---|---|---|
| Downhill | 0.92 | 1.10 | 1.02 | 0.81 | 0.90 | 1.03 | 1.27 | 0.72 | 1.13 |
| Enduro | 0.99 | 1.05 | 1.01 | 0.96 | 0.98 | 1.01 | 1.06 | 0.92 | 1.03 |
| Usual bike | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| All mountain | 1.02 | 1.00 | 1.00 | 1.10 | 1.05 | 0.98 | 0.94 | 1.10 | 0.97 |
| Cross country | 1.06 | 0.88 | 0.96 | 1.35 | 1.16 | 0.92 | 0.75 | 1.50 | 0.87 |

The directions are well known: a long, slack bike with heavy wheels is slower to turn and calmer at speed, and more travel takes bigger landings. **The sizes are estimates**, tuned by riding and not fitted to measurements.

**The bars** under "How it rides" and in the bike garage are made from these factors, the roll and grip of the tires, the weight, the wheelbase and the easiest gear. The usual bike, called Trail bike there, is in the middle of each. How long the bars are is chosen so that a difference can be seen. They are not a measurement and do not come from the tests.

## 15. Validation

Automated tests in \`packages/suspension-physics/test\` and \`packages/bike-scene/test\`:

| Check | Reference | Tolerance |
|---|---|---|
| sin, cos, atan, atan2, asin, acos, exp, log, pow | Platform functions | 4e-16 to 2e-15 |
| LU solve with row exchanges | Known solutions | 1e-9 |
| Single pivot axle path | Circle about the pivot | 1e-9 mm |
| Single pivot instant centre | The pivot | 1e-7 mm |
| Single pivot shock length and leverage | Closed-form rotation | 1e-8 |
| Leverage ratio, all templates | Central difference of shock compression | 2e-5 relative |
| Anti-squat, all templates, 3 gears | Graphical IFC construction | 1e-6 % |
| Anti-rise, all templates | Line through brake-body IC | 1e-6 % |
| Chain growth, templates without idler | Direct upper-run path length | 2e-4 mm |
| BB-concentric pivot, equal sprockets | Zero chain growth | 1e-9 mm |
| Dynamic geometry at full extension | Static inputs | 1e-9 |
| Static air spring | Boyle's law; equal pressures at port | 1e-8 |
| Dynamic spring, n = 1 | Static isothermal curve | 1e-6 N |
| Spring energy | Numerical derivative equals force | 1e-5 relative |
| Damper | Stated slopes; opposes motion | – |
| Friction | Holds at rest; slides at Coulomb force; creeps near breakaway | – |
| Dyno import | Passes through every measured point; linear between; last slope continued; unit conversion; decimal commas; units on any header row; force-sign convention; a table equal to the two-slope curve reproduces its drop result | 1e-9 N; 0.5 % |
| Tire flat stiffness | 2π p √(ρR) | 10 % near zero, 15 % at 6–12 mm |
| Tire on a narrow cleat | 30–65 % of flat-ground force | – |
| Tire on a square edge | Rearward and upward force | sign |
| **Static sag** | **Hand calculation**: total wheel load = weight; moment balance about the front contact; shock compression from the virtual-work balance at the rear suspension (coil-sprung single pivot) | 1e-5; 1e-4; 0.005 mm |
| **Energy conservation** | All dissipation off, bike bouncing for 3 s with spin and forward speed: drift in kinetic + gravitational + elastic energy relative to peak kinetic energy | 2e-3 |
| **Integrator convergence** | Half the time step | < 1 % on key metrics |
| Drop test | Fall time; 0 g in free fall; returns to rest at sag; higher drop is harsher; sloped landing is gentler | – |
| Histogram, FFT, Welch PSD | Sums to 100 %; sine lands in the right bin; PSD integrates to the mean square | 1e-9; 1e-6; 1 % |
| Every test on a template | All metrics and channels finite; every metric has a written definition; static balance converged | – |
| Static setup | Lower target sag gives higher recommended pressure; target reached | 0.5 % sag |
| Square edge | Taller edge costs more speed; rearward path helps the high-pivot bike and not the near-vertical one | – |
| Bumps, rock garden | Speed held; braking makes the fork ride deeper; same seed gives identical results; bigger rocks are rougher | – |
| Tire grip | A locked rear wheel on each casing slows the bike in proportion to its grip; a trail tire changes nothing | 0.035; exact |
| How a bike rides | Exactly 1 for the usual bike; right order and a clear gap between the ready-made bikes; inside its range for every template and for odd designs | exact; – |
| Climbing | Requested power delivered within 2 %; speed consistent with power balance within 7 %; suspension loss positive and small | – |
| Compressions | Load factor equals the formula; more load uses more travel | 1e-9 |
| Braking | Deceleration near the request; rear-only braking skids the rear tire | – |
| Jump | Slow lands short, design speed reaches the landing, fast overshoots; a jump that is rolled over reports no landing; bottom-outs on the lip are not counted as landing bottom-outs | – |
| Measured window | Covers every bump when the last one reaches past the nominal length | 0.2 m |
| Bike check | Every template passes unchanged; missing and empty sections are completed from defaults; 16 kinds of wrong type, missing part and out-of-range value are refused with a reason; list sizes are capped; an accepted bike never throws in the linkage solver | – |
| Strength: force in the shock, every template | Wheel force × leverage ratio | 2 % |
| Strength: single pivot | Balance of the swingarm by hand | 2 % shock, 5 % pivot |
| Strength: pull of the chain, idler on the frame and on each moving part | Growth of the chain × leverage ratio | 60 N of 3000 N |
| Strength: all forces | Nothing left over at the held node; twice the force gives twice the stress | 1 N |
| Strength, every template and ready-made bike | Under its limits; a rear end that is too light is over them | – |
| Adding a pivot, every part of every template and ready-made bike | Still one way to move; taking it out again gives the linkage it was | – |
| Taking a pivot out, six bikes, and every added rocker | Nothing touches, within its strength limits, travel within 12 % | – |
| Adding a shock rocker, nine bikes | Nothing touches, within its strength limits, travel within 12 % | – |
| Can be built, every template and ready-made bike | Nothing touches; a shock through the tube, a mount out of reach and a wheel that is too big are found | – |
| Invalid linkages | Rejected with a specific message | – |
| Repeatability | Two runs bit-identical (kinematics and dynamics) | exact |
| Regression | Stored key kinematic metrics per template | 6 significant figures |

## 16. Known limitations

- Side-view only. No lateral dynamics. Cornering is a load factor (section 11.6).
- Rigid parts, ideal pivots.
- **Passive rider** (section 8). Absolute peak forces and accelerations are higher than a skilled rider would experience. The jump test adds an external in-air torque to stand in for rider control (section 11.8); the braking test has a bracing setting (section 11.7).
- Rider constants, tire casing terms (stiffness, rolling resistance and grip), the carcass kink limit and chain stiffness are estimates (sections 6.5, 7.2, 7.3, 8).
- How a bike turns, brakes and lands in the riding labs and games comes from factors with estimated sizes (section 14.2).
- Mass distribution within the frame and linkage is estimated; only totals are inputs.
- Freehub engagement is instant. The saddle cannot lift off.
- Port flow in the air spring during dynamic events is ignored.
- Damper curves are generic two-slope curves unless a dyno table is imported. An imported curve is used as a pure function of shaft speed: no hysteresis, cavitation, heat fade or adjuster "clicks" (section 6.3).
- Fork compression paired with rear travel in the kinematic charts is an assumed mapping (section 3.3).
- Anti-squat and anti-rise depend on an assumed CoM (section 3.4).
- The kinematic pedal-kickback chart is geometric, with a non-rotating wheel (section 3.8).
- The composite score is a weighted summary relative to the first bike, with arbitrary (editable) weights (section 13.2). Sensitivity is local and one input at a time (section 13.4).
- Compared bikes keep their own set-up; sweeps hold pressures fixed (sections 13.1, 13.3).
- The 3D replay is a picture of the side-view result. Lean in berms is not drawn.
- Strength and side flex (section 11.10) use estimated sizes and materials. Flex does not change how the bike rides in the other tests.
`,o=t(),s=e=>e.toLowerCase().replace(/`/g,``).replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``);function c(e){let t=[],n=``,r=!1,i=e.trim().replace(/^\|/,``).replace(/\|$/,``);for(let e of i)e==="`"&&(r=!r),e===`|`&&!r?(t.push(n.trim()),n=``):n+=e;return t.push(n.trim()),t}function l(e){let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],r=new Map,i=0;for(;i<t.length;){let e=t[i];if(!e.trim()){i++;continue}if(e.startsWith("```")){let e=[];for(i++;i<t.length&&!t[i].startsWith("```");)e.push(t[i++]);i++,n.push({type:`code`,text:e.join(`
`)});continue}let a=/^(#{1,4})\s+(.*)$/.exec(e);if(a){let e=a[2].trim(),t=s(e),o=r.get(t)??0;r.set(t,o+1),o&&(t=`${t}-${o}`),n.push({type:`heading`,level:a[1].length,text:e,id:t}),i++;continue}if(e.trim().startsWith(`|`)&&i+1<t.length&&/^\s*\|?\s*:?-{2,}/.test(t[i+1])){let r=c(e);i+=2;let a=[];for(;i<t.length&&t[i].trim().startsWith(`|`);)a.push(c(t[i++]));n.push({type:`table`,head:r,rows:a});continue}let o=/^\s*[-*]\s+(.*)$/.exec(e),l=/^\s*\d+\.\s+(.*)$/.exec(e);if(o||l){let e=!o,r=e?/^\s*\d+\.\s+(.*)$/:/^\s*[-*]\s+(.*)$/,a=[];for(;i<t.length;){let e=r.exec(t[i]);if(e)a.push(e[1]);else if(t[i].trim()&&/^\s{2,}\S/.test(t[i])&&a.length)a[a.length-1]+=` `+t[i].trim();else break;i++}n.push({type:`list`,ordered:e,items:a});continue}let u=[];for(;i<t.length&&t[i].trim()&&!t[i].startsWith("```")&&!/^#{1,4}\s/.test(t[i])&&!/^\s*[-*]\s+/.test(t[i])&&!/^\s*\d+\.\s+/.test(t[i])&&!t[i].trim().startsWith(`|`);)u.push(t[i++].trim());u.length===0&&u.push(t[i++].trim()),n.push({type:`para`,text:u.join(` `)})}return n}function u(e){let t=[],n=/(`[^`]+`)|(\*\*[^*]+(?:\*[^*]+)*\*\*)|(\*[^*\s][^*]*\*)|(\[[^\]]+\]\([^)\s]+\))/g,r=0,a,s=0;for(;a=n.exec(e);){a.index>r&&t.push(e.slice(r,a.index));let n=a[0];if(a[1])t.push((0,o.jsx)(`code`,{children:n.slice(1,-1)},s++));else if(a[2])t.push((0,o.jsx)(`strong`,{children:u(n.slice(2,-2))},s++));else if(a[3])t.push((0,o.jsx)(`em`,{children:u(n.slice(1,-1))},s++));else{let e=/^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(n),r=e[2];/^https?:\/\//.test(r)?t.push((0,o.jsx)(`a`,{href:r,target:`_blank`,rel:`noreferrer noopener`,children:e[1]},s++)):r.startsWith(`#`)?t.push((0,o.jsx)(`a`,{href:r,children:e[1]},s++)):t.push((0,o.jsx)(i.Fragment,{children:e[1]},s++))}r=a.index+n.length}return r<e.length&&t.push(e.slice(r)),t}function d(e){return e.filter(e=>e.type===`heading`).map(e=>({level:e.level,text:e.text,id:e.id}))}function f(e){let t=e.idPrefix??``;return(0,o.jsx)(o.Fragment,{children:e.blocks.map((e,n)=>{switch(e.type){case`heading`:{let r=e.level===1?`h1`:e.level===2?`h2`:e.level===3?`h3`:`h4`;return(0,o.jsx)(r,{id:t+e.id,children:u(e.text)},n)}case`para`:return(0,o.jsx)(`p`,{children:u(e.text)},n);case`code`:return(0,o.jsx)(`pre`,{className:`md-eq`,children:e.text},n);case`list`:{let t=e.ordered?`ol`:`ul`;return(0,o.jsx)(t,{children:e.items.map((e,t)=>(0,o.jsx)(`li`,{children:u(e)},t))},n)}case`table`:return(0,o.jsx)(`div`,{className:`md-table`,children:(0,o.jsxs)(`table`,{children:[(0,o.jsx)(`thead`,{children:(0,o.jsx)(`tr`,{children:e.head.map((e,t)=>(0,o.jsx)(`th`,{children:u(e)},t))})}),(0,o.jsx)(`tbody`,{children:e.rows.map((e,t)=>(0,o.jsx)(`tr`,{children:e.map((e,t)=>(0,o.jsx)(`td`,{children:u(e)},t))},t))})]})},n)}})})}var p=l(a),m=d(p).filter(e=>e.level===2);function h(){let e=(0,i.useRef)(null),[t,a]=(0,i.useState)(`limits`),s=(0,i.useMemo)(()=>[{id:`limits`,text:`Model limitations`},{id:`shortcuts`,text:`Keyboard shortcuts`},...m.map(e=>({id:`m-${e.id}`,text:e.text}))],[]);(0,i.useEffect)(()=>{let t=e.current;if(!t)return;let n=()=>{let e=t.getBoundingClientRect().top+90,n=s[0].id;for(let t of s){let r=document.getElementById(t.id);r&&r.getBoundingClientRect().top<=e&&(n=t.id)}a(n)};return t.addEventListener(`scroll`,n,{passive:!0}),()=>t.removeEventListener(`scroll`,n)},[s]);let c=e=>document.getElementById(e)?.scrollIntoView({block:`start`,behavior:`smooth`});return(0,o.jsxs)(`div`,{className:`methods`,ref:e,children:[(0,o.jsxs)(`nav`,{className:`methods-index`,"aria-label":`Sections`,children:[(0,o.jsx)(`div`,{className:`pbl-micro`,children:`On this page`}),s.map(e=>(0,o.jsx)(`button`,{type:`button`,"data-active":e.id===t,onClick:()=>c(e.id),children:e.text},e.id))]}),(0,o.jsxs)(`div`,{className:`methods-inner`,children:[(0,o.jsx)(`div`,{className:`pbl-micro`,children:`Model limitations`}),(0,o.jsx)(`h1`,{id:`limits`,children:`What this tool does and does not model`}),(0,o.jsx)(`dl`,{className:`limits`,children:r.map(([e,t])=>(0,o.jsxs)(`div`,{children:[(0,o.jsx)(`dt`,{children:e}),(0,o.jsx)(`dd`,{children:t})]},e))}),(0,o.jsx)(`div`,{className:`pbl-micro`,style:{marginTop:40},children:`Reference`}),(0,o.jsx)(`h1`,{id:`shortcuts`,children:`Keyboard shortcuts`}),(0,o.jsx)(`dl`,{className:`keys`,children:n.map(([e,t])=>(0,o.jsxs)(`div`,{children:[(0,o.jsx)(`dt`,{className:`pbl-mono`,children:e}),(0,o.jsx)(`dd`,{children:t})]},e))}),(0,o.jsx)(`div`,{className:`pbl-micro`,style:{marginTop:40},children:`Methods`}),(0,o.jsx)(`article`,{className:`md`,children:(0,o.jsx)(f,{blocks:p,idPrefix:`m-`})})]})]})}export{h as MethodsStage};