import type { PhysicsTopic } from "./types";
import { PHYSICS_IMAGES } from "../../assets/assetPaths";

export const MECHANICS_THERMO_TOPICS: PhysicsTopic[] = [
  {
    id: "kinematics-projectile",
    name: "Kinematics, Vectors & Projectile Motion",
    domain: "Mechanics",
    gradeLevel: "Class 11",
    subtitle: "1D/2D motion, SUVAT equations, relative velocity, and parabolic trajectories",
    image: PHYSICS_IMAGES.kinematicsAtlas,
    whatIsIt:
      "Kinematics is the mathematical description of motion—tracking position, displacement, velocity, and acceleration in time without referencing the forces causing the motion—combined with vector algebra to resolve 2D trajectories.",
    whereApplied:
      "Applies to any point mass or center of mass moving under uniform or variable acceleration in 1D straight lines, vertical free-fall, river-boat relative motion, and 2D projectile motion near Earth's surface.",
    purpose:
      "To predict future position, velocity, time of flight, maximum height, and horizontal range from initial launch conditions and acceleration vectors.",
    keyMetrics: [
      { label: "Standard Gravity (g)", value: "9.8 m/s² (~9.81 m/s²)" },
      { label: "Time of Flight (T)", value: "2u sinθ / g" },
      { label: "Max Horizontal Range", value: "Rmax = u² / g (at θ = 45°)" },
      { label: "Max Height (Hmax)", value: "u² sin²θ / (2g)" },
      { label: "Complementary Angles", value: "θ and (90° − θ) give equal R" },
      { label: "Top of Trajectory Speed", value: "v = u cosθ (vy = 0, a = g ↓)" },
    ],
    howItWorks: [
      "Reference Frame & Resolution: Choose an orthogonal coordinate system (x horizontal, y vertical) and resolve initial velocity u into independent components ux = u cosθ and uy = u sinθ.",
      "Horizontal Independence: With negligible air drag, horizontal acceleration ax = 0, so ux = u cosθ remains strictly constant throughout the flight (x = u cosθ · t).",
      "Vertical Uniform Acceleration: Vertical motion obeys ay = −g uniformly: velocity drops linearly until vy = 0 at peak height (time to apex t = u sinθ / g), then accelerates downward symmetrically.",
      "Parabolic Equation of Trajectory: Eliminating time t yields y = x tanθ − (g x²) / (2 u² cos²θ), proving the path is an inverted parabola.",
      "Relative Velocity: For two moving objects A and B (such as rain–umbrella or boat–river crossing), v_AB = v_A − v_B gives the exact apparent velocity vector.",
    ],
    types: [
      {
        name: "Uniform vs. Non-Uniform Acceleration (1D)",
        description:
          "Constant acceleration uses algebraic SUVAT equations (v = u + at, s = ut + ½at²); variable acceleration requires calculus integration (v = ∫a dt, x = ∫v dt) and differentiation (a = dv/dt = v dv/ds).",
      },
      {
        name: "Ground-to-Ground Oblique Projectile",
        description:
          "Launched at angle θ above level ground: symmetrical ascent/descent, landing speed equals launch speed u, and range peaks at θ = 45°.",
      },
      {
        name: "Horizontal Launch from Height h",
        description:
          "Launched horizontally (uy = 0) from cliff height h: time to hit ground t = √(2h/g) depends ONLY on height h (independent of horizontal speed u), and range R = u√(2h/g).",
      },
      {
        name: "Scalar Dot vs. Vector Cross Product",
        description:
          "Dot product A·B = AB cosθ gives scalar projections & work; Cross product A×B = AB sinθ n̂ gives perpendicular vectors (torque, angular momentum, Lorentz force).",
      },
    ],
    overview:
      "Kinematics describes how objects move using displacement, velocity, acceleration, and graphs. Resolving 2D motion into orthogonal horizontal (constant speed) and vertical (constant −g) components reduces complex projectile trajectories into simple 1D equations.",
    keyPrinciples: [
      "Horizontal and vertical components of 2D projectile motion are completely independent except for sharing common time t.",
      "Slope of displacement–time (x–t) graph gives velocity; slope of velocity–time (v–t) graph gives acceleration.",
      "Area under a v–t curve equals displacement (signed) or distance (magnitude); area under an a–t curve equals change in velocity (Δv).",
      "For a freely falling body starting from rest, distances covered in consecutive equal seconds follow Galileo's odd-number ratio 1 : 3 : 5 : 7.",
    ],
    concepts: [
      {
        name: "Four Equations of Uniformly Accelerated Motion",
        formula: "v = u + at  |  s = ut + ½at²  |  v² = u² + 2as  |  sn = u + (a/2)(2n − 1)",
        explanation:
          "Relates initial velocity u, final velocity v, constant acceleration a, displacement s, and distance covered specifically in the n-th second sn.",
        examNote:
          "Only valid when acceleration vector a is strictly CONSTANT in both magnitude and direction.",
      },
      {
        name: "Projectile Trajectory, Range & Peak Height",
        formula: "R = u² sin(2θ) / g  |  H = u² sin²θ / (2g)  |  R = 4H cotθ",
        explanation:
          "Links range R and maximum height H directly via angle θ; at θ = 45°, R = 4H. At Hmax, kinetic energy is ½m(u cosθ)² = K₀ cos²θ.",
        examNote:
          "A projectile launched at 30° and 60° at the same speed achieves the exact same horizontal range R, though 60° flies higher and longer.",
      },
      {
        name: "Vector Addition & Triangle/Parallelogram Law",
        formula: "R = √(A² + B² + 2AB cosθ)  |  tanα = (B sinθ) / (A + B cosθ)",
        explanation:
          "Combines two vectors inclined at angle θ into resultant magnitude R and angle α relative to vector A.",
        examNote:
          "Minimum number of unequal coplanar vectors whose resultant can be zero is 3 (forming a closed triangle); non-coplanar is 4.",
      },
      {
        name: "Relative Motion (River Crossing & Rain)",
        formula: "v_AB = v_A − v_B  |  Shortest time: t_min = d / v_boat",
        explanation:
          "To cross a river in minimum time, steer straight perpendicular to the current; to cross along the shortest path (zero drift), angle upstream at sinθ = v_river / v_boat.",
      },
    ],
    equationsAndUnits: {
      coreEquations: "v = dr/dt; a = dv/dt; R = u² sin(2θ)/g; y = x tanθ − gx²/(2u² cos²θ)",
      siUnitsAndDimensions:
        "Displacement: m [L]; Velocity: m/s [LT⁻¹]; Acceleration: m/s² [LT⁻²]; Angle: rad [dimensionless].",
      realWorldApplications:
        "Ballistics, rocket launch staging, sports biomechanics (javelin/long jump), drone navigation in crosswinds, and radar tracking.",
    },
    dimensionalAndVectorNotes:
      "Always assign + upward and − downward consistently (so g = −9.8 m/s² when upward is positive). Distance ≥ |Displacement| always; equality holds only for unidirectional straight-line motion without reversal.",
    commonMistakes: [
      "Assuming velocity is zero at the highest point of an oblique projectile: only vy = 0, while vx = u cosθ and acceleration g (downward) remain non-zero!",
      "Confusing average speed (total distance / time) with magnitude of average velocity (net displacement / time).",
      "Using SUVAT equations when acceleration varies with time or position (e.g., a = kt).",
    ],
    quickFacts: [
      "At the highest point of a projectile, the angle between velocity (horizontal) and acceleration (vertical) is exactly 90°.",
      "To throw a ball to maximum horizontal distance R, launch at 45°; maximum height achieved in that throw is R/4.",
      "If a body travels equal distances at speeds v₁ and v₂, average speed = harmonic mean 2v₁v₂ / (v₁ + v₂).",
      "For equal time intervals at v₁ and v₂, average speed = arithmetic mean (v₁ + v₂) / 2.",
      "Time of ascent equals time of descent only when air resistance is negligible and launch/landing heights match.",
    ],
  },
  {
    id: "laws-of-motion-friction",
    name: "Newton's Laws, Friction & Circular Banking",
    domain: "Mechanics",
    gradeLevel: "Class 11",
    subtitle: "Inertia, F = ma, impulse–momentum, static/kinetic friction, and centripetal dynamics",
    image: "/images/physics/laws-of-motion-friction.svg",
    whatIsIt:
      "Classical dynamics governed by Newton's three laws of motion—explaining how net unbalanced forces change linear momentum, how contact surfaces resist sliding via friction, and how centripetal forces curve paths into circles.",
    whereApplied:
      "Governs blocks on inclined planes, pulley–Atwood machines, rocket propulsion, recoil of guns, vehicle cornering on banked highways, and conical pendulums.",
    purpose:
      "To relate all external forces acting on a body (via a Free-Body Diagram) to its resulting linear or centripetal acceleration and momentum conservation.",
    keyMetrics: [
      { label: "Newton's 2nd Law", value: "F_net = dp/dt = m a" },
      { label: "Static vs. Kinetic Friction", value: "fs ≤ μs N  |  fk = μk N (μs > μk)" },
      { label: "Centripetal Force", value: "Fc = m v² / r = m ω² r" },
      { label: "Ideal Road Banking Angle", value: "tanθ = v² / (r g)" },
      { label: "Angle of Repose", value: "θ_r = tan⁻¹(μs)" },
      { label: "1 Newton (SI) in CGS", value: "1 N = 10⁵ dyne" },
    ],
    howItWorks: [
      "Free-Body Diagram (FBD): Isolate the object and draw every real force acting ON it (weight mg downward, normal N perpendicular to surface, tension T along strings, friction f opposing impending/actual relative slip).",
      "Newton's 1st & 2nd Law: Resolve forces along perpendicular axes; along non-accelerating axes ∑F = 0, and along the acceleration axis ∑F = ma.",
      "Action–Reaction Pairs: Newton's 3rd law ensures every interaction creates equal, opposite forces acting on TWO DIFFERENT bodies (so they never cancel each other out on one FBD).",
      "Self-Adjusting Friction: Static friction matches applied tangential force automatically up to f_max = μs N; once sliding begins, resistance drops slightly to constant kinetic friction fk = μk N.",
      "Circular Cornering: On a flat road, static friction provides mv²/r (v_max = √(μrg)); banking the road tilts normal force N inward so its horizontal component N sinθ curves the car safely without relying on tire friction.",
    ],
    types: [
      {
        name: "Inertial vs. Non-Inertial Frames",
        description:
          "Newton's laws hold directly in inertial (unaccelerated) frames; accelerating frames (like an accelerating elevator or rotating carousel) require adding pseudo/fictitious forces (−m a_frame or centrifugal mω²r).",
      },
      {
        name: "Static, Limiting & Kinetic Friction",
        description:
          "Static friction (0 to μs N) prevents motion; Limiting friction is the peak threshold just before slip; Kinetic/Sliding friction (μk N) opposes active sliding; Rolling friction is much smaller (μ_roll ≪ μ_k).",
      },
      {
        name: "Impulse & Variable-Mass Rockets",
        description:
          "Impulse J = F_avg Δt = ∫F dt = Δp changes momentum rapidly; Rocket thrust F_thrust = v_rel (dm/dt) obeys momentum conservation.",
      },
      {
        name: "Apparent Weight in an Elevator",
        description:
          "Moving up with acceleration a: N = m(g + a); moving down with acceleration a: N = m(g − a); free fall (a = g): N = 0 (weightlessness).",
      },
    ],
    overview:
      "Dynamics connects force to motion. Through Free-Body Diagrams, linear momentum conservation, friction laws, and centripetal kinematics, Newton's laws predict everything from rocket exhaust thrust to safe highway curve banking.",
    keyPrinciples: [
      "Newton's 1st Law defines inertia and inertial reference frames; 2nd Law (F = dp/dt) quantifies force; 3rd Law describes paired interactions.",
      "Law of Conservation of Linear Momentum: If net external force ∑F_ext = 0, total momentum ∑p remains strictly constant regardless of internal explosions or collisions.",
      "Friction depends on normal reaction N and surface roughness—it is essentially INDEPENDENT of apparent contact area.",
      "Centripetal force is not a new fundamental force; it is the net inward role played by tension, gravity, normal force, or friction.",
    ],
    concepts: [
      {
        name: "Atwood Machine & Connected Blocks",
        formula: "a = (m₂ − m₁)g / (m₁ + m₂)  |  T = 2m₁m₂ g / (m₁ + m₂)",
        explanation:
          "For two masses over a frictionless massless pulley, the heavier mass pulls the system down while string tension T stays uniform throughout a massless rope.",
      },
      {
        name: "Inclined Plane & Angle of Repose",
        formula: "N = mg cosθ  |  a_smooth = g sinθ  |  μs = tan(θ_repose)",
        explanation:
          "Weight splits into mg sinθ down the slope and mg cosθ into the surface; a block begins sliding spontaneously when slope angle reaches θ_repose = tan⁻¹(μs).",
      },
      {
        name: "Safe Turn Speed on Flat vs. Banked Curves",
        formula: "v_flat = √(μrg)  |  v_ideal_bank = √(rg tanθ)  |  v_max = √[rg(μ + tanθ)/(1 − μ tanθ)]",
        explanation:
          "Banking a curved road at tanθ = v²/(rg) eliminates sideways tire friction completely at design speed v; combined banking + friction raises the safe speed limit substantially.",
        examNote:
          "In vertical circular motion (bucket/roller coaster), minimum speed at the top to keep string taut is √(gr), requiring √(5gr) at the bottom!",
      },
      {
        name: "Conservation of Momentum & Recoil",
        formula: "m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂  |  v_gun = −(m_bullet / M_gun) v_bullet",
        explanation:
          "Because internal firing forces cancel internally, total momentum stays zero—giving the heavy gun a small backward recoil speed.",
      },
    ],
    equationsAndUnits: {
      coreEquations: "F = dp/dt; J = Δp; f ≤ μN; tanθ = v²/(rg); v_top_min = √(gr)",
      siUnitsAndDimensions:
        "Force: N (kg·m/s²) [MLT⁻²]; Momentum / Impulse: N·s or kg·m/s [MLT⁻¹]; Coefficient of friction μ: dimensionless.",
      realWorldApplications:
        "ABS anti-lock braking (keeping static μs > kinetic μk), rocket staging, banked racetracks and railway curves, airbag impulse cushioning, and centrifuge separation.",
    },
    dimensionalAndVectorNotes:
      "Always pull a heavy lawn roller rather than pushing it: pulling adds an upward vertical component F sinθ that reduces normal force N = mg − F sinθ and lowers friction, whereas pushing increases N = mg + F sinθ.",
    commonMistakes: [
      "Assuming centripetal force does work on an orbiting body: because Fc is always 90° to velocity v, centripetal work is ALWAYS ZERO in uniform circular motion.",
      "Thinking action and reaction cancel out: they act on DIFFERENT objects so they never cancel inside one body's FBD.",
      "Using f = μs N whenever an object is stationary: static friction equals the applied parallel force and only equals μs N at the instant of impending slip.",
    ],
    quickFacts: [
      "Airbags and padded catchers' mitts reduce peak impact force by increasing collision time Δt for the same momentum change Δp (F = Δp/Δt).",
      "A cyclist leans inward at angle tanθ = v²/(rg) so the resultant of normal reaction and friction passes straight through the center of mass.",
      "Vertical loop-the-loop minimum speeds: √(5gr) at bottom, √(3gr) at horizontal side, √(gr) at top (tension T_bottom − T_top = 6mg).",
      "Newton's 2nd law is the real central law: both 1st law (F = 0 → a = 0) and 3rd law (no external force → dp_total/dt = 0) connect directly to it.",
    ],
  },
  {
    id: "work-energy-power",
    name: "Work, Energy, Power & Collisions",
    domain: "Mechanics",
    gradeLevel: "Class 11",
    subtitle: "Scalar work, work–energy theorem, conservative potentials, power, and restitution",
    image: "/images/physics/work-energy-power.svg",
    whatIsIt:
      "The scalar formulation of mechanics analyzing how forces transfer energy into or out of systems via mechanical work, how potential and kinetic energy interconvert, and how momentum and energy behave during collisions.",
    whereApplied:
      "Crucial whenever forces vary with position (springs, gravity), paths are curved (roller coasters, pendulums), or objects collide and rebound in 1D/2D.",
    purpose:
      "To solve complex motion problems effortlessly using scalar conservation laws without needing detailed time or acceleration histories.",
    keyMetrics: [
      { label: "Mechanical Work (Constant F)", value: "W = F · s = F s cosθ" },
      { label: "Work–Energy Theorem", value: "W_net = ΔKE = ½mv² − ½mu²" },
      { label: "Elastic Spring Energy", value: "Us = ½ k x²" },
      { label: "Instantaneous Power", value: "P = dW/dt = F · v" },
      { label: "1 Horsepower (HP)", value: "746 Watts (1 kWh = 3.6 × 10⁶ J)" },
      { label: "Coefficient of Restitution", value: "e = 1 (elastic) · 0 (stick) · (0..1)" },
    ],
    howItWorks: [
      "Work Transfer: A force performs positive work when it has a component along displacement (θ < 90°), zero work at 90°, and negative work when opposing motion (like friction).",
      "Work–Energy Link: Net work done by ALL forces (conservative + non-conservative) equals the exact change in the object's kinetic energy.",
      "Conservative Potential Energy: Forces whose work is path-independent (gravity, ideal springs, electrostatics) define stored potential energy U where F = −dU/dx.",
      "Mechanical Energy Conservation: If non-conservative dissipative forces (friction, drag) do zero work, total mechanical energy E = K + U stays constant at every point.",
      "Collisions & Restitution: Total linear momentum is conserved in ALL short-duration collisions; coefficient of restitution e = (v₂ − v₁)/(u₁ − u₂) measures how much kinetic energy survives rebound.",
    ],
    types: [
      {
        name: "Conservative vs. Non-Conservative Forces",
        description:
          "Conservative (gravity, spring, electrostatic): closed-loop work = 0, path-independent, reversible stored U. Non-conservative (friction, viscosity): closed-loop work ≠ 0, dissipates energy into heat.",
      },
      {
        name: "Elastic Collision (e = 1)",
        description:
          "Both linear momentum AND total kinetic energy are conserved (e.g., billiard balls or gas molecules). Equal-mass head-on elastic collision swaps velocities completely!",
      },
      {
        name: "Inelastic & Perfectly Inelastic Collisions (0 ≤ e < 1)",
        description:
          "Momentum stays conserved, but some KE turns into heat, sound, or deformation. At e = 0 (perfectly inelastic, e.g., bullet embedding in block), bodies stick together with MAXIMUM KE loss.",
      },
      {
        name: "Oblique 2D Elastic Collision (Equal Masses)",
        description:
          "When a moving sphere strikes an identical stationary sphere elastically off-center, the two spheres ALWAYS scatter at exactly 90° to each other (θ₁ + θ₂ = 90°).",
      },
    ],
    overview:
      "Work, energy, and power shift perspective from vector accelerations to scalar energy bookkeeping—solving curved tracks, variable spring forces, machines, and collisions with elegance.",
    keyPrinciples: [
      "Work–Energy Theorem holds universally for ALL forces (constant, variable, conservative, and dissipative) in inertial frames.",
      "Total energy in the universe is always conserved; mechanical energy (K + U) is conserved specifically when W_non-conservative = 0.",
      "Restoring conservative force points toward decreasing potential energy: F = −dU/dx (stable equilibrium at U_min; unstable at U_max).",
      "If two bodies have equal kinetic energy, the heavier body has larger momentum (p = √(2mK)); if they have equal momentum, the lighter body has larger KE (K = p² / 2m).",
    ],
    concepts: [
      {
        name: "Variable Force & Spring Potential Energy",
        formula: "W = ∫ F(x) dx  |  F_spring = −kx  |  Us = ½kx²",
        explanation:
          "Area under the Force–Displacement curve equals work done; stretching or compressing an ideal spring by x stores ½kx² regardless of sign.",
        examNote:
          "Doubling a spring's stretch quadruples stored potential energy (U ∝ x²).",
      },
      {
        name: "Kinetic Energy vs. Linear Momentum Relation",
        formula: "KE = p² / (2m)  |  p = √(2m · KE)",
        explanation:
          "Essential shortcut for percentage-change MCQs: if momentum increases by 100% (doubled), kinetic energy becomes 4× (increases by 300%).",
        examNote:
          "For small changes (<5%), ΔK/K ≈ 2(Δp/p) and Δp/p ≈ ½(ΔK/K).",
      },
      {
        name: "1D Head-On Elastic Collision Velocities",
        formula: "v₁ = [(m₁−m₂)u₁ + 2m₂u₂] / (m₁+m₂)  |  v₂ = [(m₂−m₁)u₂ + 2m₁u₁] / (m₁+m₂)",
        explanation:
          "Special cases: equal masses exchange speeds; a light ping-pong ball hitting a stationary wall rebounds at −u while wall stays still; a heavy truck hitting a stationary marble keeps speed u while marble shoots ahead at 2u.",
      },
      {
        name: "Bouncing Ball Height & Loss on Floor",
        formula: "h_n = e^(2n) h₀  |  Total distance = h₀ (1 + e²)/(1 − e²)",
        explanation:
          "A ball dropped from h₀ rebounds to h₁ = e²h₀ after 1st bounce and loses ΔK/K = (1 − e²) fraction of kinetic energy per impact.",
      },
    ],
    equationsAndUnits: {
      coreEquations: "W = ∫F·ds; K = ½mv² = p²/2m; P = F·v; e = (v₂−v₁)/(u₁−u₂)",
      siUnitsAndDimensions:
        "Work & Energy: Joule (J = N·m = kg·m²/s²) [ML²T⁻²]; Power: Watt (J/s) [ML²T⁻³]; Spring constant k: N/m [MT⁻²].",
      realWorldApplications:
        "Hydroelectric dams (mgh → turbine electrical power), regenerative braking, ballistic pendulums, car crumple zones, and particle accelerator collisions.",
    },
    dimensionalAndVectorNotes:
      "Work and energy are true scalars even though they arise from vector dot products (F·s and F·v). Always measure potential energy relative to a declared zero reference level.",
    commonMistakes: [
      "Saying a person holding a heavy suitcase stationary on their head does mechanical physics work: since displacement s = 0 (or force ⊥ horizontal walk), gravity and normal force do ZERO mechanical work!",
      "Thinking kinetic energy is conserved in a ballistic pendulum where a bullet sticks in wood: momentum is conserved ONLY during the instantaneous impact, then mechanical energy is conserved ONLY during the subsequent swing.",
      "Forgetting that power = F·v = Fv cosθ, so upward pumping requires extra kinetic power ½ρAv³ when water exits at speed v.",
    ],
    quickFacts: [
      "1 eV (electron-volt) = 1.6 × 10⁻¹⁹ J; 1 kWh = 3.6 × 10⁶ J = 3.6 MJ.",
      "Work done by centripetal force in circular motion is ALWAYS 0; work done by static friction can be positive, negative, or zero (zero if no slip relative to ground, positive on an accelerating conveyor belt!).",
      "A machine delivering constant power P accelerates a car from rest with displacement s ∝ t^(3/2) and speed v ∝ t^(1/2).",
      "In a perfectly inelastic collision (e = 0) with a stationary target, fraction of KE lost = m₂ / (m₁ + m₂).",
    ],
  },
  {
    id: "rotational-gravitation",
    name: "Rotational Dynamics & Gravitation",
    domain: "Mechanics",
    gradeLevel: "Class 11 & 12",
    subtitle: "Torque, moment of inertia, angular momentum, Kepler's laws, and satellite orbits",
    image: "/images/physics/rotational-gravitation.svg",
    whatIsIt:
      "Rotational mechanics extends Newton's laws to rigid extended bodies spinning about axes (replacing mass with Moment of Inertia I and force with Torque τ), paired with Newton's Universal Gravitation governing planetary and satellite orbits.",
    whereApplied:
      "Governs rolling cylinders/spheres down inclines, figure-skater spin speedups, gyroscopes, planetary orbital periods, geostationary satellites, and escape velocity from planets.",
    purpose:
      "To calculate rotational stability, rolling race winners, orbital speeds, gravitational potential wells, and angular momentum conservation across cosmic and mechanical scales.",
    keyMetrics: [
      { label: "Universal Gravitation G", value: "6.674 × 10⁻¹¹ N·m²/kg²" },
      { label: "Earth Escape Speed (ve)", value: "11.2 km/s (√2 × v_orbital)" },
      { label: "Low-Earth Orbital Speed", value: "v₀ ≈ 7.9 km/s (T ≈ 84.6 min)" },
      { label: "Geostationary Orbit Height", value: "~35,786 km (T = 24 hours)" },
      { label: "Parallel Axis Theorem", value: "I = I_cm + M d²" },
      { label: "Rotational Analogues", value: "τ = Iα  |  L = Iω  |  K = ½Iω²" },
    ],
    howItWorks: [
      "Moment of Inertia Distribution: Mass positioned farther from the spin axis resists angular acceleration far more strongly (I = ∑mᵢ rᵢ²); hollow hoops have larger I than solid spheres of identical mass and radius.",
      "Rolling Without Slipping: A wheel rolling smoothly has v_cm = ωR and a_cm = αR, splitting its kinetic energy into translational (½mv²) + rotational (½Iω²) and creating an instant zero-velocity pivot at the bottom contact point.",
      "Angular Momentum Conservation: Whenever net external torque τ_ext = 0, total angular momentum L = Iω remains conserved—so pulling arms inward cuts I and speeds ω up dramatically (and Earth speeds up near perihelion!).",
      "Gravitational Potential Well: Attractive gravity creates negative potential energy U = −GMm/r (zero at infinity); total energy E = −GMm/(2r) is negative for bound circular/elliptical orbits and ≥ 0 for escape.",
      "Kepler's Orbital Harmony: Equal areas swept in equal times reflect conservation of angular momentum, while T² ∝ r³ balances gravity GMm/r² against centripetal mω²r.",
    ],
    types: [
      {
        name: "Standard Moments of Inertia (About CM)",
        description:
          "Thin Ring/Hoop = MR²; Solid Disc/Cylinder = ½MR²; Solid Sphere = (2/5)MR²; Hollow Spherical Shell = (2/3)MR²; Thin Rod (center) = (1/12)ML²; Thin Rod (end) = (1/3)ML².",
      },
      {
        name: "Parallel vs. Perpendicular Axis Theorems",
        description:
          "Parallel Axis (any 3D body): I = I_cm + Md². Perpendicular Axis (thin planar lamina ONLY): Iz = Ix + Iy.",
      },
      {
        name: "Variation of Earth's Gravity (g)",
        description:
          "Altitude h: g' = g / (1 + h/R)² ≈ g(1 − 2h/R). Depth d: g' = g(1 − d/R). Latitude λ (rotation): g' = g − ω²R cos²λ (smallest at equator, unaffected at poles).",
      },
      {
        name: "Kepler's Three Planetary Laws",
        description:
          "1. Elliptical orbits with Sun at one focus; 2. Equal areas swept in equal times (dA/dt = L / 2m = const); 3. T² = (4π² / GM) a³.",
      },
    ],
    overview:
      "Combining rigid-body rotation and universal gravitation, this unit shows how mass distribution governs spin and rolling races, while inverse-square gravity binds satellites, moons, and galaxies via angular momentum conservation.",
    keyPrinciples: [
      "Every linear mechanical equation maps 1-to-1 to rotation: x→θ, v→ω, a→α, m→I, F→τ, p→L, K=½mv²→½Iω².",
      "Rolling race down an incline: Acceleration a = g sinθ / (1 + I/MR²)—so Solid Sphere (smallest k²/R² = 2/5) ALWAYS beats Solid Cylinder (1/2), which beats Hollow Ring (1) regardless of mass or radius!",
      "Gravitational force is conservative and central, meaning gravitational torque about the planet's center is zero and orbital angular momentum L is strictly conserved.",
      "Inside a uniform hollow spherical shell, gravitational field is ZERO everywhere and potential is constant.",
    ],
    concepts: [
      {
        name: "Radius of Gyration (k) & Rolling Energy Split",
        formula: "I = M k²  |  K_total = ½mv² (1 + k²/R²)  |  a_incline = g sinθ / (1 + k²/R²)",
        explanation:
          "Fraction of total kinetic energy in rotation is (k²/R²) / (1 + k²/R²); objects with smaller k²/R² convert more potential energy into forward speed and win downhill races.",
      },
      {
        name: "Torque & Angular Momentum Conservation",
        formula: "τ = r × F = Iα = dL/dt  |  I₁ω₁ = I₂ω₂ (when τ_ext = 0)",
        explanation:
          "Because K_rot = L² / (2I), pulling arms inward at constant L decreases I and INCREASES rotational kinetic energy (muscles perform positive internal work!).",
      },
      {
        name: "Satellite Orbital Speed, Period & Energy",
        formula: "v₀ = √(GM / r)  |  T = 2π √(r³ / GM)  |  E = −GMm/(2r) = −K = U/2",
        explanation:
          "Higher orbits move SLOWER and take longer periods; total energy is negative and equal in magnitude to kinetic energy (Binding Energy = +GMm / 2r).",
        examNote:
          "Astronauts inside an orbiting satellite feel weightless NOT because gravity is zero, but because both astronaut and spacecraft are in continuous free-fall with centripetal acceleration g'.",
      },
      {
        name: "Escape Velocity Independence",
        formula: "ve = √(2GM / R) = √(2gR) = √2 · v₀ (surface orbit)",
        explanation:
          "Independent of projectile mass AND launch angle (neglecting air drag); multiplying any surface orbital speed by √2 (~1.414) achieves complete escape to infinity.",
      },
    ],
    equationsAndUnits: {
      coreEquations: "τ = Iα; I = I_cm + Md²; g_d = g(1−d/R); v₀ = √(GM/r); ve = √(2GM/R); T² ∝ r³",
      siUnitsAndDimensions:
        "Torque: N·m [ML²T⁻²]; Moment of Inertia: kg·m² [ML²]; Angular Momentum: kg·m²/s or J·s [ML²T⁻¹]; Gravitational Constant G: [M⁻¹L³T⁻²].",
      realWorldApplications:
        "Flywheel energy storage, gyroscope spacecraft attitude control, GPS & geostationary communication satellites, Hohmann orbital transfers, and binary star mass measurement.",
    },
    dimensionalAndVectorNotes:
      "Torque and angular momentum are axial vectors (directions via right-hand thumb rule); though Torque and Work share dimensions [ML²T⁻²], Torque is a vector (r × F, in N·m) while Work is a scalar (F · s, in Joules).",
    commonMistakes: [
      "Thinking g decreases identically with height and depth: at small h or d, height drops g TWICE as fast (Δg/g = −2h/R) as depth (Δg/g = −d/R)!",
      "Assuming a heavier solid sphere rolls down a ramp faster than a lighter solid sphere: mass and radius BOTH cancel out in a = g sinθ / (1 + k²/R²).",
      "Thinking escape velocity depends on firing straight up vs. 45°: total energy ½mv² − GMm/R = 0 is scalar, so √(2gR) works at ANY non-colliding angle.",
    ],
    quickFacts: [
      "If Earth suddenly shrank to half its radius at constant mass, day length would drop from 24 h to 6 h (since I = (2/5)MR² drops 4×, ω rises 4×!).",
      "Minimum orbital period around any spherical planet of density ρ depends ONLY on density: T_min = √(3π / Gρ).",
      "Geostationary satellites MUST orbit directly above the equator from West to East at ~35,786 km altitude.",
      "Polar satellites orbit low (~500–800 km) North–South for Earth weather mapping and reconnaissance.",
    ],
  },
  {
    id: "elasticity-fluid-mechanics",
    name: "Elasticity, Surface Tension & Fluid Mechanics",
    domain: "Mechanics",
    gradeLevel: "Class 11 & 12",
    subtitle: "Stress–strain moduli, capillary rise, Stokes' viscosity, and Bernoulli's theorem",
    image: "/images/physics/elasticity-fluid-mechanics.svg",
    whatIsIt:
      "Continuum mechanics of deformable solids and flowing fluids—analyzing internal interatomic restoring forces (elasticity), liquid surface cohesive tension, internal fluid friction (viscosity), and conservation of energy in streamlined flow.",
    whereApplied:
      "Explains bridge cable strength, soap-bubble pressures, plant xylem capillary rise, terminal velocity of raindrops, airplane wing lift, and blood flow hemodynamics.",
    purpose:
      "To quantify how solids stretch/compress under load and how liquids and gases flow, exert hydrostatic pressure, climb narrow tubes, and generate lift.",
    keyMetrics: [
      { label: "Young's Modulus (Steel)", value: "Y ≈ 2.0 × 10¹¹ N/m² (Pa)" },
      { label: "Elastic Energy Density", value: "u = ½ × Stress × Strain = ½ Y ε²" },
      { label: "Excess Pressure (Drop / Bubble)", value: "2T/R (drop) · 4T/R (soap bubble)" },
      { label: "Capillary Rise (Jurin's Law)", value: "h = (2T cosθ) / (r ρ g)" },
      { label: "Stokes' Viscous Drag", value: "F = 6 π η r v" },
      { label: "1 Poiseuille (SI) vs. Poise", value: "1 Pa·s = 10 Poise" },
    ],
    howItWorks: [
      "Elastic Hooke Regime: Within the proportional limit, atomic bond displacement creates restoring stress proportional to strain (Stress = Modulus × Strain); breaking stress depends solely on material, NOT cross-section.",
      "Surface Energy Minimization: Molecules at a liquid surface lack top neighbors, creating an inward pull that shrinks surface area to a minimum (spherical drops) and generates excess pressure ΔP = 2T/R inside curved menisci.",
      "Capillary Action: When adhesive attraction to glass exceeds liquid cohesion (acute contact angle θ < 90°, e.g., water in clean glass), the concave meniscus lowers pressure beneath it, pulling liquid up height h = 2T cosθ / (rρg).",
      "Viscous Terminal Speed: Falling through a fluid, downward weight is opposed by upward buoyancy + Stokes drag (6πηrv); once net force hits zero, the sphere falls at steady terminal speed vt ∝ r².",
      "Streamline Bernoulli Flow: By Continuity (A₁v₁ = A₂v₂), constricting a pipe speeds fluid up; by Bernoulli's energy conservation (P + ½ρv² + ρgh = const), faster fluid regions must drop in static pressure.",
    ],
    types: [
      {
        name: "Three Elastic Moduli + Poisson's Ratio",
        description:
          "Young's Modulus Y (tensile length, solids only), Bulk Modulus B (volume pressure, all 3 states; compressibility = 1/B), Shear/Rigidity Modulus η (shape twist, solids only), and Poisson's ratio σ = lateral strain / longitudinal strain (theoretical −1 to 0.5; practical 0 to 0.5).",
      },
      {
        name: "Laminar (Streamline) vs. Turbulent Flow",
        description:
          "Determined by Reynolds Number Re = ρvd / η: smooth parallel layers (Re < 1,000–2,000) vs. chaotic energy-wasting eddies (Re > 3,000).",
      },
      {
        name: "Cohesive vs. Adhesive Meniscus Shapes",
        description:
          "Water–glass (Adhesion > Cohesion): θ < 90°, concave meniscus, wets glass & RISES in capillary. Mercury–glass (Cohesion > Adhesion): θ ≈ 135° (> 90°), convex meniscus, does not wet & DEPRESSES in capillary.",
      },
      {
        name: "Ductile vs. Brittle vs. Elastomer Curves",
        description:
          "Ductile (metals: large plastic region after yield), Brittle (glass/cast iron: breaks right after elastic limit), Elastomers (rubber: huge non-linear elastic stretch with hysteresis loop).",
      },
    ],
    overview:
      "Elasticity and fluid mechanics bridge microscopic intermolecular forces and macroscopic engineering—explaining why steel is more elastic than rubber, why small droplets hold higher pressure, and how speed drops pressure in Bernoulli flow.",
    keyPrinciples: [
      "Steel has a MUCH HIGHER Young's modulus Y than rubber because steel develops larger restoring stress for the same tiny strain (returning faster upon release).",
      "In capillary rise, if the tube is cut shorter than equilibrium height h, water reaches the rim and flattens its meniscus radius R—it NEVER overflows like a fountain!",
      "Surface tension decreases with rising temperature (vanishing at critical temperature) and drops sharply upon adding soap/detergent.",
      "Equation of Continuity (A₁v₁ = A₂v₂) expresses conservation of mass; Bernoulli's theorem expresses conservation of mechanical energy for steady, incompressible, non-viscous, irrotational flow.",
    ],
    concepts: [
      {
        name: "Hooke's Law, Stress–Strain & Wire Elongation",
        formula: "Y = (F L) / (A ΔL)  |  W_stretch = ½ F ΔL  |  Thermal stress = Y α ΔT",
        explanation:
          "Half of the work done stretching a wire is stored as elastic potential energy (½ stress × strain × volume) and if snapped, converts into heat.",
        examNote:
          "Breaking force = Breaking stress × Area, whereas Breaking stress is an intensive material property independent of length or radius.",
      },
      {
        name: "Surface Tension, Soap Bubbles & Coalescence",
        formula: "W = T · ΔA  |  R_merged = (r₁² + r₂²)^(1/2) (isothermal bubble)",
        explanation:
          "A liquid drop has 1 free surface (ΔP = 2T/R) while a soap bubble has 2 free surfaces (ΔP = 4T/R); when small droplets merge into 1 big drop, total surface area drops and latent surface energy releases as heat (warming the drop!).",
        examNote:
          "If two soap bubbles of different radii connect via a tube, the SMALLER bubble (higher ΔP = 4T/r!) pushes air INTO the larger bubble and shrinks!",
      },
      {
        name: "Viscosity, Terminal Velocity & Poiseuille's Law",
        formula: "vt = 2 r² (ρ − σ) g / (9η)  |  Q = π P r⁴ / (8 η L)",
        explanation:
          "Flow rate Q through a narrow pipe scales as r⁴ (Poiseuille's law)—explaining why halving an artery's radius via plaque drops blood flow 16-fold!",
      },
      {
        name: "Bernoulli's Equation & Torricelli's Efflux",
        formula: "P + ½ρv² + ρgh = const  |  v_efflux = √(2gh)  |  Range R = 2√[h(H−h)]",
        explanation:
          "Fluid spouting from a hole depth h below tank surface exits at √(2gh) (same as free fall!); maximum horizontal jet range occurs when the hole is at mid-height (h = H/2).",
      },
    ],
    equationsAndUnits: {
      coreEquations: "Y = FL/(AΔL); h = 2T cosθ/(rρg); vt = 2r²(ρ−σ)g/(9η); P + ½ρv² + ρgh = const",
      siUnitsAndDimensions:
        "Stress / Pressure / Moduli: N/m² = Pa [ML⁻¹T⁻²]; Surface Tension T: N/m or J/m² [MT⁻²]; Coefficient of Viscosity η: Pa·s = N·s/m² [ML⁻¹T⁻¹].",
      realWorldApplications:
        "Venturi flowmeters, carburetors & atomizers, curved spinning baseballs (Magnus effect), airplane airfoil lift, hydraulic lifts (Pascal's law), and detergent stain removal.",
    },
    dimensionalAndVectorNotes:
      "Notice Stress, Pressure, Young's Modulus, Bulk Modulus, Shear Modulus, and Energy Density ALL share the exact same SI unit (N/m² or J/m³) and dimensions [ML⁻¹T⁻²], while Strain and Poisson's ratio are dimensionless.",
    commonMistakes: [
      "Thinking a larger soap bubble blows air into a smaller bubble when connected: excess pressure is INVERSELY proportional to radius (4T/r), so the smaller bubble has higher pressure and inflates the bigger one!",
      "Saying rubber is 'more elastic' than steel: in physics, elasticity measures resistance to deformation (stress/strain = modulus), making steel ~100,000× more elastic than rubber.",
      "Applying Torricelli's v = √(2gh) without considering if the hole is huge compared to the tank (it assumes hole area a ≪ tank area A).",
    ],
    quickFacts: [
      "Archimedes' Principle: Upward buoyant force equals weight of displaced fluid; floating ice with a sealed air bubble melts without changing water level, whereas embedded dense stone lowers the level!",
      "Pascal's Law: External pressure applied to an enclosed incompressible fluid transmits undiminished everywhere (basis of hydraulic brakes & lifts).",
      "For an ideal fluid, viscosity = 0 and compressibility = 0.",
      "Eight identical tiny water droplets of terminal speed v merge into one large drop (R = 2r): new terminal speed becomes 4v (since vt ∝ r²).",
    ],
  },
  {
    id: "heat-calorimetry-kinetic-theory",
    name: "Thermal Expansion, Calorimetry & Kinetic Theory",
    domain: "Heat & Thermodynamics",
    gradeLevel: "Class 11",
    subtitle: "Temperature scales, α/β/γ expansion, latent heat, heat transfer, and gas molecule speeds",
    image: "/images/physics/heat-calorimetry-kinetic-theory.svg",
    whatIsIt:
      "Thermal physics connecting macroscopic heat, temperature, thermal expansion, and phase changes with the microscopic kinetic theory of gases (KTG) linking temperature directly to average molecular kinetic energy.",
    whereApplied:
      "Explains bimetallic thermostats, anomalous water expansion freezing lakes top-down, ice–steam calorimetry mixtures, heat conduction/radiation (Stefan's & Wien's laws), and ideal gas pressure.",
    purpose:
      "To calculate dimensional changes with heat, equilibrium temperatures across phase transitions, heat flow rates, and root-mean-square gas speeds.",
    keyMetrics: [
      { label: "Universal Gas Constant R", value: "8.314 J/(mol·K) ≈ 2 cal/(mol·K)" },
      { label: "Boltzmann Constant k_B", value: "1.38 × 10⁻²³ J/K" },
      { label: "Water Specific / Latent Heats", value: "s = 4200 J/kg·K · Lf = 3.34×10⁵ · Lv = 2.26×10⁶ J/kg" },
      { label: "Expansion Relation", value: "α : β : γ = 1 : 2 : 3" },
      { label: "KTG Average KE / molecule", value: "(3/2) k_B T (depends ONLY on T)" },
      { label: "Stefan–Boltzmann Constant σ", value: "5.67 × 10⁻⁸ W/(m²·K⁴)" },
    ],
    howItWorks: [
      "Thermal Expansion: Heating increases asymmetric atomic vibration amplitude, raising average interatomic spacing—so length, area, and volume (including hollow cavities inside solids!) expand proportionally.",
      "Calorimetry & Phase Change: Heat raises temperature (Q = msΔT) until melting/boiling plateaus, where absorbed Latent Heat (Q = mL) breaks intermolecular bonds at constant temperature.",
      "Three Heat Transfer Modes: Conduction passes kinetic vibrations through solids without bulk motion; Convection moves heated fluid density currents; Radiation beams infrared electromagnetic waves across vacuum.",
      "Kinetic Theory Pressure: Point-like elastic gas molecules collide endlessly with container walls; average pressure P = (1/3) ρ v_rms² converts PV = nRT into microscopic energy K_avg = (3/2)k_B T.",
      "Equipartition & Specific Heats: Each quadratic degree of freedom f stores ½k_B T per molecule, fixing ideal gas Cp/Cv ratio γ = 1 + 2/f.",
    ],
    types: [
      {
        name: "Linear (α), Superficial (β) & Volume (γ) Expansion",
        description:
          "Isotropic solids obey β = 2α and γ = 3α; Anomalous expansion of water causes water to CONTRACT from 0 °C to 4 °C, peaking in density (1,000 kg/m³) at 4 °C so aquatic life survives winter!",
      },
      {
        name: "Three Gas Molecular Speeds (v_rms > v_avg > v_mp)",
        description:
          "Root-mean-square √(3RT/M), Average √(8RT/πM), Most Probable √(2RT/M) — always in ratio √3 : √(8/π) : √2 ≈ 1.73 : 1.60 : 1.41.",
      },
      {
        name: "Degrees of Freedom (f) & γ = Cp/Cv",
        description:
          "Monatomic (He, Ar): f = 3, Cv = 3R/2, γ = 5/3 (1.67). Diatomic rigid (N₂, O₂ at room temp): f = 5, Cv = 5R/2, γ = 7/5 (1.40). Non-linear polyatomic: f = 6, γ = 4/3 (1.33).",
      },
      {
        name: "Radiation Laws (Kirchhoff, Stefan, Wien, Newton Cooling)",
        description:
          "Stefan–Boltzmann: E = eσAT⁴; Wien's displacement: λ_m T = b (2.9×10⁻³ m·K); Kirchhoff: good absorbers are good emitters; Newton's cooling: −dT/dt ∝ (T − T_env).",
      },
    ],
    overview:
      "Thermal physics bridges everyday heat measurements (expansion, calorimetry, conduction, blackbody radiation) and molecular motion—showing that absolute Kelvin temperature is simply a measure of average translational kinetic energy.",
    keyPrinciples: [
      "Principle of Calorimetry (Energy Conservation): Heat lost by hotter bodies = Heat gained by cooler bodies (neglecting environmental loss).",
      "Because steam at 100 °C carries an extra 540 cal/g (2.26 MJ/kg) of latent heat of vaporization compared to boiling water at 100 °C, steam burns are far more severe!",
      "At absolute zero (0 K = −273.15 °C), ideal molecular translational KE ceases; Fahrenheit and Celsius read identical (−40 °F = −40 °C).",
      "For gases, heat capacity depends on process: Cv (constant volume) vs. Cp (constant pressure), always linked by Mayer's relation Cp − Cv = R.",
    ],
    concepts: [
      {
        name: "Thermometry & Expansion Effects on Clocks/Rods",
        formula: "(C−0)/100 = (F−32)/180 = (K−273.15)/100  |  ΔT_pendulum/T = ½ α Δθ",
        explanation:
          "In summer, a brass pendulum clock lengthens (L rises), increasing its period T and causing the clock to run SLOW (lose time); preventing a heated rod from expanding creates thermal compressive stress YαΔT.",
      },
      {
        name: "Steady-State Conduction & Thermal Resistance",
        formula: "dQ/dt = k A ΔT / L  |  R_th = L / (k A)  |  T_junction = (k₁T₁ + k₂T₂)/(k₁ + k₂)",
        explanation:
          "Series rods add thermal resistances (R_eq = R₁ + R₂); parallel rods add conductances. Metals conduct fastest due to free valence electrons.",
      },
      {
        name: "Ideal Gas & Kinetic Theory Relations",
        formula: "PV = nRT = N k_B T  |  v_rms = √(3RT / M) = √(3P / ρ)",
        explanation:
          "All ideal gases at the SAME temperature share identical translational KE per molecule (3/2 k_B T), yet lighter molecules (H₂) zip much faster than heavy ones (O₂) so v_rms ∝ 1/√M.",
        examNote:
          "This explains why Earth's atmosphere retains heavy N₂/O₂ while light H₂/He escape into space!",
      },
      {
        name: "Blackbody Radiation & Wien's Displacement",
        formula: "P_rad = e σ A T⁴  |  λ_max · T = 2.898 × 10⁻³ m·K",
        explanation:
          "Doubling a blackbody's absolute Kelvin temperature multiplies radiated power 16-fold (2⁴) and shifts peak glow wavelength to half (hotter stars glow blue, cooler stars glow red).",
      },
    ],
    equationsAndUnits: {
      coreEquations: "ΔL = L₀αΔT; Q = msΔT + mL; PV = nRT; v_rms = √(3RT/M); P_rad = eσAT⁴",
      siUnitsAndDimensions:
        "Heat Q: Joule (1 cal = 4.186 J); Thermal Conductivity k: W/(m·K) [MLT⁻³K⁻¹]; Latent Heat L: J/kg [L²T⁻²]; Specific Heat s: J/(kg·K) [L²T⁻²K⁻¹].",
      realWorldApplications:
        "Expansion gaps in bridges/rails, bimetallic thermostats, vacuum thermos flasks (stopping conduction/convection/radiation), greenhouse effect, and infrared pyrometers.",
    },
    dimensionalAndVectorNotes:
      "Always convert temperatures to KELVIN (K) when applying gas laws (PV = nRT), v_rms, Carnot efficiency, Stefan's T⁴ law, or Wien's law! Only temperature DIFFERENCES (ΔT) have the same numerical value in °C and K.",
    commonMistakes: [
      "Plugging °C directly into Stefan's law (T⁴) or ideal gas ratios instead of Kelvin (+273.15).",
      "Thinking a hole drilled in a metal plate SHRINKS when the plate is heated: just like photographic enlargement, the hole EXPANDS with the exact same coefficient γ or β as the solid!",
      "Assuming Newton's Law of Cooling uses T_mean instead of excess temperature (T_avg − T_surroundings).",
    ],
    quickFacts: [
      "Mercury freezes at −39 °C; alcohol freezes at −115 °C (preferred for Arctic thermometers); clinical thermometers span 35–42 °C (95–108 °F).",
      "1 calorie = 4.186 J; Specific heat of water = 1 cal/(g·°C) = 4,186 J/(kg·K) — exceptionally high, moderating Earth's coastal climates.",
      "Ice floats in water (density 0.917 g/cm³) and melts from 0 °C solid to 0 °C liquid with volume contraction (ΔV < 0), lowering melting point under high pressure (regelation).",
      "A shiny silvered thermos wall reflects thermal radiation (low emissivity e ≈ 0.05), while matte black soot acts nearly as an ideal absorber/emitter (e ≈ 1).",
    ],
  },
  {
    id: "thermodynamic-laws-carnot",
    name: "Laws of Thermodynamics & Carnot Engine",
    domain: "Heat & Thermodynamics",
    gradeLevel: "Class 11 & 12",
    subtitle: "Zeroth, First & Second laws, PV diagrams, adiabatic vs. isothermal work, and entropy",
    image: PHYSICS_IMAGES.thermoAtlas,
    whatIsIt:
      "Macroscopic thermodynamics studying energy transformations between heat (Q), mechanical work (W = ∫PdV), internal energy (U), and disorder (Entropy S) across reversible and irreversible cycles.",
    whereApplied:
      "Governs internal combustion engines (Otto/Diesel), steam power turbines, refrigerators, air conditioners, adiabatic atmospheric cloud cooling, and heat pumps.",
    purpose:
      "To set strict conservation and directional efficiency boundaries on how much thermal energy can ever be converted into useful mechanical work.",
    keyMetrics: [
      { label: "First Law (Energy)", value: "dQ = dU + dW  (dW = P dV)" },
      { label: "Mayer's Relation", value: "Cp − Cv = R  |  γ = Cp / Cv" },
      { label: "Carnot Efficiency Limit", value: "η_max = 1 − (T₂ / T₁)  [T in Kelvin]" },
      { label: "Refrigerator COP (β)", value: "β = Q₂ / W = T₂ / (T₁ − T₂)" },
      { label: "Adiabatic Equation", value: "P V^γ = const  |  T V^(γ−1) = const" },
      { label: "Adiabatic vs. Isothermal Slope", value: "(dP/dV)_adi = γ × (dP/dV)_iso" },
    ],
    howItWorks: [
      "Zeroth Law & State Functions: Two systems in thermal equilibrium with a third are in equilibrium with each other (defining temperature); Internal energy U depends ONLY on state (T for ideal gas), while Q and W depend on path.",
      "First Law Energy Accounting: Heat supplied (dQ) either warms the gas (increasing U = nCvΔT) or pushes the piston outward (doing work dW = P dV).",
      "Four Elementary Processes: Isochoric (dV = 0 → W = 0), Isobaric (constant P → W = PΔV), Isothermal (constant T → dU = 0 so Q = W = nRT ln(V₂/V₁)), and Adiabatic (dQ = 0 → W = −ΔU = (P₁V₁ − P₂V₂)/(γ − 1)).",
      "Second Law Directionality: Heat cannot flow spontaneously from cold to hot (Clausius), nor can any cyclic engine convert 100% of absorbed heat Q₁ into work without dumping waste heat Q₂ to a cold sink (Kelvin–Planck).",
      "Carnot Cycle Maximum Efficiency: Combining 2 isothermal + 2 adiabatic steps reversibly achieves the theoretical ceiling η = 1 − T_cold / T_hot—independent of working gas identity!",
    ],
    types: [
      {
        name: "Isobaric & Isochoric Processes",
        description:
          "Isobaric (constant P): vertical/horizontal flat line on PV diagram, W = PΔV, fractional heat to work = (γ−1)/γ. Isochoric (constant V): vertical line, W = 0, all heat alters U.",
      },
      {
        name: "Isothermal Process (Slow, Conducting Walls)",
        description:
          "PV = const (hyperbola), ΔT = 0 → ΔU = 0, so Q = W = nRT ln(V₂/V₁). Slope on PV diagram = −P/V.",
      },
      {
        name: "Adiabatic Process (Fast, Insulated Walls)",
        description:
          "PV^γ = const, Q = 0, so expansion COOLS the gas (doing work from internal energy U) and compression HEATS it (like a diesel cylinder or bicycle pump!). Slope = −γP/V (steeper than isothermal).",
      },
      {
        name: "Heat Engine vs. Refrigerator / Heat Pump",
        description:
          "Engine absorbs Q₁ from hot T₁, outputs work W = Q₁ − Q₂, rejects Q₂ to cold T₂ (η = W/Q₁ < 1). Refrigerator consumes W to extract Q₂ from cold T₂ and exhaust Q₁ = Q₂ + W into the warm room (COP β can exceed 1!).",
      },
    ],
    overview:
      "Thermodynamics governs every heat-to-work machine in physics and engineering. While the First Law forbids creating energy out of nothing, the Second Law forbids 100%-efficient heat engines and shows entropy increases in all real spontaneous processes.",
    keyPrinciples: [
      "Cyclic Process Rule: Returning to the starting state makes ΔU_cycle = 0, so net heat absorbed equals net work done (Q_net = W_net = enclosed PV loop area).",
      "Clockwise PV loop = positive net work output (Heat Engine); Counterclockwise PV loop = negative net work (Refrigerator).",
      "For identical expansion from V₁ to V₂: Work Isobaric > Work Isothermal > Work Adiabatic; for identical compression: Adiabatic requires the MOST work.",
      "Entropy S (ΔS = ∫ dQ_rev / T) is a state function that stays constant in reversible adiabatic (isentropic) processes and strictly increases in irreversible processes.",
    ],
    concepts: [
      {
        name: "Work from PV Graphs & Free Expansion",
        formula: "W = ∫ P dV (Area under PV curve)  |  Free expansion into vacuum: W = 0, Q = 0 → ΔU = 0",
        explanation:
          "When an insulated ideal gas expands freely into vacuum, it pushes against zero external pressure—so W = 0 and temperature stays unchanged (ΔT = 0)!",
        examNote:
          "Opening a perfume bottle or puncturing a gas divider into vacuum is a classic irreversible process where ΔT = 0 (ideal gas) yet entropy increases!",
      },
      {
        name: "Molar Heat Capacities in Polytropic & Ideal Gases",
        formula: "Cv = f R / 2  |  Cp = (f/2 + 1) R  |  Polytropic PV^x = const: C = Cv + R/(1 − x)",
        explanation:
          "Universal gas heat capacity formula: Isothermal (x = 1 → C = ∞), Adiabatic (x = γ → C = 0), Isobaric (x = 0 → C = Cp).",
      },
      {
        name: "Carnot Efficiency & Refrigerator Relation",
        formula: "η = 1 − T₂/T₁  |  β = (1 − η) / η = T₂ / (T₁ − T₂)",
        explanation:
          "Carnot efficiency can ONLY reach 100% if sink temperature T₂ = 0 K (impossible by Third Law); lowering sink T₂ boosts efficiency MORE than raising source T₁ by the same Kelvin step.",
      },
      {
        name: "Isothermal vs. Adiabatic Bulk Elasticity",
        formula: "B_isothermal = P  |  B_adiabatic = γ P",
        explanation:
          "Rapid acoustic compressions in air happen too fast for heat to escape—so Laplace replaced Newton's isothermal B = P with adiabatic B = γP to predict the exact speed of sound!",
      },
    ],
    equationsAndUnits: {
      coreEquations: "dQ = dU + PdV; W_iso = nRT ln(V₂/V₁); W_adi = nR(T₁−T₂)/(γ−1); η = 1 − T₂/T₁",
      siUnitsAndDimensions:
        "Entropy S: J/K [ML²T⁻²K⁻¹]; Efficiency η & COP β: dimensionless; Universal Gas Constant R: 8.314 J/(mol·K).",
      realWorldApplications:
        "Thermal & nuclear power plants, Otto/Diesel engines, jet turbines, domestic refrigerators/heat pumps, liquefaction of gases (Joule–Thomson effect), and meteorology.",
    },
    dimensionalAndVectorNotes:
      "Watch IUPAC vs. Physics sign convention carefully: in Physics, W = +PdV is work DONE BY the gas (expansion = +W), so dQ = dU + dW. All temperatures in Carnot/Kelvin formulas MUST be in Kelvin (K = °C + 273.15).",
    commonMistakes: [
      "Thinking an isothermal process has constant internal energy ONLY for ALL substances: ΔU = 0 in isothermal processes holds strictly for IDEAL gases (where U depends only on T), not during phase changes!",
      "Thinking a refrigerator cools a kitchen if you leave its door open: because Q₁ = Q₂ + W > Q₂, the electrical motor work W actually HEATS the room up!",
      "Confusing adiabatic slope (−γP/V) with isothermal slope (−P/V): adiabatic curves are ALWAYS steeper by factor γ.",
    ],
    quickFacts: [
      "All reversible Carnot engines operating between the exact same two Kelvin temperatures T₁ and T₂ have IDENTICAL efficiency regardless of whether they use helium, air, or steam.",
      "Work done in expanding a gas at constant pressure (isobaric) uses fraction (γ − 1)/γ of supplied heat (e.g., 2/5 = 40% for monatomic, 2/7 ≈ 28.6% for diatomic gas).",
      "Third Law of Thermodynamics states it is impossible to cool any system to absolute zero (0 K) in a finite number of steps.",
      "Triple point of water = 273.16 K (0.01 °C at 611.73 Pa), where solid ice, liquid water, and vapor coexist.",
    ],
  },
];
