import { useState, useMemo } from "react";

const questions = [
  // MECHANICS
  {topic:"Mechanics",diff:"easy",q:"A ball is thrown horizontally from a cliff with velocity 20 m/s. Ignoring air resistance, what is the horizontal distance traveled after 3 seconds?",opts:["30 m","60 m","90 m","120 m"],ans:1,exp:"Horizontal motion is uniform: d = v·t = 20 × 3 = 60 m."},
  {topic:"Mechanics",diff:"easy",q:"Which of the following quantities is a vector?",opts:["Speed","Distance","Mass","Acceleration"],ans:3,exp:"Acceleration has both magnitude and direction, making it a vector. Speed, distance, and mass are scalars."},
  {topic:"Mechanics",diff:"easy",q:"An object at rest on a surface has a normal force of 50 N. What is the object's mass? (g = 10 m/s²)",opts:["5 kg","50 kg","500 kg","0.5 kg"],ans:0,exp:"N = mg → m = N/g = 50/10 = 5 kg."},
  {topic:"Mechanics",diff:"medium",q:"A 2 kg block slides down a frictionless incline of 30°. What is its acceleration?",opts:["4.9 m/s²","9.8 m/s²","8.5 m/s²","5.7 m/s²"],ans:0,exp:"a = g·sin30° = 9.8 × 0.5 = 4.9 m/s²."},
  {topic:"Mechanics",diff:"medium",q:"A car travels 100 m in 5 s from rest with constant acceleration. What is its acceleration?",opts:["2 m/s²","4 m/s²","8 m/s²","10 m/s²"],ans:2,exp:"Using d = ½at²: 100 = ½·a·25 → a = 8 m/s²."},
  {topic:"Mechanics",diff:"medium",q:"What is the work done by a 10 N force applied at 60° to the horizontal over a displacement of 5 m?",opts:["50 J","43.3 J","25 J","28.9 J"],ans:2,exp:"W = F·d·cosθ = 10 × 5 × cos60° = 10 × 5 × 0.5 = 25 J."},
  {topic:"Mechanics",diff:"hard",q:"A satellite orbits Earth at radius r. If it moves to orbit at 4r, its orbital speed will be:",opts:["Halved","Doubled","Quartered","Unchanged"],ans:0,exp:"Orbital speed v = √(GM/r). If r → 4r, v → √(GM/4r) = v/2. Speed is halved."},
  {topic:"Mechanics",diff:"medium",q:"Two objects collide and stick together. Which best describes this collision?",opts:["Elastic","Perfectly inelastic","Perfectly elastic","Explosive"],ans:1,exp:"When objects stick together after collision, kinetic energy is not conserved — this is a perfectly inelastic collision."},
  {topic:"Mechanics",diff:"easy",q:"Newton's third law states that for every action there is:",opts:["A greater reaction","An equal and opposite reaction","A proportional reaction","No reaction in a vacuum"],ans:1,exp:"Newton's third law: every action has an equal and opposite reaction."},
  {topic:"Mechanics",diff:"medium",q:"A 5 kg object moving at 4 m/s collides with a stationary 5 kg object. They stick together. What is their final velocity?",opts:["4 m/s","2 m/s","1 m/s","0 m/s"],ans:1,exp:"Conservation of momentum: 5×4 = 10×v → v = 2 m/s."},
  {topic:"Mechanics",diff:"hard",q:"A uniform rod of length L is pivoted at one end. Its moment of inertia is:",opts:["mL²/2","mL²/3","mL²/4","mL²/6"],ans:1,exp:"For a uniform rod pivoted at one end, I = mL²/3."},
  {topic:"Mechanics",diff:"medium",q:"A spring with k = 200 N/m is compressed by 0.1 m. How much potential energy is stored?",opts:["1 J","2 J","10 J","20 J"],ans:0,exp:"PE = ½kx² = ½ × 200 × 0.01 = 1 J."},
  {topic:"Mechanics",diff:"easy",q:"An object's kinetic energy doubles. Its speed has changed by a factor of:",opts:["√2","2","4","1/2"],ans:0,exp:"KE = ½mv². If KE doubles, v² doubles, so v increases by √2."},
  {topic:"Mechanics",diff:"medium",q:"What provides the centripetal force for a car rounding a flat curve?",opts:["Normal force","Gravity","Friction","Engine thrust"],ans:2,exp:"On a flat curve, static friction between tires and road provides centripetal force."},
  {topic:"Mechanics",diff:"medium",q:"The impulse-momentum theorem states that impulse equals:",opts:["Work done","Change in momentum","Change in kinetic energy","Force times distance"],ans:1,exp:"Impulse J = F·Δt = Δp (change in momentum)."},
  {topic:"Mechanics",diff:"easy",q:"An object in uniform circular motion has constant:",opts:["Velocity","Speed","Acceleration magnitude","Direction"],ans:1,exp:"In uniform circular motion, speed is constant but velocity direction changes continuously."},
  {topic:"Mechanics",diff:"hard",q:"A yo-yo rolls without slipping. What fraction of its total kinetic energy is rotational if it's a solid disk?",opts:["1/4","1/3","1/2","2/3"],ans:1,exp:"For a solid disk rolling without slipping: KE_rot/KE_total = 1/3."},
  {topic:"Mechanics",diff:"medium",q:"Power is defined as:",opts:["Force × displacement","Work / time","Force × velocity only","Mass × acceleration × distance"],ans:1,exp:"Power P = W/t = work divided by time. Also equal to F·v for constant force."},
  {topic:"Mechanics",diff:"medium",q:"A 10 kg box is pushed 5 m along a surface with friction coefficient μ=0.3. The work done by friction is: (g=10 m/s²)",opts:["-150 J","150 J","-300 J","300 J"],ans:0,exp:"Friction force = μmg = 0.3×10×10 = 30 N. Work by friction = -30×5 = -150 J (negative, opposing motion)."},
  {topic:"Mechanics",diff:"medium",q:"An elevator accelerates upward. The normal force on a passenger is:",opts:["Less than their weight","Equal to their weight","Greater than their weight","Zero"],ans:2,exp:"When accelerating upward, net force is upward: N - mg = ma → N = m(g+a) > mg."},
  {topic:"Mechanics",diff:"hard",q:"Angular momentum L = Iω is conserved when:",opts:["Kinetic energy is constant","No external torque acts","Linear momentum is conserved","Velocity is constant"],ans:1,exp:"Angular momentum is conserved when net external torque is zero."},
  {topic:"Mechanics",diff:"medium",q:"The period of a simple pendulum depends on:",opts:["Mass and length","Length and gravity only","Mass and gravity","Amplitude and mass"],ans:1,exp:"T = 2π√(L/g). Period depends only on length and gravitational acceleration, not mass or amplitude (for small angles)."},
  {topic:"Mechanics",diff:"easy",q:"At the top of a projectile's trajectory, the vertical component of velocity is:",opts:["Maximum","Equal to horizontal component","Zero","Minimum but not zero"],ans:2,exp:"At the peak of projectile motion, vertical velocity = 0. Horizontal velocity is unchanged."},
  {topic:"Mechanics",diff:"hard",q:"A rigid body in static equilibrium must satisfy:",opts:["Only ΣF = 0","Only Στ = 0","Both ΣF = 0 and Στ = 0","Constant velocity"],ans:2,exp:"For static equilibrium: both the net force AND net torque about any axis must equal zero."},
  {topic:"Mechanics",diff:"medium",q:"Escape velocity from a planet depends on:",opts:["Mass of escaping object","Planet mass and radius only","Only planet radius","Planet density only"],ans:1,exp:"v_escape = √(2GM/R). It depends on planet mass M and radius R, but NOT on the mass of the escaping object."},
  {topic:"Mechanics",diff:"hard",q:"A car (m = 1000 kg) moves at 20 m/s. Its kinetic energy is:",opts:["20,000 J","200,000 J","10,000 J","400,000 J"],ans:1,exp:"KE = ½mv² = ½ × 1000 × 400 = 200,000 J."},
  {topic:"Mechanics",diff:"medium",q:"Torque is maximized when the force is applied:",opts:["Parallel to the lever arm","At 45° to the lever arm","Perpendicular to the lever arm","At the pivot point"],ans:2,exp:"τ = r × F × sinθ. Maximum torque occurs when θ = 90° (force perpendicular to lever arm)."},
  {topic:"Mechanics",diff:"easy",q:"Which of the following is NOT a unit of pressure?",opts:["Pa","atm","mmHg","Newton"],ans:3,exp:"Newton is a unit of force, not pressure. Pa, atm, and mmHg are all pressure units."},
  {topic:"Mechanics",diff:"hard",q:"Which of the following correctly describes simple harmonic motion (SHM)?",opts:["Acceleration proportional to displacement, directed away from equilibrium","Velocity is constant","Acceleration proportional to displacement, directed toward equilibrium","Restoring force is constant"],ans:2,exp:"SHM: a = −ω²x. Acceleration is proportional to displacement and directed toward equilibrium."},
  {topic:"Mechanics",diff:"medium",q:"What is the gravitational potential energy of a 5 kg object at height 10 m? (g = 9.8 m/s²)",opts:["50 J","490 J","98 J","245 J"],ans:1,exp:"PE = mgh = 5 × 9.8 × 10 = 490 J."},
  {topic:"Mechanics",diff:"medium",q:"A spinning skater pulls in their arms. Their angular velocity:",opts:["Decreases","Stays the same","Increases","Becomes zero"],ans:2,exp:"Conservation of angular momentum: L = Iω = constant. Pulling arms in decreases I, so ω increases."},
  {topic:"Mechanics",diff:"hard",q:"An ideal spring-mass system oscillates with period T. If the mass is quadrupled, the new period is:",opts:["T/2","T","2T","4T"],ans:2,exp:"T = 2π√(m/k). If m → 4m, T → 2T."},
  {topic:"Mechanics",diff:"medium",q:"A 60 kg person stands on a scale in an elevator accelerating downward at 3 m/s². The scale reads: (g=10 m/s²)",opts:["600 N","420 N","780 N","180 N"],ans:1,exp:"N = m(g-a) = 60(10-3) = 420 N. Downward acceleration reduces apparent weight."},
  {topic:"Mechanics",diff:"hard",q:"According to the work-energy theorem, the net work done on an object equals:",opts:["Change in potential energy","Change in total mechanical energy","Change in kinetic energy","Change in momentum"],ans:2,exp:"Work-energy theorem: W_net = ΔKE."},
  {topic:"Mechanics",diff:"medium",q:"The Coriolis effect influences large-scale wind patterns because:",opts:["Earth is hot at the equator","Earth rotates, deflecting moving objects","Atmospheric pressure varies","Gravity is weaker at poles"],ans:1,exp:"The Coriolis effect arises from Earth's rotation, deflecting moving air masses."},

  // THERMODYNAMICS
  {topic:"Thermodynamics",diff:"easy",q:"Which law of thermodynamics states that energy cannot be created or destroyed?",opts:["Zeroth law","First law","Second law","Third law"],ans:1,exp:"The First Law of Thermodynamics is the law of conservation of energy: ΔU = Q - W."},
  {topic:"Thermodynamics",diff:"easy",q:"In an isothermal process:",opts:["Temperature is constant","Pressure is constant","Volume is constant","Entropy is constant"],ans:0,exp:"Isothermal means constant temperature."},
  {topic:"Thermodynamics",diff:"medium",q:"An ideal gas undergoes an adiabatic compression. Its temperature will:",opts:["Increase","Decrease","Stay the same","Cannot be determined"],ans:0,exp:"In adiabatic compression, Q=0. Work done ON the gas increases internal energy and temperature."},
  {topic:"Thermodynamics",diff:"medium",q:"The second law of thermodynamics states that entropy of an isolated system:",opts:["Always decreases","Stays constant","Always increases or stays constant","Can decrease if temperature drops"],ans:2,exp:"The Second Law: entropy of an isolated system always increases or remains constant."},
  {topic:"Thermodynamics",diff:"hard",q:"A Carnot engine operates between 600 K and 300 K. Its maximum efficiency is:",opts:["25%","50%","75%","100%"],ans:1,exp:"Carnot efficiency = 1 - T_cold/T_hot = 1 - 300/600 = 50%."},
  {topic:"Thermodynamics",diff:"medium",q:"Which process involves no heat transfer between the system and surroundings?",opts:["Isothermal","Isobaric","Isochoric","Adiabatic"],ans:3,exp:"Adiabatic processes have Q = 0."},
  {topic:"Thermodynamics",diff:"medium",q:"The specific heat capacity of a substance is defined as:",opts:["Heat needed to raise 1 mol by 1 K","Heat needed to raise 1 kg by 1°C","Energy released per gram","Latent heat of fusion"],ans:1,exp:"Specific heat c = Q/(mΔT): heat required to raise 1 kg of a substance by 1°C."},
  {topic:"Thermodynamics",diff:"hard",q:"For an ideal gas, which relationship correctly describes an isothermal process?",opts:["PV = constant","P/T = constant","V/T = constant","P/V = constant"],ans:0,exp:"At constant temperature, PV = nRT = constant, so P₁V₁ = P₂V₂."},
  {topic:"Thermodynamics",diff:"medium",q:"If 500 J of heat is added to a gas and it does 200 J of work, the change in internal energy is:",opts:["700 J","300 J","-300 J","200 J"],ans:1,exp:"First law: ΔU = Q - W = 500 - 200 = 300 J."},
  {topic:"Thermodynamics",diff:"easy",q:"Absolute zero is:",opts:["0°C","−100°C","−273.15°C","−373.15°C"],ans:2,exp:"Absolute zero is 0 K = −273.15°C."},
  {topic:"Thermodynamics",diff:"medium",q:"During a phase change (e.g., boiling), temperature:",opts:["Increases rapidly","Decreases","Remains constant","Oscillates"],ans:2,exp:"During a phase change, added heat goes into breaking intermolecular bonds (latent heat), not raising temperature."},
  {topic:"Thermodynamics",diff:"hard",q:"Which statement about entropy is MOST accurate?",opts:["Entropy measures disorder only","Entropy always decreases in chemical reactions","Entropy is a measure of the number of microstates available","Entropy cannot be calculated for biological systems"],ans:2,exp:"Entropy S = k·lnW where W is the number of microstates."},
  {topic:"Thermodynamics",diff:"medium",q:"Heat transfer by direct molecular collisions is called:",opts:["Convection","Radiation","Conduction","Advection"],ans:2,exp:"Conduction is heat transfer through direct molecular interaction without bulk movement."},
  {topic:"Thermodynamics",diff:"easy",q:"Which gas law states that pressure and volume are inversely proportional at constant temperature?",opts:["Charles's law","Gay-Lussac's law","Boyle's law","Avogadro's law"],ans:2,exp:"Boyle's Law: P₁V₁ = P₂V₂ at constant T and n."},
  {topic:"Thermodynamics",diff:"medium",q:"The triple point of a substance is:",opts:["Where solid melts","Where only gas exists","Where solid, liquid, and gas coexist","The boiling point at 1 atm"],ans:2,exp:"The triple point is the unique T and P where all three phases coexist in equilibrium."},
  {topic:"Thermodynamics",diff:"hard",q:"For a reversible process, the change in entropy of the universe is:",opts:["Positive","Negative","Zero","Undefined"],ans:2,exp:"For a reversible process, ΔS_universe = 0. Entropy increases only for irreversible processes."},
  {topic:"Thermodynamics",diff:"medium",q:"Stefan-Boltzmann law states that radiated power is proportional to:",opts:["T","T²","T³","T⁴"],ans:3,exp:"Stefan-Boltzmann law: P = σAT⁴. Radiated power is proportional to T⁴."},
  {topic:"Thermodynamics",diff:"medium",q:"The zeroth law of thermodynamics establishes the concept of:",opts:["Entropy","Absolute zero","Temperature","Heat capacity"],ans:2,exp:"Zeroth law establishes temperature as a meaningful, transitive concept."},
  {topic:"Thermodynamics",diff:"medium",q:"The root mean square (rms) speed of gas molecules is proportional to:",opts:["T","T²","√T","1/T"],ans:2,exp:"v_rms = √(3RT/M). The rms speed is proportional to √T."},
  {topic:"Thermodynamics",diff:"hard",q:"A heat pump with COP = 3 delivers 300 J of heat. The work input was:",opts:["100 J","300 J","900 J","1000 J"],ans:0,exp:"COP = Q_H/W → W = Q_H/COP = 300/3 = 100 J."},
  {topic:"Thermodynamics",diff:"hard",q:"During free expansion of an ideal gas into a vacuum, which quantity does NOT change?",opts:["Volume","Pressure","Temperature","All change"],ans:2,exp:"In free expansion, W=0 and Q=0, so ΔU=0. For an ideal gas, T is unchanged."},
  {topic:"Thermodynamics",diff:"medium",q:"Heat capacity at constant pressure (Cp) is related to Cv for an ideal gas by:",opts:["Cp = Cv","Cp = Cv + R","Cp = Cv − R","Cp = 2Cv"],ans:1,exp:"For an ideal gas: Cp = Cv + R (per mole). Extra energy at constant pressure goes into work."},

  // ELECTROSTATICS
  {topic:"Electrostatics",diff:"easy",q:"Coulomb's law states that the electrostatic force between two charges is:",opts:["Proportional to r²","Inversely proportional to r²","Proportional to r","Inversely proportional to r"],ans:1,exp:"Coulomb's law: F = kq₁q₂/r². Force is inversely proportional to the square of the distance."},
  {topic:"Electrostatics",diff:"medium",q:"The electric field inside a conductor in electrostatic equilibrium is:",opts:["Maximum at center","Equal to surface field","Zero","Dependent on charge"],ans:2,exp:"In electrostatic equilibrium, the internal electric field is zero."},
  {topic:"Electrostatics",diff:"medium",q:"Two charges of +2 μC and −2 μC are separated by 1 m. The force between them is:",opts:["Repulsive","Attractive","Zero","Oscillating"],ans:1,exp:"Opposite charges attract each other by Coulomb's law."},
  {topic:"Electrostatics",diff:"hard",q:"A parallel plate capacitor has capacitance C. If the distance between plates is doubled, the new capacitance is:",opts:["2C","C/2","4C","C/4"],ans:1,exp:"C = ε₀A/d. If d doubles, C halves → C/2."},
  {topic:"Electrostatics",diff:"medium",q:"Electric potential energy between two positive charges as they are brought closer together:",opts:["Decreases","Increases","Stays the same","Becomes negative"],ans:1,exp:"Like charges repel; bringing them closer requires work, increasing potential energy: U = kq₁q₂/r."},
  {topic:"Electrostatics",diff:"medium",q:"The unit of electric field is:",opts:["Coulombs","Volts","N/C or V/m","Farads"],ans:2,exp:"Electric field E = F/q, so its unit is N/C, which equals V/m."},
  {topic:"Electrostatics",diff:"hard",q:"A dipole consists of +q and −q separated by distance d. The dipole moment is:",opts:["q/d","q·d (vector from − to +)","2q·d","q·d (vector from + to −)"],ans:1,exp:"Dipole moment p = q·d, pointing from negative to positive charge."},
  {topic:"Electrostatics",diff:"easy",q:"Which material is an electrical insulator?",opts:["Copper","Aluminum","Rubber","Silver"],ans:2,exp:"Rubber is an insulator. Copper, aluminum, and silver are conductors."},
  {topic:"Electrostatics",diff:"medium",q:"The work done moving a charge q through potential difference V is:",opts:["V/q","q/V","qV","q²V"],ans:2,exp:"Work W = qV."},
  {topic:"Electrostatics",diff:"hard",q:"Gauss's law relates the electric flux through a closed surface to:",opts:["The surface area","The enclosed charge","The external field","The permittivity only"],ans:1,exp:"Gauss's law: Φ = Q_enc/ε₀."},
  {topic:"Electrostatics",diff:"medium",q:"A magnetic field exerts force on a charged particle moving through it. This force is:",opts:["Parallel to velocity","Perpendicular to velocity","Parallel to the field","In direction of field"],ans:1,exp:"The magnetic force F = qv×B is always perpendicular to velocity."},
  {topic:"Electrostatics",diff:"hard",q:"A charged particle moves in a circle in a uniform magnetic field. Its radius is proportional to:",opts:["mv/q","q/mv","m/qv","qv/m"],ans:0,exp:"r = mv/(qB). Radius ∝ mv/q."},
  {topic:"Electrostatics",diff:"medium",q:"Faraday's law of induction states that EMF is induced when:",opts:["Charge flows","Magnetic flux changes","Electric field is constant","Resistance changes"],ans:1,exp:"Faraday's law: EMF = −dΦ/dt. Changing magnetic flux induces EMF."},
  {topic:"Electrostatics",diff:"medium",q:"Which type of current alternates direction periodically?",opts:["Direct current (DC)","Alternating current (AC)","Static current","Eddy current"],ans:1,exp:"AC (alternating current) periodically reverses direction."},
  {topic:"Electrostatics",diff:"hard",q:"The energy stored in a capacitor is:",opts:["CV","½CV²","C²V","½C²V"],ans:1,exp:"Energy stored in a capacitor: U = ½CV²."},
  {topic:"Electrostatics",diff:"medium",q:"An electric field line always points in the direction of:",opts:["Decreasing potential","Increasing potential","Constant potential","Magnetic field"],ans:0,exp:"Electric field lines point from high to low potential."},
  {topic:"Electrostatics",diff:"medium",q:"In a transformer, if the primary coil has 100 turns and secondary has 200 turns, and input voltage is 120 V, output voltage is:",opts:["60 V","120 V","240 V","480 V"],ans:2,exp:"V_s/V_p = N_s/N_p → V_s = 120 × (200/100) = 240 V."},
  {topic:"Electrostatics",diff:"hard",q:"Lenz's law states that the induced current in a conductor opposes:",opts:["The source voltage","The change in magnetic flux that caused it","All external magnetic fields","The current direction in nearby wires"],ans:1,exp:"Lenz's law: induced current opposes the change in flux that induced it."},
  {topic:"Electrostatics",diff:"hard",q:"The electric potential at distance r from a point charge q is:",opts:["kq/r²","kq/r","kq²/r","k/qr"],ans:1,exp:"Electric potential V = kq/r. Note: field E = kq/r², but potential V = kq/r."},

  // CIRCUITS
  {topic:"Circuits",diff:"easy",q:"Ohm's law states:",opts:["V = IR","V = I/R","V = I²R","V = R/I"],ans:0,exp:"Ohm's Law: Voltage (V) = Current (I) × Resistance (R)."},
  {topic:"Circuits",diff:"easy",q:"In a series circuit, the total resistance is:",opts:["Less than the smallest resistor","The sum of all resistors","The product of all resistors","Equal to the largest resistor"],ans:1,exp:"In series: R_total = R₁ + R₂ + R₃ + ..."},
  {topic:"Circuits",diff:"medium",q:"Two 10 Ω resistors are connected in parallel. The equivalent resistance is:",opts:["20 Ω","10 Ω","5 Ω","2 Ω"],ans:2,exp:"Parallel: 1/R = 1/10 + 1/10 = 2/10 → R = 5 Ω."},
  {topic:"Circuits",diff:"medium",q:"Power dissipated in a resistor is:",opts:["P = IR","P = I²R","P = V/R","P = IR²"],ans:1,exp:"P = I²R = V²/R = IV."},
  {topic:"Circuits",diff:"hard",q:"A capacitor in a DC circuit, after fully charging:",opts:["Allows maximum current","Blocks all current","Acts as a resistor","Acts as a battery"],ans:1,exp:"A fully charged capacitor blocks DC current."},
  {topic:"Circuits",diff:"medium",q:"Which device converts chemical energy to electrical energy?",opts:["Resistor","Capacitor","Battery","Inductor"],ans:2,exp:"A battery converts chemical energy into electrical potential energy."},
  {topic:"Circuits",diff:"medium",q:"Kirchhoff's current law states that at any junction:",opts:["Voltages sum to zero","Currents entering equal currents leaving","Resistance is constant","Power is conserved"],ans:1,exp:"KCL: the sum of currents entering a node equals the sum leaving."},
  {topic:"Circuits",diff:"hard",q:"The time constant τ for an RC circuit is:",opts:["R/C","R+C","RC","√(RC)"],ans:2,exp:"τ = RC. At t = τ, the capacitor is ~63.2% charged."},
  {topic:"Circuits",diff:"medium",q:"If voltage is doubled across a resistor while resistance stays constant, current will:",opts:["Halve","Stay the same","Double","Quadruple"],ans:2,exp:"By Ohm's law I = V/R. If V doubles and R is constant, I doubles."},
  {topic:"Circuits",diff:"easy",q:"The SI unit of electrical resistance is:",opts:["Ampere","Volt","Ohm","Farad"],ans:2,exp:"Resistance is measured in Ohms (Ω)."},
  {topic:"Circuits",diff:"hard",q:"A battery with EMF 12V and internal resistance 2Ω drives current through a 4Ω external resistor. The terminal voltage is:",opts:["12 V","8 V","10 V","6 V"],ans:1,exp:"I = EMF/(r+R) = 12/6 = 2A. Terminal voltage = EMF - Ir = 12 - 4 = 8V."},
  {topic:"Circuits",diff:"medium",q:"Which of the following increases when a capacitor's plate area increases?",opts:["Resistance","Capacitance","Voltage","Current"],ans:1,exp:"C = ε₀A/d. Increasing plate area A directly increases capacitance C."},

  // WAVES & SOUND
  {topic:"Waves & Sound",diff:"easy",q:"The speed of a wave equals:",opts:["Amplitude × frequency","Frequency × wavelength","Wavelength / period","Both B and C"],ans:3,exp:"v = fλ. Since f = 1/T, also v = λ/T. Both B and C are correct."},
  {topic:"Waves & Sound",diff:"easy",q:"Sound travels fastest through:",opts:["Air","Water","Steel","Vacuum"],ans:2,exp:"Sound travels fastest through solids (steel ~5100 m/s)."},
  {topic:"Waves & Sound",diff:"medium",q:"The Doppler effect describes a change in observed frequency when:",opts:["Amplitude changes","Source or observer is moving","Wave enters a new medium","Interference occurs"],ans:1,exp:"The Doppler effect: observed frequency shifts when there is relative motion between source and observer."},
  {topic:"Waves & Sound",diff:"medium",q:"Two waves with the same frequency and amplitude that are 180° out of phase will undergo:",opts:["Constructive interference","Destructive interference","Diffraction","Refraction"],ans:1,exp:"180° phase difference → destructive interference → waves cancel."},
  {topic:"Waves & Sound",diff:"hard",q:"A standing wave on a string fixed at both ends has nodes at both ends. The fundamental frequency has a wavelength of:",opts:["L/2","L","2L","4L"],ans:2,exp:"For a string fixed at both ends, fundamental mode: λ = 2L."},
  {topic:"Waves & Sound",diff:"medium",q:"The intensity of sound decreases with distance according to:",opts:["1/r","1/r²","1/r³","Logarithmically"],ans:1,exp:"Sound intensity follows the inverse square law: I ∝ 1/r²."},
  {topic:"Waves & Sound",diff:"easy",q:"Which type of wave requires a medium to travel?",opts:["Electromagnetic","Mechanical","Radio","Light"],ans:1,exp:"Mechanical waves (sound, seismic) require a medium."},
  {topic:"Waves & Sound",diff:"medium",q:"The pitch of a sound is determined primarily by its:",opts:["Amplitude","Frequency","Speed","Wavelength in vacuum"],ans:1,exp:"Pitch is the perceptual correlate of frequency."},
  {topic:"Waves & Sound",diff:"hard",q:"Resonance in a tube open at both ends: the fundamental frequency has:",opts:["λ/4 fitting in tube","λ/2 fitting in tube","λ fitting in tube","2λ fitting in tube"],ans:1,exp:"For a tube open at both ends, L = λ/2, so fundamental wavelength = 2L."},
  {topic:"Waves & Sound",diff:"medium",q:"Ultrasound used in medical imaging has a frequency:",opts:["Below 20 Hz","Between 20 Hz and 20 kHz","Above 20 kHz","Exactly 20 Hz"],ans:2,exp:"Ultrasound is sound above 20,000 Hz. Medical ultrasound typically uses 1–20 MHz."},
  {topic:"Waves & Sound",diff:"medium",q:"The decibel scale for sound intensity is:",opts:["Linear","Quadratic","Logarithmic","Exponential"],ans:2,exp:"The decibel scale is logarithmic: β = 10·log(I/I₀)."},
  {topic:"Waves & Sound",diff:"hard",q:"Which phenomenon explains why a swimming pool looks shallower than it is?",opts:["Reflection","Total internal reflection","Refraction","Diffraction"],ans:2,exp:"Refraction: light bends when going from water to air, making objects appear shallower."},
  {topic:"Waves & Sound",diff:"medium",q:"Beats are produced when two sound waves have:",opts:["The same frequency","Slightly different frequencies","Very different frequencies","The same amplitude"],ans:1,exp:"Beats occur when two waves with slightly different frequencies interfere."},
  {topic:"Waves & Sound",diff:"medium",q:"Young's double-slit experiment demonstrates:",opts:["Reflection of light","Refraction of light","Wave nature of light","Particle nature of light"],ans:2,exp:"Young's double-slit produces an interference pattern, evidence of the wave nature of light."},
  {topic:"Waves & Sound",diff:"medium",q:"When a sound source moves toward an observer, the observed frequency is:",opts:["Lower than emitted","Same as emitted","Higher than emitted","Zero"],ans:2,exp:"Doppler effect: source moving toward observer → observer detects higher frequency."},
  {topic:"Waves & Sound",diff:"hard",q:"The speed of light in a medium with refractive index n = 1.5 is:",opts:["1.5c","c/1.5 ≈ 2×10⁸ m/s","c × 1.5","c only"],ans:1,exp:"v = c/n = 3×10⁸/1.5 = 2×10⁸ m/s."},

  // OPTICS
  {topic:"Optics",diff:"easy",q:"The law of reflection states that the angle of incidence equals:",opts:["The angle of refraction","The angle of reflection","The critical angle","90°"],ans:1,exp:"Law of reflection: θ_incidence = θ_reflection, both measured from the normal."},
  {topic:"Optics",diff:"medium",q:"Snell's law describes:",opts:["Reflection of light","Refraction at an interface","Diffraction through a slit","Dispersion in a prism"],ans:1,exp:"Snell's law: n₁sinθ₁ = n₂sinθ₂."},
  {topic:"Optics",diff:"medium",q:"A converging (convex) lens can produce a real image when the object is:",opts:["Within the focal length","Beyond the focal length","At the focal point","Always"],ans:1,exp:"A convex lens produces a real image when the object is beyond the focal length."},
  {topic:"Optics",diff:"hard",q:"The thin lens equation: 1/f = 1/d_o + 1/d_i. If object is 30 cm from a converging lens with f = 10 cm, image distance is:",opts:["10 cm","15 cm","20 cm","30 cm"],ans:1,exp:"1/10 = 1/30 + 1/d_i → 1/d_i = 2/30 → d_i = 15 cm."},
  {topic:"Optics",diff:"medium",q:"Total internal reflection occurs when:",opts:["Light moves from less dense to more dense medium","Light hits a surface at exactly 45°","Light moves from more to less optically dense medium beyond critical angle","Wavelength equals path difference"],ans:2,exp:"TIR occurs when light travels from denser to less dense medium at an angle exceeding the critical angle."},
  {topic:"Optics",diff:"easy",q:"Which color of visible light has the shortest wavelength?",opts:["Red","Green","Violet","Yellow"],ans:2,exp:"Violet light has the shortest wavelength (~380–450 nm). Red has the longest (~620–750 nm)."},
  {topic:"Optics",diff:"medium",q:"A diverging (concave) lens always produces an image that is:",opts:["Real, inverted, and reduced","Virtual, upright, and reduced","Real, upright, and magnified","Virtual, inverted, and reduced"],ans:1,exp:"A concave (diverging) lens always produces a virtual, upright, and reduced image."},
  {topic:"Optics",diff:"hard",q:"The magnification of a lens is m = −d_i/d_o. A magnification of −2 means the image is:",opts:["Upright and magnified 2×","Inverted and magnified 2×","Upright and reduced 2×","Virtual and same size"],ans:1,exp:"Negative magnification means the image is inverted. |m| = 2 means it's magnified 2×."},
  {topic:"Optics",diff:"medium",q:"Fiber optics technology relies on which optical phenomenon?",opts:["Diffraction","Refraction","Total internal reflection","Interference"],ans:2,exp:"Optical fibers guide light by total internal reflection."},
  {topic:"Optics",diff:"medium",q:"The index of refraction n of a medium is defined as:",opts:["Speed in medium / c","c / speed in medium","Wavelength in vacuum / wavelength in medium","Both B and C"],ans:3,exp:"n = c/v. Also n = λ_vacuum/λ_medium. Both B and C are correct."},
  {topic:"Optics",diff:"medium",q:"The critical angle for total internal reflection depends on:",opts:["Wavelength only","Refractive indices of both media","Only the denser medium","Only the less dense medium"],ans:1,exp:"sinθ_c = n₂/n₁. Critical angle depends on the ratio of refractive indices."},
  {topic:"Optics",diff:"hard",q:"In a compound microscope, the objective lens produces:",opts:["A virtual, magnified image","A real, magnified image","A real, reduced image","A virtual, reduced image"],ans:1,exp:"The objective lens produces a real, inverted, magnified image used as object for the eyepiece."},
  {topic:"Optics",diff:"medium",q:"Which lens defect causes blurred vision at all distances due to unequal curvatures?",opts:["Myopia","Hyperopia","Astigmatism","Presbyopia"],ans:2,exp:"Astigmatism results from the cornea or lens having different curvatures in different planes."},

  // FLUID DYNAMICS
  {topic:"Fluid Dynamics",diff:"easy",q:"Pascal's principle states that pressure applied to an enclosed fluid is:",opts:["Absorbed by the container","Transmitted equally in all directions","Reduced by the fluid","Only transmitted upward"],ans:1,exp:"Pascal's principle: pressure is transmitted equally in all directions throughout an enclosed fluid."},
  {topic:"Fluid Dynamics",diff:"medium",q:"Archimedes' principle states the buoyant force equals:",opts:["Weight of object","Weight of fluid displaced","Volume of fluid displaced × g","Mass of object × fluid density"],ans:1,exp:"Buoyant force = weight of fluid displaced: F_b = ρ_fluid × V_displaced × g."},
  {topic:"Fluid Dynamics",diff:"medium",q:"Bernoulli's equation relates which quantities in fluid flow?",opts:["Only pressure and velocity","Pressure, velocity, and height","Pressure and density","Flow rate and pipe diameter"],ans:1,exp:"Bernoulli's equation: P + ½ρv² + ρgh = constant."},
  {topic:"Fluid Dynamics",diff:"hard",q:"A fluid flows through a pipe that narrows from 4 cm² to 1 cm². If initial speed is 1 m/s, speed in the narrow section is:",opts:["1 m/s","2 m/s","4 m/s","16 m/s"],ans:2,exp:"Continuity equation: A₁v₁ = A₂v₂ → 4×1 = 1×v₂ → v₂ = 4 m/s."},
  {topic:"Fluid Dynamics",diff:"medium",q:"An object floats when:",opts:["Its density equals water density","Buoyant force equals weight","It is less massive than displaced water","Both A and B"],ans:3,exp:"An object floats when buoyant force = weight (B), which happens when object density ≤ fluid density (A)."},
  {topic:"Fluid Dynamics",diff:"easy",q:"Viscosity of a fluid describes its:",opts:["Density","Resistance to flow","Buoyancy","Compressibility"],ans:1,exp:"Viscosity is a measure of a fluid's resistance to flow — honey is more viscous than water."},
  {topic:"Fluid Dynamics",diff:"medium",q:"Blood pressure is typically measured in mmHg. This unit represents:",opts:["Electrical pressure","Height of mercury column","Millimoles per gram","Milligrams of hemoglobin"],ans:1,exp:"mmHg refers to the height of a mercury column that the pressure can support."},
  {topic:"Fluid Dynamics",diff:"hard",q:"In Poiseuille's law, flow rate through a tube is proportional to:",opts:["r²","r³","r⁴","r"],ans:2,exp:"Poiseuille's law: Q = πr⁴ΔP/(8ηL). Flow rate is proportional to r⁴."},
  {topic:"Fluid Dynamics",diff:"medium",q:"Surface tension in liquids results from:",opts:["High viscosity","Net inward cohesive forces at the surface","Pressure differences","Gravity acting on surface molecules"],ans:1,exp:"Surface tension arises because molecules at the surface experience a net inward attractive force."},
  {topic:"Fluid Dynamics",diff:"easy",q:"Pressure in a fluid at depth h is given by:",opts:["P = ρgh","P = mgh","P = ρg/h","P = ρ/gh"],ans:0,exp:"Hydrostatic pressure: P = ρgh."},
  {topic:"Fluid Dynamics",diff:"hard",q:"Reynolds number (Re) characterizes:",opts:["Pressure in a fluid","Whether flow is laminar or turbulent","Buoyancy","Surface tension effects"],ans:1,exp:"Re = ρvL/η. Low Re indicates laminar flow; high Re indicates turbulent flow."},
  {topic:"Fluid Dynamics",diff:"medium",q:"Laminar flow in a blood vessel becomes turbulent when:",opts:["Viscosity increases","Velocity increases beyond a threshold","Vessel diameter decreases","Blood pressure drops"],ans:1,exp:"Turbulence occurs when Re exceeds ~2000. Increasing velocity increases Re."},
  {topic:"Fluid Dynamics",diff:"medium",q:"When blood flows through a stenosed (narrowed) artery, blood pressure in the stenosis is:",opts:["Higher than in wider regions","Lower than in wider regions","Equal to wider regions","Zero"],ans:1,exp:"By Bernoulli's principle: in the narrow region, velocity increases and pressure decreases."},
  {topic:"Fluid Dynamics",diff:"medium",q:"Which principle explains how airplane wings generate lift?",opts:["Pascal's principle","Archimedes' principle","Bernoulli's principle","Poiseuille's law"],ans:2,exp:"Wing shape causes faster airflow over the top → lower pressure above wing → lift."},
  {topic:"Fluid Dynamics",diff:"hard",q:"The gauge pressure of a fluid is:",opts:["Total pressure","Atmospheric pressure","Total pressure minus atmospheric pressure","Pressure due to fluid weight only"],ans:2,exp:"Gauge pressure = absolute pressure − atmospheric pressure."},

  // NUCLEAR & ATOMIC
  {topic:"Nuclear & Atomic",diff:"easy",q:"An alpha particle consists of:",opts:["2 protons and 2 neutrons","2 protons and 1 neutron","1 proton and 2 neutrons","4 neutrons"],ans:0,exp:"An alpha particle (α) is identical to a helium-4 nucleus: 2 protons + 2 neutrons."},
  {topic:"Nuclear & Atomic",diff:"easy",q:"Beta-minus decay involves emission of:",opts:["A proton","An electron and antineutrino","A neutron","A positron"],ans:1,exp:"Beta-minus decay: a neutron converts to a proton, emitting an electron and an antineutrino."},
  {topic:"Nuclear & Atomic",diff:"medium",q:"The half-life of a radioactive sample is 10 years. After 30 years, the fraction remaining is:",opts:["1/2","1/4","1/8","1/16"],ans:2,exp:"30 years = 3 half-lives. Fraction remaining = (1/2)³ = 1/8."},
  {topic:"Nuclear & Atomic",diff:"medium",q:"Which type of radiation has the greatest penetrating power?",opts:["Alpha","Beta","Gamma","Neutron radiation"],ans:2,exp:"Gamma rays are electromagnetic radiation with the greatest penetrating power."},
  {topic:"Nuclear & Atomic",diff:"hard",q:"In the photoelectric effect, the kinetic energy of ejected electrons depends on:",opts:["Intensity of light","Frequency of light","Both intensity and frequency","Neither — only metal type matters"],ans:1,exp:"KE_max = hf - φ. KE depends on frequency, not intensity."},
  {topic:"Nuclear & Atomic",diff:"medium",q:"The atomic number of an element represents:",opts:["Number of neutrons","Number of protons","Atomic mass","Number of electrons in outer shell"],ans:1,exp:"Atomic number Z = number of protons."},
  {topic:"Nuclear & Atomic",diff:"hard",q:"Mass-energy equivalence (E = mc²) implies that:",opts:["Mass can only convert to heat","Small masses correspond to enormous energies","Energy can be destroyed","Speed of light is variable"],ans:1,exp:"E = mc². Since c = 3×10⁸ m/s, even small masses correspond to huge amounts of energy."},
  {topic:"Nuclear & Atomic",diff:"medium",q:"Nuclear fission involves:",opts:["Combining light nuclei","Splitting heavy nuclei","Electron emission","Proton capture"],ans:1,exp:"Fission: a heavy nucleus splits into smaller nuclei, releasing enormous energy."},
  {topic:"Nuclear & Atomic",diff:"medium",q:"The Bohr model of the hydrogen atom predicts that electrons:",opts:["Move randomly around nucleus","Exist in specific quantized energy levels","Are spread in an electron cloud","Emit continuous spectra"],ans:1,exp:"Bohr's model: electrons occupy discrete circular orbits with specific energies."},
  {topic:"Nuclear & Atomic",diff:"hard",q:"Heisenberg's uncertainty principle states that:",opts:["Speed and mass cannot both be known","Position and momentum cannot simultaneously be known with arbitrary precision","Energy and charge are uncertain","Time and velocity cannot be measured together"],ans:1,exp:"ΔxΔp ≥ ℏ/2. The more precisely we know position, the less precisely we can know momentum."},
  {topic:"Nuclear & Atomic",diff:"medium",q:"Gamma radiation differs from alpha and beta radiation in that:",opts:["It has more mass","It carries no charge and is electromagnetic","It moves slower","It originates in the electron cloud"],ans:1,exp:"Gamma rays are high-energy electromagnetic radiation — no mass and no charge."},
  {topic:"Nuclear & Atomic",diff:"easy",q:"The number of neutrons in an atom equals:",opts:["Atomic number","Atomic mass","Atomic mass minus atomic number","Atomic number minus electrons"],ans:2,exp:"Neutrons = Mass number (A) − Atomic number (Z)."},
  {topic:"Nuclear & Atomic",diff:"hard",q:"The de Broglie wavelength of a particle is:",opts:["λ = h/p","λ = hp","λ = h/E","λ = E/h"],ans:0,exp:"de Broglie hypothesis: λ = h/p = h/(mv)."},
  {topic:"Nuclear & Atomic",diff:"medium",q:"In PET scanning, positron emission leads to:",opts:["Single gamma ray","Two 511 keV gamma rays emitted in opposite directions","Beta particle emission","Alpha decay"],ans:1,exp:"A positron annihilates with an electron, producing two 511 keV gamma rays at 180° apart."},
  {topic:"Nuclear & Atomic",diff:"medium",q:"Which equation correctly describes radioactive decay?",opts:["N = N₀e^(λt)","N = N₀e^(−λt)","N = N₀(2)^t","N = N₀/λt"],ans:1,exp:"N(t) = N₀e^(−λt). The number of nuclei decreases exponentially over time."},
  {topic:"Nuclear & Atomic",diff:"hard",q:"The binding energy per nucleon is greatest for:",opts:["Hydrogen","Iron-56","Uranium-235","Carbon-12"],ans:1,exp:"Iron-56 has the highest binding energy per nucleon (~8.8 MeV/nucleon), making it the most stable nucleus."},
  {topic:"Nuclear & Atomic",diff:"hard",q:"Which quantum number describes the shape of an atomic orbital?",opts:["Principal quantum number (n)","Angular momentum quantum number (l)","Magnetic quantum number (m_l)","Spin quantum number (m_s)"],ans:1,exp:"The angular momentum quantum number l describes orbital shape: l=0 (s), l=1 (p), l=2 (d)."},
  {topic:"Nuclear & Atomic",diff:"medium",q:"X-rays are produced when:",opts:["Nuclei decay","High-energy electrons are decelerated","Protons collide","Neutrons are absorbed"],ans:1,exp:"X-rays (bremsstrahlung) are produced when high-energy electrons rapidly decelerate."},
];

const TOPICS = ["All Topics","Mechanics","Thermodynamics","Electrostatics","Circuits","Waves & Sound","Optics","Fluid Dynamics","Nuclear & Atomic"];
const DIFF_COLOR = { easy:"#00e676", medium:"#ffd700", hard:"#ff4444" };
const DIFF_BG = { easy:"rgba(0,230,118,0.12)", medium:"rgba(255,215,0,0.12)", hard:"rgba(255,68,68,0.12)" };

export default function MCATPhysics() {
  const [topic, setTopic] = useState("All Topics");
  const [answered, setAnswered] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [shuffleKey, setShuffleKey] = useState(0);

  const filtered = useMemo(() => {
    const base = topic === "All Topics" ? questions : questions.filter(q => q.topic === topic);
    return [...base];
  }, [topic, shuffleKey]);

  const stats = useMemo(() => {
    const total = filtered.length;
    const ans = filtered.filter(q => answered[q.q] !== undefined).length;
    const correct = filtered.filter(q => answered[q.q] === q.ans).length;
    const pct = ans > 0 ? Math.round(correct / ans * 100) : 0;
    return { total, ans, correct, pct, remaining: total - ans };
  }, [filtered, answered]);

  function handleAnswer(qKey, optIdx) {
    if (answered[qKey] !== undefined) return;
    setAnswered(prev => ({ ...prev, [qKey]: optIdx }));
  }

  function handleShuffle() {
    setShuffleKey(k => k + 1);
    setShowResults(false);
  }

  function handleRestart() {
    setAnswered({});
    setShowResults(false);
  }

  const topicBreakdown = useMemo(() => {
    return TOPICS.slice(1).map(t => {
      const tqs = questions.filter(q => q.topic === t);
      const ta = tqs.filter(q => answered[q.q] !== undefined).length;
      const tc = tqs.filter(q => answered[q.q] === q.ans).length;
      return { t, ta, tc, pct: ta > 0 ? Math.round(tc/ta*100) : null };
    });
  }, [answered]);

  const s = {
    wrap: { background:"#0a0e1a", minHeight:"100vh", fontFamily:"system-ui,sans-serif", color:"#e8edf5" },
    header: { background:"linear-gradient(135deg,#0a0e1a,#111827)", borderBottom:"1px solid #2a3a55", padding:"16px 20px", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:12, position:"sticky", top:0, zIndex:100 },
    logo: { fontSize:"1.3rem", fontWeight:900, background:"linear-gradient(90deg,#00d4ff,#ff6b35)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" },
    logoSub: { fontSize:"0.68rem", color:"#7a8ba8", WebkitTextFillColor:"#7a8ba8", marginTop:2 },
    statsRow: { display:"flex", gap:16, flexWrap:"wrap" },
    stat: { textAlign:"center" },
    statNum: { fontFamily:"monospace", fontSize:"1.2rem", fontWeight:700, color:"#00d4ff" },
    statLabel: { fontSize:"0.65rem", color:"#7a8ba8", textTransform:"uppercase", letterSpacing:1 },
    btnRow: { display:"flex", gap:8 },
    btn: { background:"#1a2235", border:"1px solid #2a3a55", color:"#e8edf5", padding:"7px 14px", borderRadius:6, cursor:"pointer", fontSize:"0.78rem", fontFamily:"monospace" },
    btnPrimary: { background:"#00d4ff", border:"1px solid #00d4ff", color:"#000", padding:"7px 14px", borderRadius:6, cursor:"pointer", fontSize:"0.78rem", fontFamily:"monospace", fontWeight:700 },
    filterBar: { padding:"12px 20px", display:"flex", gap:8, flexWrap:"wrap", borderBottom:"1px solid #2a3a55", background:"#111827" },
    filterBtn: (active) => ({ padding:"5px 12px", borderRadius:20, border: active ? "1px solid #00d4ff":"1px solid #2a3a55", background: active ? "rgba(0,212,255,0.1)":"transparent", color: active ? "#00d4ff":"#7a8ba8", cursor:"pointer", fontSize:"0.75rem" }),
    main: { padding:"20px", maxWidth:860, margin:"0 auto" },
    progressWrap: { background:"#1a2235", borderRadius:4, height:5, marginBottom:20, overflow:"hidden" },
    progressBar: { height:"100%", background:"linear-gradient(90deg,#00d4ff,#ff6b35)", transition:"width 0.4s", borderRadius:4 },
    card: { background:"#1a2235", border:"1px solid #2a3a55", borderRadius:10, padding:"22px 22px 18px 26px", marginBottom:16, position:"relative", overflow:"hidden" },
    cardAccent: { position:"absolute", top:0, left:0, width:4, height:"100%", background:"linear-gradient(180deg,#00d4ff,#ff6b35)" },
    qMeta: { display:"flex", gap:8, marginBottom:10, alignItems:"center", flexWrap:"wrap" },
    qNum: { fontFamily:"monospace", fontSize:"0.72rem", color:"#7a8ba8" },
    qTopic: { fontSize:"0.68rem", padding:"2px 9px", borderRadius:20, background:"rgba(0,212,255,0.1)", color:"#00d4ff", border:"1px solid rgba(0,212,255,0.2)", fontWeight:700, textTransform:"uppercase", letterSpacing:0.5 },
    qDiff: (d) => ({ fontSize:"0.68rem", padding:"2px 9px", borderRadius:20, background:DIFF_BG[d], color:DIFF_COLOR[d], border:`1px solid ${DIFF_COLOR[d]}40`, fontWeight:700 }),
    qText: { fontSize:"0.95rem", lineHeight:1.65, marginBottom:16, color:"#e8edf5" },
    opts: { display:"flex", flexDirection:"column", gap:8 },
    opt: (state) => ({
      display:"flex", alignItems:"flex-start", gap:12, padding:"11px 14px", borderRadius:7,
      border: state==="correct" ? "1px solid #00e676" : state==="wrong" ? "1px solid #ff4444" : state==="selected" ? "1px solid #00d4ff" : "1px solid #2a3a55",
      background: state==="correct" ? "rgba(0,230,118,0.07)" : state==="wrong" ? "rgba(255,68,68,0.07)" : state==="selected" ? "rgba(0,212,255,0.07)" : "#111827",
      cursor: state ? "default" : "pointer",
    }),
    optLetter: (state) => ({
      width:24, height:24, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center",
      fontFamily:"monospace", fontSize:"0.72rem", fontWeight:700, flexShrink:0,
      background: state==="correct" ? "#00e676" : state==="wrong" ? "#ff4444" : state==="selected" ? "#00d4ff" : "#1a2235",
      color: state ? "#000" : "#7a8ba8",
      border: `1px solid ${state==="correct"?"#00e676":state==="wrong"?"#ff4444":state==="selected"?"#00d4ff":"#2a3a55"}`,
    }),
    optText: { fontSize:"0.88rem", lineHeight:1.5, paddingTop:2, color:"#e8edf5" },
    exp: { marginTop:12, padding:"12px 14px", borderRadius:7, background:"rgba(0,212,255,0.05)", border:"1px solid rgba(0,212,255,0.15)", fontSize:"0.84rem", lineHeight:1.6, color:"#b8cce0" },
    // Results
    resultsWrap: { textAlign:"center", padding:"40px 20px" },
    scoreBig: { fontSize:"5rem", fontWeight:900, background:"linear-gradient(135deg,#00d4ff,#ff6b35)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", lineHeight:1 },
    scoreLabel: { color:"#7a8ba8", fontSize:"0.95rem", margin:"10px 0 28px" },
    breakdownGrid: { display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))", gap:12, maxWidth:600, margin:"0 auto 32px" },
    breakCard: { background:"#1a2235", border:"1px solid #2a3a55", borderRadius:9, padding:"16px 12px", textAlign:"center" },
    breakNum: { fontFamily:"monospace", fontSize:"1.6rem", fontWeight:700, color:"#00d4ff" },
    breakLabel: { fontSize:"0.7rem", color:"#7a8ba8", marginTop:4 },
    breakSub: { fontSize:"0.65rem", color:"#4a5a6a", marginTop:3 },
  };

  if (showResults) {
    const totalAns = Object.keys(answered).length;
    const totalCorrect = questions.filter(q => answered[q.q] === q.ans).length;
    const pct = totalAns > 0 ? Math.round(totalCorrect/totalAns*100) : 0;
    return (
      <div style={s.wrap}>
        <div style={s.header}>
          <div><div style={s.logo}>MCAT Physics</div><div style={s.logoSub}>Chemical & Physical Foundations · 150 Questions</div></div>
          <div style={s.btnRow}>
            <button style={s.btn} onClick={() => setShowResults(false)}>← Back</button>
            <button style={s.btnPrimary} onClick={handleRestart}>Restart</button>
          </div>
        </div>
        <div style={s.resultsWrap}>
          <div style={s.scoreBig}>{pct}%</div>
          <div style={s.scoreLabel}>Final Score — {totalCorrect} of {totalAns} answered correctly</div>
          <div style={s.breakdownGrid}>
            {topicBreakdown.map(({t,ta,tc,pct:p}) => (
              <div key={t} style={s.breakCard}>
                <div style={s.breakNum}>{p !== null ? p+"%" : "--"}</div>
                <div style={s.breakLabel}>{t}</div>
                <div style={s.breakSub}>{tc}/{ta} correct</div>
              </div>
            ))}
          </div>
          <button style={{...s.btnPrimary, fontSize:"1rem", padding:"12px 28px"}} onClick={handleRestart}>Restart Quiz</button>
        </div>
      </div>
    );
  }

  return (
    <div style={s.wrap}>
      <div style={s.header}>
        <div>
          <div style={s.logo}>MCAT Physics</div>
          <div style={s.logoSub}>Chemical & Physical Foundations · 150 Questions</div>
        </div>
        <div style={s.statsRow}>
          <div style={s.stat}><div style={s.statNum}>{stats.ans}</div><div style={s.statLabel}>Answered</div></div>
          <div style={s.stat}><div style={{...s.statNum, color:"#00e676"}}>{stats.correct}</div><div style={s.statLabel}>Correct</div></div>
          <div style={s.stat}><div style={{...s.statNum, color:"#ffd700"}}>{stats.pct}%</div><div style={s.statLabel}>Score</div></div>
          <div style={s.stat}><div style={{...s.statNum, color:"#7a8ba8"}}>{stats.remaining}</div><div style={s.statLabel}>Left</div></div>
        </div>
        <div style={s.btnRow}>
          <button style={s.btn} onClick={handleShuffle}>Shuffle</button>
          <button style={s.btnPrimary} onClick={() => setShowResults(true)}>Results</button>
        </div>
      </div>

      <div style={s.filterBar}>
        {TOPICS.map(t => (
          <button key={t} style={s.filterBtn(topic===t)} onClick={() => { setTopic(t); setShowResults(false); }}>{t}</button>
        ))}
      </div>

      <div style={s.main}>
        <div style={s.progressWrap}>
          <div style={{...s.progressBar, width: stats.total > 0 ? (stats.ans/stats.total*100)+"%" : "0%" }} />
        </div>

        {filtered.map((q, i) => {
          const userAns = answered[q.q];
          const isAnswered = userAns !== undefined;
          return (
            <div key={q.q + i} style={s.card}>
              <div style={s.cardAccent} />
              <div style={s.qMeta}>
                <span style={s.qNum}>Q{questions.indexOf(q)+1}</span>
                <span style={s.qTopic}>{q.topic}</span>
                <span style={s.qDiff(q.diff)}>{q.diff.charAt(0).toUpperCase()+q.diff.slice(1)}</span>
              </div>
              <div style={s.qText}>{q.q}</div>
              <div style={s.opts}>
                {q.opts.map((opt, oi) => {
                  let state = null;
                  if (isAnswered) {
                    if (oi === q.ans) state = "correct";
                    else if (oi === userAns) state = "wrong";
                  }
                  return (
                    <div key={oi} style={s.opt(state)} onClick={() => handleAnswer(q.q, oi)}>
                      <div style={s.optLetter(state)}>{String.fromCharCode(65+oi)}</div>
                      <div style={s.optText}>{opt}</div>
                    </div>
                  );
                })}
              </div>
              {isAnswered && (
                <div style={s.exp}><strong style={{color:"#00d4ff"}}>Explanation:</strong> {q.exp}</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
