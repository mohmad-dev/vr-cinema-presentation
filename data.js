/* =========================================================
   VR ODYSSEY — 11 CINEMATIC STATIONS DATA (TAHA AHMED TAHA)
   Every station lives inside one continuous 3D flight world
   with tailored lighting, accent palette, Web Audio chords,
   live 3D interactive demos, and speaker cue cards.
   ========================================================= */
window.VR_STATIONS = [
  {
    id: 0,
    num: '01',
    roman: 'ACT I',
    short: 'Prologue',
    img: './assets/world-00.png',
    telemetry: 'MARS ORBIT · IMMERSION 100%',
    accent: '#F09458',
    particleColor: '#F5B882',
    starColor: '#FFD29D',
    layout: 'cover',
    chord: [146.83, 220.0, 293.66],
    kicker: 'STATION 01 · THE HOOK',
    title: 'TRAVEL TO <em>MARS</em>.<br>RETURN BEFORE THIS TALK ENDS.',
    lead: 'Perform a precise surgery without ever holding a scalpel in your life. <strong>This is not science fiction — this is Virtual Reality.</strong>',
    cues: [
      { tag: 'HOOK', text: 'Look at the audience and ask slowly: "What if I told you that you can travel to Mars right now—and return before my presentation ends?"' },
      { tag: 'PAUSE 2s', text: 'Let the question land, then ask: "And what if you could perform a precise surgery without ever touching a scalpel in your life?"' },
      { tag: 'DELIVER', text: '"No, this is not science fiction. This is Virtual Reality—and this is exactly what VR makes possible in real life."' }
    ]
  },
  {
    id: 1,
    num: '02',
    roman: 'ACT II',
    short: 'What Is VR',
    img: './assets/world-01.png',
    telemetry: 'SPATIAL PORTAL · 360° DEPTH',
    accent: '#F2C97D',
    particleColor: '#F5D08A',
    starColor: '#FFE4A3',
    layout: 'story',
    chord: [164.81, 246.94, 329.63],
    kicker: 'STATION 02 · THE PORTAL',
    title: 'NOT A SCREEN.<br>A <em>LIVING WORLD</em>.',
    lead: 'Virtual Reality transports you from your physical room into an interactive three-dimensional digital universe.',
    beats: [
      { tag: 'SEE', copy: '<strong>360° Depth Immersion</strong> wraps your entire field of vision in real scale.' },
      { tag: 'HEAR', copy: '<strong>Spatial 3D Audio</strong> surrounds you with realistic directional sound.' },
      { tag: 'INTERACT', copy: '<strong>Full Presence</strong> lets you live inside the experience instead of watching it.' }
    ],
    cues: [
      { tag: 'DEFINE', text: '"Virtual Reality is a technology that transports you from your real world into a three-dimensional digital world."' },
      { tag: 'EMPHASIS', text: '"You don’t just watch a flat screen—you see, hear, and interact with everything as if you are truly living inside it."' },
      { tag: 'ROADMAP', text: '"Next, we will discover how it started, how it works, where it changes lives, and its real advantages and risks."' }
    ]
  },
  {
    id: 2,
    num: '03',
    roman: 'ACT III',
    short: 'Origins',
    img: './assets/world-02.png',
    telemetry: 'ARCHIVE · 1962 → 1987',
    accent: '#D99B4E',
    particleColor: '#E8B86D',
    starColor: '#F6CE7C',
    layout: 'story',
    chord: [174.61, 261.63, 349.23],
    kicker: 'STATION 03 · 1962 — 1987',
    title: 'THE <em>PIONEERS</em> OF REALITY',
    lead: 'Decades before modern headsets, three visionaries laid the foundations of simulated worlds.',
    pioneers: [
      { img: './assets/pioneers/sensorama.png', name: 'Morton Heilig', year: '1962 · Sensorama' },
      { img: './assets/pioneers/sutherland.jpg', name: 'Ivan Sutherland', year: '1968 · First HMD' },
      { img: './assets/pioneers/lanier.jpg', name: 'Jaron Lanier', year: '1987 · Coined VR' }
    ],
    beats: [
      { tag: '1962', copy: '<strong>Sensorama</strong> — Morton Heilig built the first multi-sensory reality machine.' },
      { tag: '1968', copy: '<strong>The Sword of Damocles</strong> — Ivan Sutherland created the first VR headset in history.' },
      { tag: '1987', copy: '<strong>"Virtual Reality"</strong> — Jaron Lanier coined the term for the very first time.' }
    ],
    demoAction: { label: 'Power On 1968 CRT Lenses' },
    cues: [
      { tag: '1962', text: '"The idea began in 1962 with scientist Morton Heilig, who created Sensorama—the first machine to simulate multi-sensory reality."' },
      { tag: '1968', text: '"In 1968, Ivan Sutherland built the first VR headset in history, called The Sword of Damocles. Click [Power On 1968 CRT Lenses] to light up the twin CRT wireframe displays!"' },
      { tag: '1987', text: '"And in 1987, Jaron Lanier officially coined the term Virtual Reality for the first time."' }
    ]
  },
  {
    id: 3,
    num: '04',
    roman: 'ACT IV',
    short: 'How It Works',
    img: './assets/world-03.png',
    telemetry: 'OPTICS · 6DoF TRACKING · 120Hz',
    accent: '#60A5FA',
    particleColor: '#93C5FD',
    starColor: '#BAE6FD',
    layout: 'story',
    chord: [196.0, 293.66, 392.0],
    kicker: 'STATION 04 · OPTICS & 6DoF SENSORS',
    title: 'HOW YOUR BRAIN <em>BELIEVES IT</em>',
    lead: 'The moment the headset closes over your eyes, dual optics and precision sensors synchronize with human perception.',
    hasStereoDemo: true,
    hasExplodeDemo: true,
    beats: [
      { tag: '01 OPTICS', copy: '<strong>Two Offset Images</strong> — one for each eye—merged by your brain into true 3D depth.' },
      { tag: '02 SENSORS', copy: '<strong>Head &amp; Hand Tracking</strong> follows every tilt and movement in milliseconds.' },
      { tag: '03 PRESENCE', copy: '<strong>Living Sync</strong> — look right and the world turns with you; move and it moves around you.' }
    ],
    cues: [
      { tag: 'EXPLAIN', text: '"How does VR work? When you wear the headset, the screen displays two slightly different images—one for each eye—and your brain merges them into real 3D depth."' },
      { tag: 'LIVE DEMO', text: 'Use [Explode 3D Layers] to inspect every layer of the headset, or click [Split Dual-Eye VR View] to show Left Eye vs Right Eye!' },
      { tag: 'CONCLUDE', text: '"At the same moment, sensors track your head and hands. Look right and the world looks with you—that is why you feel inside it."' }
    ]
  },
  {
    id: 4,
    num: '05',
    roman: 'ACT V',
    short: 'VR · AR · MR',
    img: './assets/world-04.png',
    telemetry: 'SPECTRUM · VR / AR / MR',
    accent: '#60A5FA',
    particleColor: '#7DD3FC',
    starColor: '#E0F2FE',
    layout: 'story',
    chord: [220.0, 329.63, 440.0],
    kicker: 'STATION 05 · THE REALITY SPECTRUM',
    title: 'THREE TYPES OF <em>REALITY</em>',
    lead: 'From total digital immersion to seamless fusion with the physical room around you.',
    beats: [
      { tag: 'VR', copy: '<strong>Virtual Reality</strong> — Enter a fully digital world, completely separated from physical reality.' },
      { tag: 'AR', copy: '<strong>Augmented Reality</strong> — Adds digital elements to your real world without separating you from it.' },
      { tag: 'MR', copy: '<strong>Mixed Reality</strong> — Merges both worlds so digital objects physically interact with your room.' }
    ],
    quote: '“The first takes you to another world, the second adds to your world, and the third merges them together.”',
    demoAction: { label: 'Focus Orb: VR → AR → MR' },
    cues: [
      { tag: 'COMPARE', text: 'Click the VR, AR, or MR cards to spotlight each live 3D orb: "VR (golden galaxy) puts you in a 100% digital world; AR (blue hex tiles) overlays your real room; MR (armillary rings) merges both together."' },
      { tag: 'PUNCHLINE', text: 'Deliver the summary slowly: "In short: the first takes you to another world, the second adds to your world, and the third merges them together."' }
    ]
  },
  {
    id: 5,
    num: '06',
    roman: 'ACT VI',
    short: 'Human Mastery',
    img: './assets/world-05.png',
    telemetry: 'SIMULATION · ZERO RISK LAB',
    accent: '#2DD4BF',
    particleColor: '#5EEAD4',
    starColor: '#99F6E4',
    layout: 'story',
    chord: [174.61, 261.63, 392.0],
    kicker: 'STATION 06 · REAL-WORLD IMPACT',
    title: 'MASTERY WITHOUT <em>FEAR</em>',
    lead: 'Turning medicine, education, and aviation into safe, repeatable proving grounds.',
    beats: [
      { tag: 'MEDICINE', copy: '<strong>Zero-Risk Surgery</strong> — Practice your first operation calmly before entering the real operating room.' },
      { tag: 'EDUCATION', copy: '<strong>Living History</strong> — Students no longer just read history; they walk through it and live it.' },
      { tag: 'TRAINING', copy: '<strong>Pilots &amp; Astronauts</strong> — Learn to fly on the ground and rehearse space missions without fear.' }
    ],
    demoAction: { label: 'Run Surgical Pulse Telemetry' },
    cues: [
      { tag: 'MEDICINE', text: '"In Medicine, surgeons practice their first operation without fear, reaching the real operating room with calm confidence."' },
      { tag: 'EDUCATION', text: '"In Education, students travel through history instead of memorizing pages—they no longer read history, they live it."' },
      { tag: 'TRAINING', text: '"In Training, pilots learn to fly safely on the ground and astronauts rehearse every step before launch."' }
    ]
  },
  {
    id: 6,
    num: '07',
    roman: 'ACT VII',
    short: 'High Stakes',
    img: './assets/world-06.png',
    telemetry: 'COMMAND · TACTICAL GRID',
    accent: '#F59E0B',
    particleColor: '#FBBF24',
    starColor: '#FDE68A',
    layout: 'story',
    chord: [146.83, 220.0, 329.63],
    kicker: 'STATION 07 · HIGH-STAKES & CINEMA',
    title: 'DEFENSE, <em>CYBER</em> &amp; ENTERTAINMENT',
    lead: 'Raising operational readiness under pressure while transforming modern storytelling.',
    beats: [
      { tag: 'ARMY', copy: '<strong>Tactical Simulation</strong> — Soldiers rehearse military plans and raids in realistic environments, raising readiness.' },
      { tag: 'CYBER SEC', copy: '<strong>Live Breach Training</strong> — Engineers counter simulated cyber attacks on company systems with confidence and zero stress.' },
      { tag: 'CINEMA', copy: '<strong>Immersive Entertainment</strong> — Live directly inside games and movies instead of merely watching them.' }
    ],
    demoAction: { label: 'Trigger Cyber Defense Drill' },
    cues: [
      { tag: 'ARMY', text: '"In the Army, VR trains soldiers on tactical plans and raids in realistic environments—improving performance and military readiness."' },
      { tag: 'CYBER', text: '"In Cyber Security, engineers rehearse countering live cyber attacks against their company’s network—building decisive confidence without fear or real damage."' },
      { tag: 'ENTERTAIN', text: '"And in Entertainment, VR lets you step directly inside the movie or game instead of watching from outside."' }
    ]
  },
  {
    id: 7,
    num: '08',
    roman: 'ACT VIII',
    short: 'The Trinity',
    img: './assets/world-07.png',
    telemetry: 'CONVERGENCE · VR + AI + CYBER',
    accent: '#A78BFA',
    particleColor: '#C4B5FD',
    starColor: '#DDD6FE',
    layout: 'story',
    chord: [196.0, 293.66, 440.0],
    kicker: 'STATION 08 · THE CONVERGENCE',
    title: 'THE WORLD, THE MIND &amp; <em>THE SHIELD</em>',
    lead: 'Virtual Reality is no longer isolated—it unites with Artificial Intelligence and Cyber Security.',
    beats: [
      { tag: 'VR · WORLD', copy: '<strong>The Spatial Realm</strong> — Immersive worlds where humans learn, build, and connect.' },
      { tag: 'AI · MIND', copy: '<strong>Adaptive Intelligence</strong> — Learns from your actions to craft smarter, deeply personalized worlds.' },
      { tag: 'CYBER · SHIELD', copy: '<strong>Digital Armor</strong> — Protects user identity and data from hacking so the experience stays safe.' }
    ],
    demoAction: { label: 'Engage Cyber Security Shield' },
    cues: [
      { tag: 'SYNTHESIS', text: '"Virtual Reality is no longer a separate world—it is closely united with Artificial Intelligence and Cyber Security."' },
      { tag: 'METAPHOR', text: '"Think of it this way: AI is the MIND that makes the virtual world smarter and personal. Cyber Security is the SHIELD that guards your data and identity from hacking."' },
      { tag: 'RESULT', text: '"Together, intelligence and protection create a more advanced and safer future."' }
    ]
  },
  {
    id: 8,
    num: '09',
    roman: 'ACT IX',
    short: 'Balance',
    img: './assets/world-08.png',
    telemetry: 'EVALUATION · PROMISE VS RISK',
    accent: '#F2C97D',
    particleColor: '#F5D08A',
    starColor: '#FDE68A',
    layout: 'clash',
    chord: [164.81, 246.94, 311.13],
    kicker: 'STATION 09 · PROMISE VS. RISK',
    title: 'THE <em>DOUBLE-EDGED</em> REALITY',
    pros: [
      { t: '1. Unforgettable Experience', d: 'You live information instead of watching it—staying in memory faster and longer.' },
      { t: '2. Mistakes Without a Price', d: 'Make mistakes and try again without losing anything or risking lives.' },
      { t: '3. Breaking Space & Time', d: 'Visit distant worlds or past eras while sitting right in your room.' },
      { t: '4. Learning Made For You', d: 'Virtual worlds adapt dynamically to your exact level and speed.' }
    ],
    cons: [
      { t: '1. High Cost', d: 'Advanced VR headsets and hardware remain expensive and unequal in access.' },
      { t: '2. Physical Exhaustion', d: 'Extended sessions can cause dizziness, eye strain, and lost focus.' },
      { t: '3. Isolation From Reality', d: 'Deep attachment risks pulling us away from real people and real life.' },
      { t: '4. Privacy Risk', d: 'You enter with your voice, gaze, and movements—any hack is deeply personal.' }
    ],
    cues: [
      { tag: 'PROS', text: 'Gesture left: "VR gives us 4 huge advantages: unforgettable lived memory, mistakes without a price, breaking limits of place and time, and adaptive learning."' },
      { tag: 'CONS', text: 'Gesture right: "Yet we must stay honest about 4 real risks: high cost, physical eye strain and dizziness, isolation from real life, and biometric privacy risk."' }
    ]
  },
  {
    id: 9,
    num: '10',
    roman: 'ACT X',
    short: 'The Future',
    img: './assets/world-09.png',
    telemetry: 'HORIZON · 2035 FORECAST',
    accent: '#F2C97D',
    particleColor: '#F5D08A',
    starColor: '#FFF0B8',
    layout: 'story',
    chord: [220.0, 329.63, 493.88],
    kicker: 'STATION 10 · HORIZON 2035',
    title: 'NOT A SCREEN YOU WATCH—<br>A WORLD YOU <em>ENTER</em>',
    lead: 'Virtual Reality will weave into daily work, education, and human connection across continents.',
    beats: [
      { tag: 'DAILY LIFE', copy: '<strong>Work, Learn &amp; Meet</strong> inside shared virtual spaces as if standing in the same room.' },
      { tag: 'EMPATHIC AI', copy: '<strong>Emotion-Aware AI</strong> that understands your feelings and builds worlds shaped like your dreams.' },
      { tag: 'GUARDIAN', copy: '<strong>Cyber Security First</strong> — protecting our minds, data, and digital lives inside this new world.' }
    ],
    quote: '“Whoever controls this future is the one who understands now how to unite intelligence, reality, and protection.”',
    cues: [
      { tag: 'VISION', text: '"The future will not be a screen you look at—it will be a world you enter. We will learn, work, and meet in VR as if in the same room."' },
      { tag: 'AI + CYBER', text: '"AI will understand our feelings and craft dreamlike worlds—making Cyber Security more vital than ever to protect our minds and lives."' },
      { tag: 'KEY LINE', text: '"Whoever leads this future is the one who understands today how to combine intelligence, reality, and protection."' }
    ]
  },
  {
    id: 10,
    num: '11',
    roman: 'ACT XI',
    short: 'Finale',
    img: './assets/world-10.png',
    telemetry: 'NEW ERA · PRESENTATION COMPLETE',
    accent: '#F5D08A',
    particleColor: '#F5D08A',
    starColor: '#FFF3C4',
    layout: 'finale',
    chord: [146.83, 220.0, 293.66, 440.0],
    kicker: 'STATION 11 · CONCLUSION',
    title: 'THE BEGINNING OF A <em>NEW ERA</em>',
    lead: 'Virtual Reality is not just a game or a gadget—it unites <strong>machine intelligence</strong>, <strong>human imagination</strong>, and <strong>digital security</strong>. We are no longer predicting the future; we are building it with our own hands.',
    finaleQuestion: 'ARE WE READY TO LEAD IT?',
    thankYou: 'THANK YOU FOR YOUR ATTENTION',
    closingLine: 'Thank you for joining this journey beyond the screen.',
    cues: [
      { tag: 'CLOSING', text: 'Slow down your voice: "In the end, Virtual Reality is not just a game—it is the beginning of a new era combining machine intelligence, human imagination, and technology security."' },
      { tag: 'PAUSE 2s', text: '"We are no longer just talking about the future—we are making it with our own hands."' },
      { tag: 'FINALE', text: '"So the question is no longer: Will this world change our lives? The question has become: Are we ready to lead it? Thank you."' }
    ]
  }
];
