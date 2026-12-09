(() => {
  const accessories = [
    // =========================================================================
    // HEADSETS — SOUNDCORE BY ANKER
    // =========================================================================
    {
      brand: 'Soundcore',
      category: 'Headsets',
      model: 'Space One Pro',
      badge: 'Flagship ANC · Super-Foldable',
      photo: 'assets/accessories/soundcore-space-one-pro.jpg',
      summary: 'Super-foldable FlexiCurve ANC over-ear headphones with 4-stage adaptive noise cancelling, Dolby Audio and LDAC.',
      specs: [
        'Form factor: Over-ear, FlexiCurve super-foldable structure (reduces folded footprint by 50%)',
        'Active Noise Cancellation: 4-stage adaptive ANC system',
        'Drivers & audio: Triple-composite drivers (PEEK + Polyurethane) with Dolby Audio support',
        'Bluetooth & codecs: Bluetooth 5.3 · SBC, AAC, LDAC (Hi-Res Wireless)',
        'Battery life: Up to 40 hours (ANC On) / up to 60 hours (ANC Off)',
        'Fast charging: 5-minute charge provides up to 8 hours of playback',
        'Connectivity: Multipoint pairing + 3.5mm AUX wired mode · ~286 g'
      ]
    },
    {
      brand: 'Soundcore',
      category: 'Headsets',
      model: 'Space One',
      badge: 'Adaptive ANC · LDAC',
      photo: 'assets/accessories/soundcore-space-one.jpg',
      summary: 'Over-ear wireless headphones with adaptive ANC, 40mm custom drivers, LDAC and up to 55 hours of battery life.',
      specs: [
        'Form factor: Over-ear folding design with 8° rotating ergonomic ear cups (~265 g)',
        'Active Noise Cancellation: Adaptive ANC detecting ambient noise and sound leakage',
        'Drivers: 40mm customized dynamic drivers',
        'Bluetooth & codecs: Bluetooth 5.3 · SBC, AAC, LDAC (Hi-Res Wireless)',
        'Battery life: Up to 40 hours (ANC On) / up to 55 hours (ANC Off)',
        'Fast charging: 5-minute charge provides up to 4 hours of playback',
        'Connectivity: Multipoint Bluetooth connection + 3.5mm AUX wired input'
      ]
    },
    {
      brand: 'Soundcore',
      category: 'Headsets',
      model: 'Space Q45',
      badge: 'Up to 65h Battery · LDAC',
      photo: 'assets/accessories/soundcore-space-q45.webp',
      summary: 'Long-endurance over-ear headphones with 3-stage ANC (up to 98% noise reduction), silk/ceramic drivers and 65h battery.',
      specs: [
        'Form factor: Over-ear with rotating retractable cups and hard travel case (~292–297 g)',
        'Active Noise Cancellation: Upgraded 3-stage ANC targeting up to 98% of ambient noise',
        'Drivers: 40mm double-layer diaphragm drivers (silk and ceramic)',
        'Bluetooth & codecs: Bluetooth 5.3 · SBC, AAC, LDAC (Hi-Res Wireless)',
        'Battery life: Up to 50 hours (ANC On) / up to 65 hours (ANC Off)',
        'Fast charging: 5-minute charge provides up to 4 hours of playback',
        'Connectivity: Multipoint connection + 3.5mm AUX wired mode'
      ]
    },
    {
      brand: 'Soundcore',
      category: 'Headsets',
      model: 'Life Q35 (A3027)',
      badge: 'Hi-Res LDAC · Wear Detection',
      photo: 'assets/accessories/soundcore-life-q35.jpg',
      summary: 'Custom silk-diaphragm over-ear headphones with Hybrid ANC, LDAC Hi-Res Wireless, NFC and wearing detection.',
      specs: [
        'Model code: A3027 · Over-ear foldable design',
        'Active Noise Cancellation: Hybrid ANC with Transport, Outdoor and Indoor modes',
        'Drivers & audio: Custom silk-diaphragm drivers · Hi-Res Audio & Hi-Res Audio Wireless',
        'Bluetooth & codecs: Bluetooth 5.0 · LDAC, AAC, SBC',
        'Battery life: Up to 40 hours (ANC On) / up to 60 hours (ANC Off) · 5 min = 4 hours',
        'Calls & sensors: 2 AI uplink noise-reduction mics · Auto-pause wearing detection · NFC fast pairing',
        'Connectivity: Multipoint (2 devices) + Soundcore App EQ + 3.5mm AUX with inline mic support'
      ]
    },
    {
      brand: 'Soundcore',
      category: 'Headsets',
      model: 'Life Q30',
      badge: 'Hybrid ANC · 60h Playtime',
      photo: 'assets/accessories/soundcore-life-q30.webp',
      summary: 'Foldable over-ear Hybrid ANC headphones with 3 noise cancellation modes, NFC pairing and up to 60 hours playtime.',
      specs: [
        'Form factor: Over-ear foldable design with travel case (~260 g)',
        'Active Noise Cancellation: Hybrid ANC with Transport, Indoor and Outdoor modes',
        'Drivers: 40mm custom dynamic drivers',
        'Bluetooth & codecs: Bluetooth 5.0 · SBC, AAC · NFC fast pairing (Android)',
        'Battery life: Up to 40 hours (ANC On) / up to 60 hours (ANC Off)',
        'Fast charging: 5-minute charge provides up to 4 hours of playback',
        'Connectivity: Multipoint pairing (2 devices) + 3.5mm AUX wired playback'
      ]
    },
    {
      brand: 'Soundcore',
      category: 'Headsets',
      model: 'Life Q20+ (A3045)',
      badge: 'Hybrid ANC · Soundcore App',
      photo: 'assets/accessories/soundcore-life-q20-plus.webp',
      summary: '40mm oversized drivers with 4-microphone Hybrid ANC, memory foam earcups and Soundcore App EQ customization.',
      specs: [
        'Model code: A3045 · Over-ear memory foam earcups',
        'Active Noise Cancellation: Hybrid ANC (4 microphones, reduces up to 90% of low/mid frequencies)',
        'Drivers: 40mm oversized dynamic drivers · Hi-Res Audio via wired AUX mode',
        'Bluetooth & codecs: Bluetooth 5.0 (up to 15m range) · SBC, AAC',
        'Battery life: Up to 40 hours (Bluetooth + ANC) / up to 60 hours (Bluetooth mode)',
        'Fast charging: 5-minute charge provides up to 4 hours of playback',
        'Connectivity: Multipoint (2 devices) + Soundcore App EQ + 3.5mm AUX port'
      ]
    },
    {
      brand: 'Soundcore',
      category: 'Headsets',
      model: 'Q20i',
      badge: 'Hybrid ANC · Multipoint',
      photo: 'assets/accessories/soundcore-q20i.jpg',
      summary: 'Affordable over-ear Hybrid ANC headphones with 40mm dynamic drivers, dual-device Bluetooth and 60h battery.',
      specs: [
        'Form factor: Over-ear foldable design (~215–260 g)',
        'Active Noise Cancellation: Hybrid Active Noise Cancellation',
        'Drivers: 40mm dynamic drivers',
        'Bluetooth & codecs: Bluetooth 5.0 · SBC, AAC',
        'Battery life: Up to 40 hours (ANC On) / up to 60 hours (ANC Off)',
        'Fast charging: 5-minute charge provides up to 4 hours of playback',
        'Connectivity: Multipoint (2 devices) + 3.5mm AUX wired mode'
      ]
    },
    {
      brand: 'Soundcore',
      category: 'Headsets',
      model: 'Q11i (A3005)',
      badge: 'BassUp · 60h Battery',
      photo: 'assets/accessories/soundcore-q11i.jpg',
      summary: 'Over-ear wireless headphones featuring one-touch BassUp technology, Bluetooth 5.3, 60h battery and wired Hi-Res Audio.',
      specs: [
        'Model code: A3005 · Foldable over-ear memory foam cushions',
        'Drivers & audio: Custom 40mm dynamic drivers · Hi-Res Audio via included 3.5mm AUX cable',
        'Bass feature: Physical one-touch BassUp boost button + voice assistant long-press',
        'Noise isolation: Passive noise isolation (no active ANC)',
        'Bluetooth: Bluetooth 5.3 with multipoint connection and built-in call microphone',
        'Battery life: Up to 60 hours Bluetooth playtime · USB-C full charge in ~2 hours',
        'Fast charging: 5-minute charge provides up to 4 hours of playback'
      ]
    },
    {
      brand: 'Soundcore',
      category: 'Headsets',
      model: 'H30i',
      badge: 'Ultra-Light · 70h Playtime',
      photo: 'assets/accessories/soundcore-h30i.jpg',
      summary: 'Ultra-lightweight 183g on-ear wireless headphones with Bluetooth 5.3, multipoint pairing and up to 70 hours playtime.',
      specs: [
        'Form factor: On-ear, lightweight foldable design (~183 g)',
        'Drivers: 40mm dynamic drivers',
        'Bluetooth & codecs: Bluetooth 5.3 · SBC, AAC · Multipoint (2 devices)',
        'Battery life: Up to 70 hours wireless Bluetooth playback',
        'Fast charging: 5-minute charge provides up to 4 hours of playback',
        'Audio mode: Wireless Bluetooth only (no ANC, no 3.5mm jack)'
      ]
    },

    // =========================================================================
    // HEADSETS — SONY WH-1000XM3 TO WH-1000XM6
    // =========================================================================
    {
      brand: 'Sony',
      category: 'Headsets',
      model: 'WH-1000XM3',
      badge: 'QN1 ANC · aptX HD & LDAC',
      photo: 'assets/accessories/sony-wh-1000xm3.jpg',
      summary: 'Classic foldable Sony noise-canceling headphones with QN1 processor, aptX HD, LDAC, NFC and 30-hour ANC battery.',
      specs: [
        'Processor: HD Noise Canceling Processor QN1 · Weight ~254 g',
        'Driver unit: 40mm dome type (CCAW Voice Coil)',
        'Bluetooth & codecs: Bluetooth 4.2 · SBC, AAC, aptX, aptX HD, LDAC · NFC supported',
        'Design: Swivel and foldable into compact hard carrying case',
        'Battery life: Max 30 hours (ANC On) / max 38 hours (ANC Off)',
        'Charging: USB-C (~3 hours full charge) · 10-min quick charge = ~5 hours playback',
        'Wired operation: Passive and active 3.5mm playback'
      ]
    },
    {
      brand: 'Sony',
      category: 'Headsets',
      model: 'WH-1000XM4',
      badge: 'Multipoint · DSEE Extreme',
      photo: 'assets/accessories/sony-wh-1000xm4.jpg',
      summary: 'Foldable Sony ANC headphones adding multipoint Bluetooth pairing, Speak-to-Chat and DSEE Extreme upscaling.',
      specs: [
        'Processor: HD Noise Canceling Processor QN1 + Bluetooth Audio SoC · Weight ~254 g',
        'Driver unit: 40mm dome type (CCAW Voice Coil)',
        'Bluetooth & codecs: Bluetooth 5.0 · SBC, AAC, LDAC · Multipoint + NFC supported',
        'Smart features: Speak-to-Chat, wearing detection and DSEE Extreme upscaling',
        'Battery life: Max 30 hours (ANC On) / max 38 hours (ANC Off)',
        'Charging: USB-C (~3 hours full charge) · 10-min quick charge = ~5 hours playback',
        'Design & wired mode: Swivel and foldable hard-case design · Passive & active 3.5mm playback'
      ]
    },
    {
      brand: 'Sony',
      category: 'Headsets',
      model: 'WH-1000XM5',
      badge: 'Dual QN2 + V1 · 30mm Carbon',
      photo: 'assets/accessories/sony-wh-1000xm5.jpg',
      summary: 'Redesigned Sony flagship with dual QN2 + V1 processors, 30mm carbon fiber composite drivers and up to 40h battery.',
      specs: [
        'Processors: Integrated Processor V1 + HD Noise Canceling Processor QN2 · Weight ~250 g',
        'Driver unit: 30mm Carbon Fiber Composite Dome drivers',
        'Bluetooth & codecs: Bluetooth 5.2 / 5.3 · SBC, AAC, LDAC · Multipoint connection',
        'Design: Swivel-flat noiseless synthetic leather design with slim carrying case',
        'Battery life: Max 30 hours (ANC On) / max 40 hours (ANC Off)',
        'Charging: USB-C (~3.5 hours) · 3-min USB-PD quick charge = ~3 hours playback',
        'Wired operation: Passive and active 3.5mm playback'
      ]
    },
    {
      brand: 'Sony',
      category: 'Headsets',
      model: 'WH-1000XM6 (2025)',
      badge: 'QN3 Chip · LC3 · Foldable',
      photo: 'assets/accessories/sony-wh-1000xm6.webp',
      summary: 'Latest 2025 Sony flagship combining upgraded QN3 multi-mic ANC processing, Bluetooth 5.3 LC3 and a foldable hinge.',
      specs: [
        'Processor: QN3 Chip with advanced multi-mic noise processing · Weight ~254 g',
        'Driver unit: 30mm precision acoustic drivers',
        'Bluetooth & codecs: Bluetooth 5.3 · SBC, AAC, LDAC, LC3 (LE Audio ready) · Multipoint',
        'Design: Re-introduced compact foldable hinge structure',
        'Battery life: Max 30 hours (ANC On) / max 40 hours (ANC Off)',
        'Charging: USB-C (~3.5 hours full charge) with fast charging support',
        'Wired operation: Passive and active 3.5mm playback'
      ]
    },

    // =========================================================================
    // HEADSETS — ORAIMO
    // =========================================================================
    {
      brand: 'oraimo',
      category: 'Headsets',
      model: 'BoomPop Pro',
      badge: 'Hybrid ANC · Up to 82h',
      photo: 'assets/accessories/oraimo-boompop-pro.webp',
      summary: 'Flagship oraimo over-ear Hybrid ANC headphones with Bluetooth 5.4, Sound360 audio, swipe controls and 82h battery.',
      specs: [
        'Bluetooth: V5.4 (10m range) with Dual Device Connection',
        'Active Noise Cancellation: Advanced Hybrid ANC + HD Voice call mic',
        'Audio technology: oraimo Sound360 technology & Enhanced Bass Boost',
        'Battery life: Up to 82 hours (ANC Off) / up to 53 hours (ANC On)',
        'Charging: Approx. 2 hours via USB Type-C',
        'Controls & app: Intuitive swipe controls + oraimo Sound App EQ · Faux protein leather',
        'In the box: Headphones, 3.5mm AUX cable, Type-C charging cable'
      ]
    },
    {
      brand: 'oraimo',
      category: 'Headsets',
      model: 'BoomPop N (OHP-915N)',
      badge: 'Hybrid ANC · 40mm Drivers',
      photo: 'assets/accessories/oraimo-boompop-n.webp',
      summary: 'Over-ear Hybrid ANC headphones with Bluetooth 5.4, 40mm drivers, Game Mode and up to 65 hours playtime.',
      specs: [
        'Model code: OHP-915N · 40mm speaker drivers',
        'Active Noise Cancellation: Hybrid ANC',
        'Bluetooth: V5.4 (≥10m range) with Dual-Device Connection & low-latency Game Mode',
        'Battery life: Up to 65 hours (ANC Off) / up to 40 hours (ANC On)',
        'Connectivity & app: Type-C charging · 3.5mm AUX wired cable · oraimo Sound App'
      ]
    },
    {
      brand: 'oraimo',
      category: 'Headsets',
      model: 'BoomPop Lite (OHP-317)',
      badge: 'ENC Calls · 65h Playtime',
      photo: 'assets/accessories/oraimo-boompop-lite.webp',
      summary: 'Foldable over-ear wireless headphones with 40mm deep-bass drivers, call ENC, Bluetooth 5.3 and 65h playtime.',
      specs: [
        'Model code: OHP-317 · Foldable over-ear design with 40mm drivers',
        'Call clarity: ENC (Environmental Noise Cancellation) for calls + Deep Bass tuning',
        'Bluetooth: V5.3 (≥10m range) + 3.5mm AUX wired cable',
        'Battery life: Up to 65 hours · USB Type-C charging',
        'Companion app: oraimo Sound App EQ customization'
      ]
    },
    {
      brand: 'oraimo',
      category: 'Headsets',
      model: 'BoomPop 2 / 2S',
      badge: 'Game Mode · 60h Playtime',
      photo: 'assets/accessories/oraimo-boompop-2.webp',
      summary: 'Ergonomic over-ear headphones with 40mm dynamic drivers, metal headband, dual-device pairing and 60h battery.',
      specs: [
        'Drivers: 40mm dynamic drivers · Metal headband with soft PU earpads',
        'Connectivity: Bluetooth with Low Latency Game Mode + Dual-Device Connection + 3.5mm AUX',
        'Battery life: Up to 60 hours playback',
        'Design & controls: Foldable/rotatable earcups · Gesture controls & oraimo Sound App EQ'
      ]
    },

    // =========================================================================
    // APPLE HEADSETS
    // =========================================================================
    {
      brand: 'Apple',
      category: 'Headsets',
      model: 'AirPods Max 2 (USB-C)',
      badge: 'H2 · ANC · Lossless USB-C',
      photo: 'assets/accessories/apple-airpods-max-2-midnight.png',
      summary: 'Apple over-ear headphones with H2-powered noise cancellation, Adaptive Audio, Personalized Spatial Audio and lossless USB-C audio.',
      specs: [
        'Audio: Apple-designed dynamic driver · H2 chip · Adaptive EQ',
        'Listening modes: Active Noise Cancellation, Transparency and Adaptive Audio',
        'Spatial audio: Personalized Spatial Audio with dynamic head tracking',
        'Connectivity: Bluetooth wireless · USB-C wired lossless and low-latency audio',
        'Battery: Up to 20 hours of listening with Active Noise Cancellation enabled',
        'Controls: Digital Crown, listening-mode button, Voice Isolation and Siri features'
      ]
    },

    // =========================================================================
    // CHARGERS — ANKER (45W, 100W, 120W, 160W)
    // =========================================================================
    {
      brand: 'Anker',
      category: 'Chargers',
      model: '45W GaN Charger (Anker Nano 45W)',
      badge: '45W USB-C · PPS SFC 2.0',
      photo: 'assets/accessories/anker-nano-45w.webp',
      summary: 'Ultra-compact 45W GaN USB-C charger with PD, Samsung Super Fast Charging 2.0 (PPS) and ActiveShield monitoring.',
      specs: [
        'Total max output: 45W · 1 × USB-C port',
        'Input: 100–240V ~ 1.8A 50–60Hz',
        'USB-C output: 5V⎓3A (15W), 9V⎓3A (27W), 15V⎓3A (45W), 20V⎓2.25A (45W) + PPS',
        'Compatibility: Fast-charges iPhone, Samsung Galaxy (SFC 2.0), iPad and MacBook Air',
        'Safety & size: GaN compact build (~47% smaller) · ActiveShield temperature protection'
      ]
    },
    {
      brand: 'Anker',
      category: 'Chargers',
      model: 'Prime 100W GaN Charger (3-Port)',
      badge: '100W GaNPrime · 2×C + 1×A',
      photo: 'assets/accessories/anker-prime-100w.webp',
      summary: 'High-output 100W 3-port GaNPrime wall charger capable of fast-charging a MacBook Pro alongside phones and tablets.',
      specs: [
        'Total max output: 100W Max · 3 Ports (2 × USB-C, 1 × USB-A)',
        'Single USB-C max: Up to 100W (5V⎓3A, 9V⎓3A, 15V⎓3A, 20V⎓5A)',
        'Multi-port sharing: Intelligent PowerIQ dynamic distribution across laptops, tablets & phones',
        'Architecture & safety: GaNPrime technology with ActiveShield temperature tracking'
      ]
    },
    {
      brand: 'Anker',
      category: 'Chargers',
      model: '547 120W GaN Charger (4-Port USB-C)',
      badge: '120W Total · 4 × USB-C',
      photo: 'assets/accessories/anker-547-120w.jpg',
      summary: '120W 4-port USB-C PowerIQ 3.0 GaN workstation charger supporting up to 100W single-port or 60W + 60W dual-laptop output.',
      specs: [
        'Total max output: 120W Max · 4 × USB-C ports',
        'Single-port output: USB-C1 up to 100W · USB-C2 up to 60W · USB-C3/C4 up to 20W each',
        'Multi-port sharing: 60W + 60W (2 ports) or 60W + 30W + 20W (3 ports)',
        'Protocols: PowerIQ 3.0 / USB-C Power Delivery for MacBooks, Surface, iPads & phones'
      ]
    },
    {
      brand: 'Anker',
      category: 'Chargers',
      model: 'Prime 160W GaN Charger (3-Port Smart Display)',
      badge: '160W Max · Smart Display',
      photo: 'assets/accessories/anker-prime-160w.webp',
      summary: 'Flagship 160W 3-port GaNPrime charger with smart wattage display, ActiveShield 4.0 and up to 140W primary laptop output.',
      specs: [
        'Total max output: 160W Max · 3 Ports (2 × USB-C, 1 × USB-A)',
        'Primary output: Up to 100W–140W on main channel for MacBook Pro & high-power laptops',
        'Smart display: Real-time wattage screen, custom charging modes & app monitoring',
        'Safety: GaNPrime / ActiveShield 4.0 monitoring temperatures over 10 million times daily'
      ]
    },

    // =========================================================================
    // CHARGERS — IPHONE (APPLE) & SAMSUNG
    // =========================================================================
    {
      brand: 'Apple',
      category: 'Chargers',
      model: '20W USB-C Power Adapter (iPhone Fast Charger)',
      badge: 'Official Apple · 20W PD',
      photo: 'assets/accessories/apple-20w-usbc.jpg',
      summary: 'Compact Apple 20W USB-C wall adapter for fast-charging iPhone (50% in ~30 min), iPad and MagSafe Charger.',
      specs: [
        'Port: 1 × USB-C · Input: 100–240V / 0.5A (50–60Hz)',
        'Output: 5.0V⎓3.0A (15W) · 9.0V⎓2.22A (20W)',
        'Compatibility: Fast-charges iPhone 8 and newer, iPad, AirPods and 15W MagSafe Charger'
      ]
    },
    {
      brand: 'Apple',
      category: 'Chargers',
      model: '35W Dual USB-C Port Power Adapter',
      badge: 'Dual USB-C · 35W',
      photo: 'assets/accessories/apple-35w-dual.jpg',
      summary: 'Official Apple 35W dual USB-C charger to power two devices simultaneously such as iPhone + MacBook Air or iPad.',
      specs: [
        'Ports: 2 × USB-C · Input: 100–240V / 1.0A (50–60Hz)',
        'Single-port output: Up to 35W (9V⎓3A, 15V⎓2.33A, 20V⎓1.75A)',
        'Dual-port output: Dynamically splits power across two connected Apple devices (e.g. 17.5W + 17.5W)'
      ]
    },
    {
      brand: 'Apple',
      category: 'Chargers',
      model: 'MagSafe Charger (Magnetic Wireless)',
      badge: 'Up to 25W Wireless · Qi2',
      photo: 'assets/accessories/apple-magsafe.jpg',
      summary: 'Official magnetic wireless charging puck with integrated USB-C cable delivering up to 25W or 15W fast wireless charging.',
      specs: [
        'Type: Magnetic wireless charging puck with integrated USB-C cable (1m or 2m)',
        'Fast wireless output: Up to 25W on latest compatible iPhones (with 30W+ adapter) / 15W on iPhone 12–15',
        'Qi compatibility: Standard Qi wireless charging up to 7.5W for AirPods and older iPhones'
      ]
    },
    {
      brand: 'Samsung',
      category: 'Chargers',
      model: '25W Super Fast Charger (EP-T2510)',
      badge: '25W PD 3.0 · PPS SFC',
      photo: 'assets/accessories/samsung-25w-t2510.jpg',
      summary: 'Official Samsung 25W USB-C Super Fast Charging wall adapter with PD 3.0 and PPS for Galaxy S and A series.',
      specs: [
        'Model code: EP-T2510 · 1 × USB-C port',
        'Protocols: USB Power Delivery (PD) 3.0, PPS, Samsung Super Fast Charging (SFC)',
        'PDO output: 5.0V⎓3.0A (15W) · 9.0V⎓2.77A (25W)',
        'PPS output: 3.3–5.9V⎓3.0A or 3.3–11.0V⎓2.25A'
      ]
    },
    {
      brand: 'Samsung',
      category: 'Chargers',
      model: '45W Super Fast Charging 2.0 Adapter (EP-T4511)',
      badge: '45W SFC 2.0 · 5A Cable',
      photo: 'assets/accessories/samsung-45w-t4511.webp',
      summary: 'Official Samsung 45W USB-C adapter supporting Super Fast Charging 2.0 for Galaxy S Ultra models, Galaxy Tabs and laptops.',
      specs: [
        'Model code: EP-T4511 / EP-T4510 · 1 × USB-C port',
        'Protocols: USB PD 3.0, PPS, Super Fast Charging 2.0 (SFC 2.0)',
        'PDO output: 5V⎓3A (15W), 9V⎓3A (27W), 15V⎓3A (45W), 20V⎓2.25A (45W)',
        'PPS output: 3.3–11.0V⎓4.05A or 3.3–20.0V⎓2.25A (requires 5A USB-C cable for full 45W)'
      ]
    },
    {
      brand: 'Samsung',
      category: 'Chargers',
      model: '65W Power Adapter Trio (EP-T6530)',
      badge: '65W Max · 2×C + 1×A',
      photo: 'assets/accessories/samsung-65w-trio.webp',
      summary: '3-port Samsung wall charger delivering up to 65W total across two USB-C ports and one USB-A port.',
      specs: [
        'Model code: EP-T6530 · 3 Ports (2 × USB-C + 1 × USB-A)',
        'Single-port max: USB-C1 up to 65W (45W SFC 2.0 for Galaxy) · USB-C2 up to 25W · USB-A up to 15W AFC',
        'Multi-device 3-port split: Up to 35W (USB-C1) + 25W (USB-C2) + 5W (USB-A) · 65W max total'
      ]
    },

    // =========================================================================
    // POWER BANKS — ANKER & ORAIMO POWERJET
    // =========================================================================
    {
      brand: 'Anker',
      category: 'Power Banks',
      model: '737 Power Bank (PowerCore 24K · 140W)',
      badge: '24,000mAh · 140W PD 3.1',
      photo: 'assets/accessories/anker-737-powerbank.webp',
      summary: '24,000mAh bi-directional 140W PD 3.1 power bank with smart TFT wattage screen, 2 USB-C ports and 1 USB-A port.',
      specs: [
        'Capacity: 24,000mAh (86.4Wh — airline cabin friendly)',
        'Max output & input: 140W Max USB-C PD 3.1 bi-directional (recharges in ~1 hour with 140W charger)',
        'Ports: 2 × USB-C + 1 × USB-A',
        'Display: Smart digital TFT screen showing real-time wattage, percentage & battery health',
        'Size & weight: 155.8 × 54.5 × 48.8mm · 630 g'
      ]
    },
    {
      brand: 'Anker',
      category: 'Power Banks',
      model: 'Prime Power Bank (27,650mAh · 250W)',
      badge: '27,650mAh · 250W App',
      photo: 'assets/accessories/anker-prime-250w-powerbank.webp',
      summary: 'Flagship 27,650mAh 250W 3-port power bank with 170W dual-input ultra-fast recharge, smart display and Anker App link.',
      specs: [
        'Capacity: 27,650mAh (99.54Wh — airline cabin friendly)',
        'Max total output: 250W Max across 2 × USB-C + 1 × USB-A ports',
        'Self-recharge: Up to 170W dual USB-C input (full recharge in ~37 minutes)',
        'Smart features: Digital wattage display + Bluetooth Anker App tracking & sound locator'
      ]
    },
    {
      brand: 'Anker',
      category: 'Power Banks',
      model: 'Zolo Power Bank (20,000mAh · 30W)',
      badge: '20,000mAh · Built-in Cable',
      photo: 'assets/accessories/anker-zolo-20k-powerbank.webp',
      summary: 'Practical 20,000mAh portable power bank with durable built-in USB-C cable and 30W–45W PD/PPS fast charging.',
      specs: [
        'Capacity: 20,000mAh high-density battery',
        'Output: 30W Max bi-directional PD / PPS fast charging (up to 45W on select editions)',
        'Design: Integrated durable built-in USB-C cable plus additional USB-C / USB-A ports'
      ]
    },
    {
      brand: 'Anker',
      category: 'Power Banks',
      model: 'MagGo Power Bank (10,000mAh · Qi2 15W)',
      badge: '10,000mAh · Qi2 MagSafe',
      photo: 'assets/accessories/anker-maggo-10k-powerbank.webp',
      summary: 'Magnetic Qi2 15W wireless power bank (10,000mAh) with 27W USB-C wired fast charging and foldable kickstand.',
      specs: [
        'Capacity: 10,000mAh',
        'Wireless output: Qi2 / MagSafe-compatible fast wireless charging up to 15W',
        'Wired output: USB-C port up to 27W PD input/output',
        'Design: Magnetic snap-on alignment with built-in foldable kickstand & battery screen'
      ]
    },
    {
      brand: 'oraimo',
      category: 'Power Banks',
      model: 'PowerJet 130 (27,600mAh · 130W)',
      badge: '27,600mAh · 130W Laptop',
      photo: 'assets/accessories/oraimo-powerjet-130.webp',
      summary: 'High-capacity 27,600mAh (99.3Wh) 130W laptop power bank with 100W USB-C1 output, LED display and 1.5h fast recharge.',
      specs: [
        'Model code: OPB-727SQ · Capacity: 27,600mAh (99.3Wh — flight approved)',
        'Max total output: 130W Max · 2 × USB-C + 1 × USB-A',
        'Port outputs: Type-C1 up to 100W PD (laptops) · Type-C2 up to 30W · USB-A up to 22.5W (QC 3.0 / VOOC / SCP)',
        'Self-recharge: Type-C1 100W Max input — full recharge in ~1.5 hours with 100W adapter',
        'Display & safety: Smart LED digital wattage screen + multi-layer automotive-grade cell protection'
      ]
    },

    // =========================================================================
    // POWER STATIONS — HITHIUM, COLASOLAR, ECOFLOW, ANKER SOLIX & ITEL
    // =========================================================================
    {
      brand: 'HiTHIUM',
      category: 'Power Stations',
      model: 'HeroEE 1 (1,004.8Wh · 200W)',
      badge: '1kWh LiFePO4 · 20ms UPS',
      photo: 'assets/accessories/hithium-heroee-official.webp',
      summary: 'Compact 1,004.8Wh Grade-A LiFePO4 3-in-1 portable power station with 200W pure sine-wave AC output and 20ms EPS/UPS.',
      specs: [
        'Battery capacity: 1,004.8Wh (3.2V / 314Ah Grade-A LiFePO4 cell architecture)',
        'Battery cycle life: Up to 11,000 cycles (approx. 6,000 cycles @ 80% SOH)',
        'AC output: 200W continuous Pure Sine Wave · 230V AC (Inverter) / 200–240V AC (Bypass), 50Hz',
        'AC & solar input: 200W AC input (200–240V) · 200W max Solar PV input (12–36V DC, 11A max)',
        'EPS / UPS switchover: Automatic 20ms switchover · 3-in-1 inverter, MPPT controller & battery',
        'Protection & build: IP20 · Multi-layer BMS protections · 210 × 130 × 285mm · approx. 8.26–8.5 kg'
      ]
    },
    {
      brand: 'HiTHIUM',
      category: 'Power Stations',
      model: 'HeroEE 2 (2,009.6Wh · 1,000W)',
      badge: '2kWh LiFePO₄ · 1,000W Pure Sine Wave',
      photo: 'assets/accessories/hithium-heroee-2-official.png',
      gallery: [
        { src: 'assets/accessories/hithium-heroee-2-official.png', label: 'Official product view' },
        { src: 'assets/accessories/hithium-heroee-2-angle-2.png', label: 'Rear panel and ventilation' },
        { src: 'assets/accessories/hithium-heroee-2-display.png', label: 'Top panel, display and outlets' }
      ],
      summary: '2,009.6Wh LiFePO₄ power station with 1,000W pure sine-wave output and an integrated solar controller.',
      specs: [
        'Battery energy: 2,009.6Wh · 6.4V / 314Ah Grade-A LiFePO₄',
        'Rated AC output: 1,000W pure sine wave',
        'AC input: Up to 1,000W',
        'Solar PV input: Up to 450W · 12–50V DC · 20A maximum',
        'Cell cycle life: 6,000 cycles to 80% state of health',
        'Integrated inverter, solar controller and lithium battery · approx. 18.3kg'
      ]
    },
    {
      brand: 'ColaSolar',
      category: 'Power Stations',
      model: 'Cola 1000 (1,004.8Wh · 200W–250W)',
      badge: '1kWh LiFePO4 · Compact',
      photo: 'assets/accessories/colasolar-1000.jpg',
      summary: 'Compact 1kWh LiFePO4 solar backup power station delivering 200W–250W pure sine-wave AC output for routers, TVs and laptops.',
      specs: [
        'Battery capacity: ~1,000Wh – 1,004.8Wh (1kWh / ~314Ah LiFePO4)',
        'Battery cycle life: Up to 8,000 – 10,000 cycles',
        'AC output: 200W – 250W continuous Pure Sine Wave · 220V AC universal outlet',
        'AC & solar input: 220V AC (45–55Hz) · 12V–36V DC Solar PV input (200W–250W max)',
        'Dimensions & weight: Approx. 210 × 130 × 285mm · approx. 8.26 kg',
        'Safety: BMS overcharge, over-discharge, overcurrent, overload & short-circuit protection'
      ]
    },
    {
      brand: 'ColaSolar',
      category: 'Power Stations',
      model: 'Cola 1000 Pro (1,002Wh · 300W / 1,000W Peak)',
      badge: '1kWh LiFePO4 · 300W Pro',
      photo: 'assets/accessories/colasolar-1000-pro.jpg',
      summary: 'Upgraded 1kWh LiFePO4 portable solar generator with 300W continuous (up to 1,000W peak) pure sine-wave output and 350W AC input.',
      specs: [
        'Battery capacity: ~1,000Wh – 1,002Wh (1kWh / ~314Ah LiFePO4)',
        'Battery cycle life: Up to 8,000 – 10,000 cycles',
        'AC output: 300W continuous Pure Sine Wave (up to 1,000W surge peak) · 220–240V AC universal outlet',
        'AC & solar input: 220V AC grid input (up to 350W max) · 12V–60V DC Solar PV (200W–250W max)',
        'Outputs & build: Universal AC outlet, USB-A, USB-C & DC outputs · approx. 8.26–8.7 kg',
        'Operation: Silent zero-emission backup with intelligent BMS thermal & overload protections'
      ]
    },
    {
      brand: 'ColaSolar',
      category: 'Power Stations',
      model: 'Cola 2000 (2,009.6Wh · 1,000W)',
      badge: '2kWh LiFePO₄ · 1,000W Pure Sine Wave',
      photo: 'assets/accessories/colasolar-cola-2000.webp',
      gallery: [
        { src: 'assets/accessories/colasolar-cola-2000.webp', label: 'Front view' },
        { src: 'assets/accessories/colasolar-cola-2000-angle-2.webp', label: 'Alternate product view' }
      ],
      summary: 'ColaSolar 2kWh all-in-one portable energy storage system with 1,000W pure sine-wave AC output and solar charging.',
      specs: [
        'Battery: 2kWh-class LiFePO₄ storage system',
        'AC output: 1,000W pure sine wave at 220V',
        'Charging: 800W AC input · 450W DC input (manufacturer-listed)',
        'Dimensions & weight: 280 × 213 × 291mm · approx. 18.5kg'
      ]
    },
    {
      brand: 'EcoFlow',
      category: 'Power Stations',
      model: 'RIVER 2 (256Wh · 300W)',
      badge: '256Wh LFP · 60-Min Charge',
      photo: 'assets/accessories/ecoflow-river-2.jpg',
      summary: 'Ultra-portable 256Wh LiFePO4 power station with 300W AC output (X-Boost 600W) and 60-minute X-Stream recharge.',
      specs: [
        'Capacity: 256Wh · LiFePO4 (LFP) chemistry rated for 3,000+ cycles to 80%+',
        'AC output: 300W continuous (600W surge, X-Boost up to 600W)',
        'Charging: X-Stream AC fast charge 0–100% in ~60 minutes',
        'Portability: Lightweight ~3.5 kg (7.7 lbs) grab-and-go build'
      ]
    },
    {
      brand: 'EcoFlow',
      category: 'Power Stations',
      model: 'RIVER 2 Max (512Wh · 500W)',
      badge: '512Wh LFP · X-Boost 1,000W',
      photo: 'assets/accessories/ecoflow-river-2-max.jpg',
      summary: '512Wh LiFePO4 portable power station with 500W AC output (X-Boost 1,000W), 220W solar input and 60-minute fast charge.',
      specs: [
        'Capacity: 512Wh · LiFePO4 (LFP) chemistry · 3,000+ cycles to 80%+',
        'AC output: 500W Pure Sine Wave (1,000W surge, X-Boost up to 1,000W)',
        'Charging inputs: 660W Max AC X-Stream (0–100% in ~60 min) · 220W Max solar (11–50V, 13A) · 100W car input',
        'DC & USB ports: 100W Max USB-C input/output · 2 × USB-A (12W) · 12.6V/10A DC (126W max)',
        'App & build: Wi-Fi & Bluetooth EcoFlow App · 270 × 260 × 196mm · ~6.1 kg'
      ]
    },
    {
      brand: 'EcoFlow',
      category: 'Power Stations',
      model: 'RIVER 2 Pro (768Wh · 800W)',
      badge: '768Wh LFP · X-Boost 1,600W',
      photo: 'assets/accessories/ecoflow-river-2-pro.jpg',
      summary: '768Wh LiFePO4 power station delivering 800W AC output (X-Boost 1,600W), 940W X-Stream charging and 100W USB-C.',
      specs: [
        'Capacity: 768Wh · LiFePO4 (LFP) chemistry · 3,000+ cycles to 80%+',
        'AC output: 800W Pure Sine Wave (1,600W surge, X-Boost up to 1,600W)',
        'Charging inputs: 940W Max AC X-Stream (0–100% in ~70 min) · 220W Max solar (11–50V, 13A) · 100W car',
        'DC & USB ports: 100W Max USB-C · 3 × USB-A · 12.6V/10A DC5521 / car output',
        'App & build: Wi-Fi & Bluetooth EcoFlow App · 270 × 260 × 226mm · ~7.8 kg'
      ]
    },
    {
      brand: 'EcoFlow',
      category: 'Power Stations',
      model: 'RIVER 3 (245Wh · 300W)',
      badge: '245Wh LFP · IP54 · <30dB',
      photo: 'assets/accessories/ecoflow-river-3.jpg',
      summary: 'Next-gen 245Wh IP54 weather-resistant LiFePO4 power station with <30dB whisper-quiet cooling and <20ms UPS.',
      specs: [
        'Capacity: 245Wh · LiFePO4 chemistry · 3,000 cycles',
        'AC output: 300W continuous (X-Boost up to 600W)',
        'UPS & noise: <20ms UPS switchover · Whisper-quiet operation under 30dB',
        'Build: IP54 water-resistant compact chassis · ~3.55 kg'
      ]
    },
    {
      brand: 'EcoFlow',
      category: 'Power Stations',
      model: 'RIVER 3 Plus (286Wh · 600W)',
      badge: '286–858Wh · <10ms UPS',
      photo: 'assets/accessories/ecoflow-river-3-plus.jpg',
      summary: 'Expandable 286Wh (up to 858Wh) compact power station with 600W AC output (X-Boost 1,200W) and pro-grade <10ms UPS.',
      specs: [
        'Capacity: 286Wh (wirelessly expandable up to 858Wh with EcoFlow Extra Batteries)',
        'AC output: 600W continuous (X-Boost up to 1,200W)',
        'UPS switchover: Pro-grade <10ms automatic switchover',
        'Weight: ~4.7 kg compact portable design'
      ]
    },
    {
      brand: 'EcoFlow',
      category: 'Power Stations',
      model: 'DELTA 2 (1,024Wh · 1,800W)',
      badge: '1kWh–3kWh · 1,800W AC',
      photo: 'assets/accessories/ecoflow-delta-2.jpg',
      summary: 'Expandable 1,024Wh (up to 3,040Wh) LiFePO4 power station with 1,800W continuous AC output (2,700W surge) and 80-min charge.',
      specs: [
        'Capacity: 1,024Wh (expandable up to 3,040Wh with Smart Extra Batteries)',
        'Battery chemistry: LiFePO4 · 3,000+ cycles to 80% capacity',
        'AC output: 1,800W continuous (2,700W surge, X-Boost up to 2,400W)',
        'Charging: 1,200W Max AC input (0–80% in ~50 min, 0–100% in 80 min) · 500W Max MPPT solar',
        'Weight: ~12 kg (27 lbs) · Wi-Fi & Bluetooth EcoFlow App control'
      ]
    },
    {
      brand: 'EcoFlow',
      category: 'Power Stations',
      model: 'DELTA 2 Max (2,048Wh · 2,400W)',
      badge: '2kWh–6kWh · 2,400W AC',
      photo: 'assets/accessories/ecoflow-delta-2-max.webp',
      summary: '2,048Wh (expandable to 6,144Wh) LiFePO4 power station with 2,400W continuous AC output and 1,000W dual solar input.',
      specs: [
        'Capacity: 2,048Wh (expandable up to 6,144Wh with two DELTA 2 Max Extra Batteries)',
        'Battery chemistry: LFP (LiFePO4) · 3,000 cycles to 80%+ capacity',
        'AC output: 2,400W continuous (4,800W surge, X-Boost up to 3,100W–3,400W)',
        'Charging: Up to 2,300W X-Stream AC (220–240V) · 1,000W Max dual-port MPPT solar (11–60V, 15A)',
        'USB & DC ports: 2 × 100W USB-C, 2 × 18W USB-A Fast, 2 × 12W USB-A, 126W car + 2 × DC5521',
        'Dimensions & weight: 497 × 242 × 305mm · ~23 kg'
      ]
    },
    {
      brand: 'EcoFlow',
      category: 'Power Stations',
      model: 'DELTA 3 / DELTA 3 Plus (1,024Wh · 1,800W)',
      badge: '4,000 Cycles · 56-Min Charge',
      photo: 'assets/accessories/ecoflow-delta-3.webp',
      summary: 'Next-gen 1,024Wh (up to 5kWh) LFP power station with 1,800W AC, 56-min 1,500W fast charging and <10ms NAS UPS.',
      specs: [
        'Capacity: 1,024Wh (expandable up to 5kWh with Extra Batteries)',
        'Battery chemistry: LiFePO4 rated for 4,000 cycles to 80% capacity',
        'AC output: 1,800W continuous (3,600W surge, X-Boost up to 2,400W)',
        'Charging: 1,500W AC input (0–100% in ~56 minutes) · 500W (DELTA 3) / 1,000W (Plus) MPPT solar',
        'UPS & weight: <10ms UPS switchover (NAS supported) · ≤12.5 kg'
      ]
    },
    {
      brand: 'EcoFlow',
      category: 'Power Stations',
      model: 'DELTA 3 Max Plus / Ultra Plus (2,048Wh–3,072Wh)',
      badge: 'Up to 3,600W · 10–11kWh',
      photo: 'assets/accessories/ecoflow-delta-3-max-plus.jpg',
      summary: 'High-output DELTA 3 tiers offering 2,048Wh to 3,072Wh base capacity (expandable to 10–11kWh) and 3,000W–3,600W continuous AC.',
      specs: [
        'Capacity: 2,048Wh (DELTA 3 Max Plus) to 3,072Wh (DELTA 3 Ultra Plus) · Expandable up to 10–11kWh',
        'AC output: 3,000W to 3,600W continuous output (X-Boost up to 4,700W)',
        'Battery & UPS: Long-life LiFePO4 chemistry · <10ms UPS switchover'
      ]
    },
    {
      brand: 'EcoFlow',
      category: 'Power Stations',
      model: 'DELTA Pro (3,600Wh · 3,600W)',
      badge: '3.6kWh–25kWh · Home Backup',
      photo: 'assets/accessories/ecoflow-delta.jpg',
      summary: 'Whole-home 3,600Wh portable battery (expandable up to 25kWh) with 3,600W continuous AC (7,200W surge) and 6,500W MultiCharge.',
      specs: [
        'Capacity: 3,600Wh (expandable up to 25kWh with Smart Extra Batteries & Smart Home Panel)',
        'Battery chemistry: LFP (LiFePO4) · 3,500 cycles to 80% / 6,500 cycles to 50%',
        'AC output: 3,600W continuous (7,200W surge, X-Boost up to 4,500W)',
        'Charging: Up to 6,500W MultiCharge combining AC, solar & EV station charging (<2 hours full)',
        'Weight: ~45 kg (99 lbs) with rolling wheels and telescoping handle'
      ]
    },
    {
      brand: 'EcoFlow',
      category: 'Power Stations',
      model: 'DELTA Pro 3 (4,096Wh · 4,000W)',
      badge: '4kWh LFP · 4,000W Dual-Volt',
      photo: 'assets/accessories/ecoflow-delta-pro-3.webp',
      summary: 'Flagship 4,096Wh EcoFlow whole-home backup station with 4,000W continuous dual-voltage AC output and <10ms UPS.',
      specs: [
        'Capacity: 4,096Wh (expandable via EcoFlow ecosystem Smart Extra Batteries)',
        'AC output: 4,000W continuous (supports native 120V/240V dual-voltage output)',
        'UPS & weight: <10ms UPS switchover · ~51.5 kg heavy-duty wheeled chassis'
      ]
    },
    {
      brand: 'Anker',
      category: 'Power Stations',
      model: 'SOLIX C1000 (Gen 1 · 1,056Wh · 1,800W)',
      badge: '1,056Wh LFP · 58-Min Charge',
      photo: 'assets/accessories/anker-solix-c1000.png',
      gallery: [
        { src: 'assets/accessories/anker-solix-c1000.png', label: 'Front three-quarter view' },
        { src: 'assets/accessories/anker-solix-c1000-angle-2.png', label: 'Side view' },
        { src: 'assets/accessories/anker-solix-c1000-angle-3.png', label: 'Rear view' },
        { src: 'assets/accessories/anker-solix-c1000-angle-4.png', label: 'Ports and display' }
      ],
      summary: '1,056Wh LiFePO4 power station with 1,800W continuous AC (SurgePad 2,400W), 58-minute HyperFlash recharge and 600W solar.',
      specs: [
        'Model code: A1761 · Capacity: 1,056Wh (330,000mAh) · LiFePO4 (3,000+ cycles to 80%)',
        'AC output: 1,800W continuous Pure Sine Wave · SurgePad up to 2,400W',
        'AC & solar charging: HyperFlash 1,000W–1,300W AC (0–100% in 58 min) · 600W max solar (11–60V XT60)',
        'UPS & app: <20ms UPS switchover · Built-in Wi-Fi & Bluetooth Anker App · InfiniPower unibody',
        'Dimensions & weight: ~376 × 205 × 267mm · ~12.9 kg (28.6 lbs)'
      ]
    },
    {
      brand: 'Anker',
      category: 'Power Stations',
      model: 'SOLIX C1000 Gen 2 (1,024Wh · 2,000W)',
      badge: '2,000W AC · 49-Min Charge',
      photo: 'assets/accessories/anker-solix-c1000-gen2.png',
      gallery: [
        { src: 'assets/accessories/anker-solix-c1000-gen2.png', label: 'Front three-quarter view' },
        { src: 'assets/accessories/anker-solix-c1000-gen2-angle-2.png', label: 'Side view' },
        { src: 'assets/accessories/anker-solix-c1000-gen2-angle-3.png', label: 'Rear view' },
        { src: 'assets/accessories/anker-solix-c1000-gen2-angle-4.png', label: 'Ports and display' }
      ],
      summary: 'Upgraded 1,024Wh LiFePO4 SOLIX C1000 Gen 2 delivering 2,000W continuous AC (3,000W surge), 49-min UltraFast recharge and <10ms UPS.',
      specs: [
        'Model code: A1763 · Capacity: 1,024Wh · LiFePO4 (4,000 cycles to 80%+)',
        'AC output: 2,000W continuous Pure Sine Wave · 3,000W AC surge peak',
        'AC & solar charging: 1,200W standard / 1,600W UltraFast AC (0–100% in ~49 min) · 600W max solar (1.8h full)',
        'UPS & ports: <10ms UPS switchover · AC outlets, high-wattage USB-C (up to 140W), USB-A & 12V car socket',
        'Dimensions & weight: ~384 × 208 × 244mm · ~11.3 kg (24.9 lbs) · Wi-Fi & Bluetooth Anker App'
      ]
    },
    {
      brand: 'itel',
      category: 'Power Stations',
      model: 'Power Tank 500 (500W · 1,000Wh · IESS-05K10N)',
      badge: '500W / 1kWh · LiFePO4',
      photo: 'assets/accessories/itel-power-tank-500.jpg',
      summary: 'Compact 3-in-1 itel Energy backup system with 500W pure sine-wave inverter, 1,000Wh LiFePO4 battery and 400W MPPT solar.',
      specs: [
        'Model code: IESS-05K10N · 3-in-1 Inverter + MPPT Solar Controller + Battery',
        'AC output: 500W continuous Pure Sine Wave (220–230V AC)',
        'Battery: 1,000Wh (1kWh) Class-A LiFePO4 chemistry',
        'Solar charging: Integrated 400W MPPT solar controller · Plug-and-play home & office backup'
      ]
    },
    {
      brand: 'itel',
      category: 'Power Stations',
      model: 'Power Tank 1000 (1,000W · 2,000Wh · IESS-1K20N)',
      badge: '1,000W / 2kWh · 1,200W PV',
      photo: 'assets/accessories/itel-powertank-official.jpg',
      summary: 'All-in-one itel Power Tank combining a 1,000W pure sine-wave inverter, 2,000Wh (2kWh) LiFePO4 battery, 1,200W MPPT solar and <20ms UPS.',
      specs: [
        'Model code: IESS-1K20N · 3-in-1 Energy Storage System (Inverter + Battery + MPPT)',
        'AC output: 1,000W continuous (1,200VA max) Pure Sine Wave · 230V AC (50Hz / 60Hz)',
        'Battery: 2,000Wh (2kWh) Class-A LiFePO4 · 6,000+ to 8,000+ deep cycles',
        'Solar & grid input: Up to 1,200W Solar PV (11V–60V DC) · Wide 90V–280V AC grid/generator window',
        'Charging & UPS: ~2 hours dual-charging (Grid + Solar) · <20ms UPS automatic switchover',
        'Ports & noise: AC sockets, USB-C, USB-A & 12V DC · Quiet operation (<45dB) · approx. 19 kg'
      ]
    },
    // Monitors
    {
      brand: 'Samsung', category: 'Monitors', model: '32-inch CR50 Curved Monitor (LC32R500)',
      badge: 'FHD · 75Hz · 1800R Curved', photo: 'assets/accessories/monitor-samsung-cr50-32.jpg',
      summary: '32-inch curved Full HD VA monitor with AMD FreeSync.',
      specs: ['Screen: 32-inch VA, 1800R curve', 'Resolution: 1920 × 1080 (Full HD)', 'Refresh rate: Up to 75Hz · AMD FreeSync']
    },
    {
      brand: 'MSI', category: 'Monitors', model: '32-inch MAG 321CUP',
      badge: '4K UHD · 160Hz · 1500R Curved', photo: 'assets/accessories/monitor-msi-mag-321cup.png',
      summary: '31.5-inch curved 4K UHD gaming monitor with a 160Hz refresh rate.',
      specs: ['Panel: 31.5-inch VA, 1500R curve', 'Resolution: 3840 × 2160 (4K UHD)', 'Refresh rate: 160Hz · 1ms MPRT · Adaptive-Sync']
    },
    {
      brand: 'Dell', category: 'Monitors', model: '34-inch S3422DWG Curved Gaming Monitor',
      badge: 'WQHD · 144Hz · FreeSync Premium Pro', photo: 'assets/accessories/monitor-dell-s3422dwg.png',
      summary: '34-inch curved ultrawide gaming monitor for immersive play and productivity.',
      specs: ['Panel: 34-inch VA, 1800R curve, 21:9 aspect ratio', 'Resolution: 3440 × 1440 (WQHD)', 'Refresh rate: Up to 144Hz · DisplayHDR 400 · AMD FreeSync Premium Pro']
    },
    {
      brand: 'Samsung', category: 'Monitors', model: '49-inch Odyssey G9 G95C (LS49CG954)',
      badge: 'DQHD · 240Hz · DisplayHDR 1000', photo: 'assets/accessories/monitor-samsung-odyssey-g9-49.jpg',
      summary: '49-inch 32:9 curved gaming monitor with Dual QHD resolution and a 240Hz refresh rate.',
      specs: ['Panel: 49-inch 1000R curved VA', 'Resolution: 5120 × 1440 (Dual QHD)', 'Refresh rate: 240Hz · 1ms GtG · DisplayHDR 1000']
    },
    {
      brand: 'Samsung', category: 'Monitors', model: '55-inch Odyssey Ark (LS55CG970)',
      badge: '4K UHD · 165Hz · 1000R Curved', photo: 'assets/accessories/monitor-samsung-odyssey-ark-55.jpg',
      summary: '55-inch curved 4K gaming display with cockpit mode, Multi View and an included Ark Dial.',
      specs: ['Panel: 55-inch 1000R curved VA with Quantum Mini LED', 'Resolution: 3840 × 2160 (4K UHD)', 'Refresh rate: 165Hz · 1ms response time · FreeSync Premium Pro']
    },
    {
      brand: 'Generic', category: 'Monitors', model: '49-inch No-name Curved Monitor (advertised 4K / 165Hz)',
      badge: '49-inch · 165Hz · Seller-advertised 4K', photo: 'assets/accessories/monitor-generic-ultrawide.jpg',
      summary: 'Unbranded 49-inch ultrawide monitor listed with 165Hz refresh and 4K resolution; confirm the panel label and native resolution before purchase.',
      specs: ['Screen size: 49-inch ultrawide', 'Seller-advertised resolution: 4K · advertised refresh rate: 165Hz', 'Generic model with no confirmed model code; verify native resolution, ports and warranty with the seller']
    },
    {
      brand: 'Dell', category: 'Monitors', model: '32-inch G3223Q 4K Gaming Monitor',
      badge: '4K UHD · 144Hz · HDMI 2.1', photo: 'assets/accessories/monitor-dell-g3223q.png',
      summary: '32-inch Fast IPS gaming monitor with 4K resolution, HDMI 2.1 and adaptive sync.',
      specs: ['Panel: 32-inch Fast IPS', 'Resolution: 3840 × 2160 (4K UHD)', 'Refresh rate: Up to 144Hz · 1ms GtG · HDMI 2.1 · FreeSync Premium Pro']
    },
    {
      brand: 'Dell', category: 'Monitors', model: '32-inch S3222HG Curved Gaming Monitor',
      badge: 'FHD · 165Hz · 1800R Curved', photo: 'assets/accessories/monitor-dell-s3222hg.jpg',
      summary: '32-inch curved Full HD gaming monitor with a 165Hz refresh rate.',
      specs: ['Panel: 31.5-inch VA, 1800R curve', 'Resolution: 1920 × 1080 (Full HD)', 'Refresh rate: 165Hz · AMD FreeSync Premium']
    },
    {
      brand: 'LG', category: 'Monitors', model: '49-inch UltraGear 49GR85DC-B',
      badge: 'DQHD · 240Hz · DisplayHDR 1000', photo: 'assets/accessories/monitor-lg-ultragear-49.jpg',
      summary: '49-inch 32:9 curved UltraGear gaming monitor with Dual QHD resolution and a 240Hz refresh rate.',
      specs: ['Panel: 49-inch 1000R curved VA', 'Resolution: 5120 × 1440 (Dual QHD)', 'Refresh rate: 240Hz · 1ms GtG · DisplayHDR 1000 · FreeSync Premium Pro']
    }
  ];

  window.GMAX_PRODUCT_DATA = window.GMAX_PRODUCT_DATA || {};
  window.GMAX_PRODUCT_DATA.accessories = { products: accessories };

  const gridEl = document.getElementById('accessories-grid');
  const searchInput = document.getElementById('accessories-search');
  const categoryFiltersEl = document.getElementById('accessories-category-filters');
  const brandFiltersEl = document.getElementById('accessories-brand-filters');
  const countEl = document.getElementById('accessories-count');

  if (!gridEl || !categoryFiltersEl || !brandFiltersEl) return;

  const safe = value => String(value || '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));

  const categories = ['All accessories', 'Headsets', 'Chargers', 'Power Banks', 'Power Stations', 'Monitors'];
  const brands = ['All brands', 'Soundcore', 'Sony', 'oraimo', 'Anker', 'Apple', 'Samsung', 'HiTHIUM', 'ColaSolar', 'EcoFlow', 'itel', 'MSI', 'Dell', 'Generic', 'LG'];

  let selectedCategory = 'All accessories';
  let selectedBrand = 'All brands';

  const urlParams = typeof URLSearchParams === 'function' && typeof location !== 'undefined'
    ? new URLSearchParams(location.search)
    : null;
  const initialQuery = urlParams ? (urlParams.get('q') || '').trim() : '';
  const initialCategory = urlParams ? (urlParams.get('category') || '').trim() : '';
  const initialBrand = urlParams ? (urlParams.get('brand') || '').trim() : '';

  if (initialQuery && searchInput) searchInput.value = initialQuery;
  if (initialCategory) {
    const matchedCat = categories.find(c => c.toLowerCase() === initialCategory.toLowerCase());
    if (matchedCat) selectedCategory = matchedCat;
  }
  if (initialBrand) {
    const matchedBrand = brands.find(b => b.toLowerCase() === initialBrand.toLowerCase());
    if (matchedBrand) selectedBrand = matchedBrand;
  }

  function renderFilterGroup(container, items, attr, current) {
    container.innerHTML = items.map(item => {
      const active = item.toLowerCase() === current.toLowerCase();
      return `<button type="button" class="appliance-filter${active ? ' active' : ''}" data-${attr}="${safe(item)}" aria-pressed="${active}">${safe(item)}</button>`;
    }).join('');
  }

  function render() {
    const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
    const visible = accessories.filter(item => {
      const matchCat = selectedCategory === 'All accessories' || item.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchBrand = selectedBrand === 'All brands' || item.brand.toLowerCase() === selectedBrand.toLowerCase();
      const hay = `${item.brand} ${item.category} ${item.model} ${item.badge || ''} ${item.summary} ${item.specs.join(' ')}`.toLowerCase();
      return matchCat && matchBrand && (!q || hay.includes(q));
    });

    if (countEl) {
      countEl.textContent = `Showing ${visible.length} of ${accessories.length} accessories`;
    }

    gridEl.innerHTML = visible.map(item => {
      const idx = accessories.indexOf(item);
      const detailUrl = `product-specifications.html?kind=accessories&id=${idx}`;
      return `
      <article class="appliance-card product-card">
        <figure class="appliance-photo">
          <a class="product-photo-link" href="${detailUrl}" target="_blank" rel="noopener" aria-label="Open full specifications for ${safe(item.brand + ' ' + item.model)}">
            <div class="appliance-image">
              <img src="${safe(item.photo)}" alt="${safe(item.brand + ' ' + item.model)}" loading="lazy" onerror="this.remove()">
            </div>
          </a>
        </figure>
        <div class="appliance-card-content">
          <h3>${safe(item.brand + ' ' + item.model)}</h3>
          <p class="appliance-summary">${safe(item.summary)}</p>
          <a class="appliance-order-button product-spec-button" href="${detailUrl}" target="_blank" rel="noopener">ORDER NOW</a>
        </div>
      </article>`;
    }).join('');

    let empty = document.getElementById('no-accessories-results');
    if (!empty) {
      empty = document.createElement('p');
      empty.className = 'appliance-empty';
      empty.id = 'no-accessories-results';
      empty.textContent = 'No accessories match that search. Try another brand or category.';
      gridEl.after(empty);
    }
    gridEl.hidden = visible.length === 0;
    empty.hidden = visible.length > 0;
  }

  renderFilterGroup(categoryFiltersEl, categories, 'acccategory', selectedCategory);
  renderFilterGroup(brandFiltersEl, brands, 'accbrand', selectedBrand);

  categoryFiltersEl.addEventListener('click', event => {
    const btn = event.target.closest('[data-acccategory]');
    if (!btn) return;
    selectedCategory = btn.dataset.acccategory;
    renderFilterGroup(categoryFiltersEl, categories, 'acccategory', selectedCategory);
    render();
  });

  brandFiltersEl.addEventListener('click', event => {
    const btn = event.target.closest('[data-accbrand]');
    if (!btn) return;
    selectedBrand = btn.dataset.accbrand;
    renderFilterGroup(brandFiltersEl, brands, 'accbrand', selectedBrand);
    render();
  });

  if (searchInput) {
    searchInput.addEventListener('input', render);
  }
  render();
})();
