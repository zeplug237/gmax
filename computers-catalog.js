(() => {
  // =========================================================================
  // GMAX CENTER CMR - APPLE MACBOOK CATALOG (2018 - 2026)
  // COVERING: MacBook Neo, MacBook Air, MacBook Pro
  // SIZES: 13", 13.3", 13.6", 14.2", 15.3", 15.4", 16.0", 16.2"
  // PRODUCT CARDS OPEN MODEL-SPECIFIC DETAILS AND ORDERING
  // =========================================================================

  const macbookProducts = [
    // -----------------------------------------------------------------------
    // MACBOOK NEO (2026)
    // -----------------------------------------------------------------------
    {
      line: 'MacBook Neo',
      chipFamily: 'Apple A18 Pro',
      model: '13" MacBook Neo (2026, Apple A18 Pro)',
      year: '2026',
      size: '13" - 13.6"',
      screenExact: '13.0"',
      summary: 'Apple’s breakthrough entry laptop powered by the Apple A18 Pro chip with built-in Apple Intelligence, fanless aluminum unibody and up to 16-hour battery life.',
      specs: [
        'Chip: Apple A18 Pro · 6-core CPU (2 performance + 4 efficiency) · 5-core GPU with hardware ray tracing',
        'AI Engine: 16-core Neural Engine purpose-built for Apple Intelligence on-device workflows',
        'Display: 13.0" Liquid Retina IPS display (2408 × 1506 at 219 ppi, 500 nits, 1B colors, sRGB)',
        'Unified Memory: 8GB high-speed unified LPDDR5X memory',
        'Storage tiers: 256GB or 512GB high-speed PCIe NVMe SSD',
        'Ports: 1 × USB 3 Type-C (10Gbps, DisplayPort & charging) + 1 × USB 2 Type-C + 3.5mm headphone jack',
        'Battery & Portability: 36.5Wh battery (up to 16h video streaming) · Ultra-light 1.22 kg (2.7 lbs) fanless design',
        'Camera & Audio: 1080p FaceTime HD camera · Dual side-firing Spatial Audio speakers · Color-matched Magic Keyboard'
      ],
      photo: 'assets/macbooks/macbook-neo-13-2026.png',
      badge: 'New 2026 · A18 Pro',
    },

    // -----------------------------------------------------------------------
    // MACBOOK AIR LINEUP (2018 - 2026)
    // -----------------------------------------------------------------------
    {
      line: 'MacBook Air',
      chipFamily: 'Intel Core',
      model: '13.3" MacBook Air (Late 2018, Intel Core i5)',
      year: '2018',
      size: '13" - 13.6"',
      screenExact: '13.3"',
      summary: 'The redesign that brought the Retina display and Touch ID to MacBook Air in a 100% recycled aluminum chassis.',
      specs: [
        'Processor: Intel Core i5-8210Y dual-core at 1.6GHz (Turbo Boost up to 3.6GHz, 4MB L3 cache)',
        'Graphics: Intel UHD Graphics 617 with support for Thunderbolt 3 external eGPUs',
        'Display: 13.3" Retina LED-backlit display (2560 × 1600 native, 227 ppi, 300 nits, 16:10)',
        'Memory: 8GB or 16GB 2133MHz LPDDR3 onboard memory',
        'Storage: 128GB, 256GB, 512GB or 1.5TB PCIe-based onboard SSD',
        'Ports: 2 × Thunderbolt 3 (USB-C) supporting charging, DisplayPort and up to 40Gbps data',
        'Security & Input: Integrated Touch ID sensor with Apple T2 Security Chip · Butterfly 3 keyboard',
        'Battery & Weight: 50.3Wh lithium-polymer battery (up to 12h web) · 1.25 kg (2.75 lbs)'
      ],
      photo: 'assets/macbooks/macbook-air-13-2018.jpg',
      badge: 'Retina Display · Touch ID',
    },
    {
      line: 'MacBook Air',
      chipFamily: 'Intel Core',
      model: '13.3" MacBook Air (Mid 2019, True Tone Retina)',
      year: '2019',
      size: '13" - 13.6"',
      screenExact: '13.3"',
      summary: 'Enhanced 13-inch MacBook Air featuring True Tone display technology that automatically adapts color temperature.',
      specs: [
        'Processor: Intel Core i5-8210Y dual-core 1.6GHz (Turbo Boost up to 3.6GHz with Apple T2 chip)',
        'Graphics: Intel UHD Graphics 617 · Support for one 5K display or two 4K displays via Thunderbolt 3',
        'Display: 13.3" Retina display with True Tone technology (2560 × 1600, 400 nits brightness)',
        'Memory: 8GB or 16GB 2133MHz LPDDR3 RAM',
        'Storage: 128GB, 256GB, 512GB or 1TB high-speed PCIe SSD',
        'Ports: 2 × Thunderbolt 3 (USB-C) with charging, DisplayPort and USB 3.1 Gen 2 (up to 10Gbps)',
        'Keyboard: Refined butterfly keyboard with improved membrane material · Touch ID',
        'Battery & Weight: 49.9Wh battery (up to 12h wireless web, 13h Apple TV app movie playback) · 1.25 kg'
      ],
      photo: 'assets/macbooks/macbook-air-13-2019.jpg',
      badge: 'True Tone Retina',
    },
    {
      line: 'MacBook Air',
      chipFamily: 'Intel Core',
      model: '13.3" MacBook Air (Early 2020, 10th-Gen Intel Quad-Core)',
      year: '2020',
      size: '13" - 13.6"',
      screenExact: '13.3"',
      summary: 'The first quad-core MacBook Air and the introduction of the reliable Magic Keyboard with scissor mechanism.',
      specs: [
        'Processor: 10th-Gen Intel Core i3 (1.1GHz dual-core) / Core i5 (1.1GHz quad-core) / Core i7 (1.2GHz quad-core Turbo to 3.8GHz)',
        'Graphics: Intel Iris Plus Graphics with up to 80% faster graphics and support for 6K Apple Pro Display XDR',
        'Display: 13.3" Retina display with True Tone (2560 × 1600, 227 ppi, 400 nits)',
        'Memory: 8GB or 16GB 3733MHz LPDDR4X ultra-fast onboard memory',
        'Storage: 256GB, 512GB, 1TB or 2TB PCIe SSD (doubled starting capacity)',
        'Keyboard: Magic Keyboard with redesigned scissor mechanism, 1mm key travel and inverted-T arrow keys',
        'Ports: 2 × Thunderbolt 3 (USB-C) · Touch ID biometric authentication · Apple T2 chip',
        'Battery & Weight: 49.9Wh battery (up to 11h web, 12h movies) · 1.29 kg (2.8 lbs)'
      ],
      photo: 'assets/macbooks/macbook-air-13-2020-intel.jpg',
      badge: 'Magic Keyboard · Quad-Core',
    },
    {
      line: 'MacBook Air',
      chipFamily: 'Apple Silicon',
      model: '13.3" MacBook Air (M1, Late 2020)',
      year: '2020',
      size: '13" - 13.6"',
      screenExact: '13.3"',
      summary: 'The revolutionary first Apple Silicon Mac: unprecedented 3.5x CPU speed, 5x graphics, fanless silence and 18-hour battery.',
      specs: [
        'Chip: Apple M1 chip · 8-core CPU (4 performance + 4 efficiency) · 7-core or 8-core GPU · 16-core Neural Engine',
        'Cooling: 100% fanless, silent thermal design (zero noise even under sustained load)',
        'Display: 13.3" Retina display with P3 wide color gamut and True Tone (2560 × 1600, 400 nits)',
        'Unified Memory: 8GB or 16GB unified memory architecture (ultra-low latency)',
        'Storage: 256GB, 512GB, 1TB or 2TB blazingly fast NVMe SSD (up to 3.3GB/s read)',
        'Ports: 2 × Thunderbolt / USB 4 ports (up to 40Gbps) · 3.5mm headphone jack with advanced high-impedance support',
        'Battery Life: 49.9Wh battery delivering extraordinary up to 18 hours wireless playback',
        'Camera & Wireless: 720p FaceTime HD camera with M1 advanced image signal processor (ISP) · Wi-Fi 6 · Bluetooth 5.0'
      ],
      photo: 'assets/macbooks/macbook-air-13-m1-2020.jpg',
      badge: 'Apple M1 Chip · Fanless',
    },
    {
      line: 'MacBook Air',
      chipFamily: 'Apple Silicon',
      model: '13.6" MacBook Air (M2, 2022)',
      year: '2022',
      size: '13" - 13.6"',
      screenExact: '13.6"',
      summary: 'Striking all-new flat unibody design with 13.6" Liquid Retina display, MagSafe 3 dedicated charging and M2 chip.',
      specs: [
        'Chip: Apple M2 chip · 8-core CPU (4 perf + 4 eff) · 8-core or 10-core GPU · 16-core Neural Engine (15.8T ops/sec)',
        'Media Engine: Hardware-accelerated H.264, HEVC, ProRes and ProRes RAW decode/encode engine',
        'Display: 13.6" Liquid Retina display (2560 × 1664, 500 nits brightness, 1 billion colors, P3 wide color, True Tone)',
        'Unified Memory: 8GB, 16GB or 24GB unified memory (100GB/s memory bandwidth)',
        'Storage: 256GB, 512GB, 1TB or 2TB high-speed PCIe SSD',
        'Ports: MagSafe 3 charging port + 2 × Thunderbolt / USB 4 ports + 3.5mm audio jack',
        'Camera & Sound: 1080p FaceTime HD camera with computational video · 4-speaker sound system with Spatial Audio',
        'Design & Battery: Ultra-thin 11.3mm aluminum unibody · 52.6Wh battery (up to 18 hours) · 1.24 kg (2.7 lbs)'
      ],
      photo: 'assets/macbooks/macbook-air-13-m2-2022.jpg',
      badge: 'Apple M2 · MagSafe 3',
    },
    {
      line: 'MacBook Air',
      chipFamily: 'Apple Silicon',
      model: '15.3" MacBook Air (M2, 2023)',
      year: '2023',
      size: '15" - 15.4"',
      screenExact: '15.3"',
      summary: 'The world’s best 15-inch laptop: expansive 15.3" Liquid Retina screen, 6-speaker sound system and ultra-thin 11.5mm chassis.',
      specs: [
        'Chip: Apple M2 chip · 8-core CPU · 10-core GPU · 16-core Neural Engine · 100GB/s bandwidth',
        'Display: 15.3" Liquid Retina display (2880 × 1864 native at 224 ppi, 500 nits, P3 wide color, 1B colors)',
        'Audio: Immersive 6-speaker sound system with force-cancelling woofers and Dolby Atmos Spatial Audio',
        'Unified Memory: 8GB, 16GB or 24GB unified memory',
        'Storage: 256GB, 512GB, 1TB or 2TB PCIe SSD',
        'Charging & Ports: MagSafe 3 quick charge + 2 × Thunderbolt / USB 4 ports + 3.5mm headphone jack',
        'Battery Life: 66.5Wh lithium-polymer battery providing up to 18 hours of Apple TV playback',
        'Form Factor: Incredibly thin 11.5mm profile · 1.51 kg (3.3 lbs) · Fanless, dead-silent operation'
      ],
      photo: 'assets/macbooks/macbook-air-15-m2-2023.jpg',
      badge: '15.3" Liquid Retina · 6 Speakers',
    },
    {
      line: 'MacBook Air',
      chipFamily: 'Apple Silicon',
      model: '13.6" MacBook Air (M3, 2024)',
      year: '2024',
      size: '13" - 13.6"',
      screenExact: '13.6"',
      summary: 'Supercharged by M3 with hardware-accelerated ray tracing, Wi-Fi 6E, Voice Isolation and dual external display support.',
      specs: [
        'Chip: Apple M3 chip built on 3nm architecture · 8-core CPU (4P + 4E) · 8-core or 10-core GPU with hardware ray tracing & mesh shading',
        'Multi-Display: Supports up to two external displays simultaneously with the laptop lid closed',
        'Display: 13.6" Liquid Retina (2560 × 1664, 500 nits, P3 wide color, True Tone)',
        'Unified Memory: 8GB, 16GB or 24GB high-bandwidth unified memory',
        'Storage: 256GB, 512GB, 1TB or 2TB SSD (faster dual-NAND base storage speed)',
        'Connectivity: Wi-Fi 6E (up to 2x faster throughput) · Bluetooth 5.3 · MagSafe 3 · 2 × Thunderbolt / USB 4',
        'Microphone: 3-mic array with Voice Isolation and Wide Spectrum microphone modes for crystal-clear calls',
        'Battery & Weight: 52.6Wh battery (up to 18 hours) · 1.24 kg · Available in Midnight with breakthrough anodization seal'
      ],
      photo: 'assets/macbooks/macbook-air-13-m3-2024.jpg',
      badge: 'Apple M3 · Dual Displays',
    },
    {
      line: 'MacBook Air',
      chipFamily: 'Apple Silicon',
      model: '15.3" MacBook Air (M3, 2024)',
      year: '2024',
      size: '15" - 15.4"',
      screenExact: '15.3"',
      summary: 'Expansive 15.3" 3nm M3 performance powerhouse with 6-speaker spatial audio, hardware ray tracing and dual external display mode.',
      specs: [
        'Chip: Apple M3 chip · 8-core CPU · 10-core GPU with hardware-accelerated ray tracing & Dynamic Caching · 16-core Neural Engine',
        'Display: 15.3" Liquid Retina display (2880 × 1864, 500 nits brightness, 1 billion colors, P3 wide color)',
        'Display Support: Primary display + up to two external 5K/6K monitors when closed in clamshell mode',
        'Audio: 6-speaker sound system with force-cancelling woofers, wide stereo sound and Spatial Audio support',
        'Unified Memory: 8GB, 16GB or 24GB unified memory (100GB/s bandwidth)',
        'Storage: 256GB, 512GB, 1TB or 2TB ultra-fast PCIe NVMe SSD',
        'Ports: MagSafe 3 fast charging (50% in 35 min with 70W adapter) · 2 × Thunderbolt / USB 4 · 3.5mm jack',
        'Battery & Finish: 66.5Wh battery (up to 18h) · 1.51 kg · Midnight with fingerprint-reducing seal, Starlight, Space Gray & Silver'
      ],
      photo: 'assets/macbooks/macbook-air-15-m3-2024.jpg',
      badge: '15.3" M3 · Dual Monitors',
    },
    {
      line: 'MacBook Air',
      chipFamily: 'Apple Silicon',
      model: '13.6" MacBook Air (M4, 2025/2026)',
      year: '2025',
      size: '13" - 13.6"',
      screenExact: '13.6"',
      summary: 'Upgraded with the M4 chip, 16GB standard starting unified memory, Apple Intelligence, Center Stage camera and 10-core CPU power.',
      specs: [
        'Chip: Apple M4 chip · 10-core CPU (4 performance + 6 efficiency) · 10-core GPU with 2nd-gen ray tracing · 38 TOPS Neural Engine',
        'Standard Memory: Upgraded to 16GB baseline unified memory (configurable to 24GB or 32GB at 120GB/s)',
        'Display: 13.6" Liquid Retina display (2560 × 1664, 500 nits, P3 wide color, True Tone)',
        'Camera: 12MP Center Stage camera with Desk View support and auto-framing for video conferencing',
        'Apple Intelligence: Fully optimized on-device writing tools, Image Playground, Genmoji and upgraded Siri',
        'Storage: 256GB, 512GB, 1TB or 2TB high-speed PCIe SSD',
        'Ports & Power: MagSafe 3 · 2 × Thunderbolt / USB 4 · Wi-Fi 6E · Bluetooth 5.3 · 52.6Wh battery (up to 18h)',
        'Chassis & Weight: 11.3mm featherlight aluminum unibody · 1.24 kg · Fanless whisper-silent architecture'
      ],
      photo: 'assets/macbooks/macbook-air-13-m4-2025.jpg',
      badge: 'Apple M4 · 16GB Baseline',
    },
    {
      line: 'MacBook Air',
      chipFamily: 'Apple Silicon',
      model: '15.3" MacBook Air (M4, 2025/2026)',
      year: '2025',
      size: '15" - 15.4"',
      screenExact: '15.3"',
      summary: 'The ultimate portable big-screen laptop with M4 10-core performance, 16GB base RAM, Center Stage camera and 18h battery.',
      specs: [
        'Chip: Apple M4 chip · 10-core CPU · 10-core GPU with hardware-accelerated ray tracing · 16-core Neural Engine (38 TOPS)',
        'Memory: 16GB base unified memory (configurable to 24GB or 32GB unified RAM)',
        'Display: 15.3" Liquid Retina display (2880 × 1864, 500 nits, P3 color gamut, 1B colors)',
        'Camera & Audio: 12MP Center Stage camera with Desk View · 6-speaker sound system with force-cancelling woofers',
        'Storage tiers: 256GB, 512GB, 1TB or 2TB PCIe NVMe SSD',
        'Connectivity: MagSafe 3 fast charge · 2 × Thunderbolt / USB 4 · Dual external monitor support · Wi-Fi 6E',
        'Apple Intelligence: Deep OS integration for writing, photo editing, summarized notifications and audio transcripts',
        'Battery & Weight: 66.5Wh battery (up to 18h runtime) · 1.51 kg · Anodized fingerprint-resistant aluminum unibody'
      ],
      photo: 'assets/macbooks/macbook-air-15-m4-2025.jpg',
      badge: '15.3" M4 · Apple Intelligence',
    },

    // -----------------------------------------------------------------------
    // MACBOOK PRO LINEUP (2018 - 2026)
    // -----------------------------------------------------------------------
    {
      line: 'MacBook Pro',
      chipFamily: 'Intel Core',
      model: '13.3" MacBook Pro (Mid 2018, Touch Bar & 4 TB3)',
      year: '2018',
      size: '13" - 13.6"',
      screenExact: '13.3"',
      summary: 'High-performance 13-inch pro workstation with 8th-Gen quad-core Intel Core i5/i7, Touch Bar and four Thunderbolt 3 ports.',
      specs: [
        'Processor: 8th-Gen Intel Core i5 quad-core 2.3GHz (Turbo to 3.8GHz) or Core i7 quad-core 2.7GHz (Turbo to 4.5GHz)',
        'Graphics: Intel Iris Plus Graphics 655 with 128MB embedded DRAM',
        'Display: 13.3" Retina display with True Tone (2560 × 1600 native, 500 nits brightness, wide color P3)',
        'Touch Bar: Interactive multi-touch OLED Touch Bar with integrated Touch ID sensor and Apple T2 chip',
        'Memory: 8GB or 16GB 2133MHz LPDDR3 onboard memory',
        'Storage: 256GB, 512GB, 1TB or 2TB ultra-fast PCIe SSD (read speeds up to 3.2GB/s)',
        'Ports: 4 × Thunderbolt 3 (USB-C) ports supporting dual 4K displays or one 5K display',
        'Battery & Weight: 58.0Wh lithium-polymer battery (up to 10h web/iTunes) · 1.37 kg (3.02 lbs)'
      ],
      photo: 'assets/macbooks/macbook-pro-13-2018.jpg',
      badge: 'Touch Bar · 4 × TB3',
    },
    {
      line: 'MacBook Pro',
      chipFamily: 'Intel Core',
      model: '15.4" MacBook Pro (Mid 2018, 6-Core i7/i9)',
      year: '2018',
      size: '15" - 15.4"',
      screenExact: '15.4"',
      summary: 'Flagship 15-inch powerhouse packing up to 6-core Intel Core i9, dedicated Radeon Pro graphics and 32GB RAM.',
      specs: [
        'Processor: 8th-Gen Intel Core i7 6-core (2.2GHz / 2.6GHz) or Core i9 6-core (2.9GHz Turbo Boost up to 4.8GHz, 12MB L3 cache)',
        'Graphics: Dedicated AMD Radeon Pro 555X / 560X (4GB GDDR5) or Radeon Pro Vega 16 / Vega 20 (4GB HBM2)',
        'Display: 15.4" Retina display with True Tone (2880 × 1800, 220 ppi, 500 nits, P3 wide color)',
        'Memory: 16GB or 32GB 2400MHz DDR4 onboard memory',
        'Storage: 256GB, 512GB, 1TB, 2TB or 4TB PCIe NVMe SSD (up to 3.2GB/s read)',
        'Ports: 4 × Thunderbolt 3 (USB-C) · Touch Bar with integrated Touch ID and Apple T2 security',
        'Audio: High-fidelity stereo speakers with wide dynamic range and dual microphones',
        'Battery & Weight: 83.6Wh battery (up to 10 hours) · 87W USB-C power adapter · 1.83 kg (4.02 lbs)'
      ],
      photo: 'assets/macbooks/macbook-pro-15-2018.jpg',
      badge: '6-Core Intel i9 · Radeon Pro',
    },
    {
      line: 'MacBook Pro',
      chipFamily: 'Intel Core',
      model: '13.3" MacBook Pro (Mid 2019, Touch Bar)',
      year: '2019',
      size: '13" - 13.6"',
      screenExact: '13.3"',
      summary: 'Standardized Touch Bar and Touch ID across all 13" MacBook Pro tiers with upgraded 8th-Gen quad-core processors.',
      specs: [
        'Processor: 8th-Gen Intel Core i5 quad-core (1.4GHz Turbo to 3.9GHz, or 2.4GHz Turbo to 4.1GHz) / Core i7 quad-core 2.8GHz',
        'Graphics: Intel Iris Plus Graphics 645 (2 TB3 model) or Iris Plus Graphics 655 (4 TB3 model)',
        'Display: 13.3" Retina with True Tone (2560 × 1600 native, 500 nits, P3 wide color)',
        'Memory: 8GB or 16GB 2133MHz LPDDR3 onboard memory',
        'Storage: 128GB, 256GB, 512GB, 1TB or 2TB high-speed PCIe SSD',
        'Ports: 2 or 4 Thunderbolt 3 (USB-C) ports · 3.5mm headphone jack',
        'Keyboard & Security: Touch Bar with integrated Touch ID · Refined 3rd-generation butterfly keyboard',
        'Battery & Weight: 58.2Wh battery (up to 10h web/movies) · 1.37 kg (3.02 lbs)'
      ],
      photo: 'assets/macbooks/macbook-pro-13-2019.jpg',
      badge: 'Touch Bar Standard · 500 Nits',
    },
    {
      line: 'MacBook Pro',
      chipFamily: 'Intel Core',
      model: '15.4" MacBook Pro (Mid 2019, 8-Core i9)',
      year: '2019',
      size: '15" - 15.4"',
      screenExact: '15.4"',
      summary: 'The fastest Intel 15-inch MacBook Pro ever: 9th-Gen 8-core Core i9 up to 5.0GHz with Radeon Pro Vega graphics.',
      specs: [
        'Processor: 9th-Gen Intel Core i7 6-core (2.6GHz) or Core i9 8-core (2.3GHz or 2.4GHz, Turbo Boost up to 5.0GHz, 16MB L3)',
        'Graphics: AMD Radeon Pro 555X / 560X (4GB GDDR5) or Vega 16 / Vega 20 (4GB HBM2 with up to 60% faster compute)',
        'Display: 15.4" Retina display with True Tone (2880 × 1800, 500 nits brightness, wide color P3)',
        'Memory: 16GB or 32GB 2400MHz DDR4 onboard memory',
        'Storage: 256GB, 512GB, 1TB, 2TB or 4TB PCIe SSD (up to 3.2GB/s read)',
        'Ports: 4 × Thunderbolt 3 (USB-C) · Touch Bar with Touch ID · Apple T2 chip with secure enclave',
        'Audio: High-fidelity stereo speakers with force-cancelling woofers · 3 microphones',
        'Battery & Weight: 83.6Wh battery (up to 10h) · 87W USB-C power brick · 1.83 kg (4.02 lbs)'
      ],
      photo: 'assets/macbooks/macbook-pro-15-2019.jpg',
      badge: '8-Core i9 · 5.0GHz Turbo',
    },
    {
      line: 'MacBook Pro',
      chipFamily: 'Intel Core',
      model: '16.0" MacBook Pro (Late 2019, 9th-Gen Intel 6/8-Core)',
      year: '2019',
      size: '16" - 16.2"',
      screenExact: '16.0"',
      summary: 'The landmark 16-inch Intel pro machine: Magic Keyboard with physical Esc key, 6-speaker studio audio and massive 100Wh battery.',
      specs: [
        'Processor: 9th-Gen Intel Core i7 6-core (2.6GHz Turbo to 4.5GHz) or Core i9 8-core (2.3GHz / 2.4GHz Turbo to 5.0GHz)',
        'Graphics: AMD Radeon Pro 5300M / 5500M (4GB/8GB GDDR6) or Radeon Pro 5600M (8GB HBM2 ultra-fast VRAM)',
        'Display: 16.0" Retina display with narrow bezels (3072 × 1920 native at 226 ppi, 500 nits, P3 wide color)',
        'Keyboard: Magic Keyboard with refined scissor mechanism, physical Escape key, inverted-T arrows and Touch Bar',
        'Memory: 16GB, 32GB or 64GB 2666MHz DDR4 memory',
        'Storage: 512GB, 1TB, 2TB, 4TB or industry-first 8TB high-performance SSD',
        'Audio: 6-speaker sound system with dual force-cancelling woofers · Studio-quality 3-mic array with high SNR',
        'Battery & Ports: Maximum-allowed 100Wh battery (up to 11h web) · 96W USB-C charger · 4 × Thunderbolt 3 · 2.0 kg'
      ],
      photo: 'assets/macbooks/macbook-pro-16-2019-intel.jpg',
      badge: '16" Retina · 100Wh Battery',
    },
    {
      line: 'MacBook Pro',
      chipFamily: 'Intel Core',
      model: '13.3" MacBook Pro (Mid 2020, 10th-Gen Intel)',
      year: '2020',
      size: '13" - 13.6"',
      screenExact: '13.3"',
      summary: 'Final Intel 13-inch generation featuring 10th-Gen 10nm quad-core Intel Core i5/i7, Magic Keyboard and up to 32GB RAM.',
      specs: [
        'Processor: 10th-Gen Intel Core i5 quad-core 2.0GHz (Turbo to 3.8GHz) or Core i7 quad-core 2.3GHz (Turbo to 4.1GHz)',
        'Graphics: Intel Iris Plus Graphics with support for 6K Apple Pro Display XDR at full resolution',
        'Keyboard: Magic Keyboard with 1mm scissor key travel, physical Esc key, Touch Bar and Touch ID',
        'Display: 13.3" Retina display with True Tone (2560 × 1600, 500 nits, P3 wide color)',
        'Memory: 16GB or 32GB 3733MHz LPDDR4X high-performance memory',
        'Storage: 512GB, 1TB, 2TB or 4TB PCIe SSD (doubled starting capacity)',
        'Ports: 4 × Thunderbolt 3 (USB-C) ports with up to 40Gbps throughput',
        'Battery & Weight: 58.0Wh lithium-polymer battery (up to 10 hours) · 61W USB-C adapter · 1.4 kg (3.1 lbs)'
      ],
      photo: 'assets/macbooks/macbook-pro-13-2020-intel.jpg',
      badge: '10th-Gen Intel · 32GB RAM',
    },
    {
      line: 'MacBook Pro',
      chipFamily: 'Apple Silicon',
      model: '13.3" MacBook Pro (M1, Late 2020)',
      year: '2020',
      size: '13" - 13.6"',
      screenExact: '13.3"',
      summary: 'The active-cooled M1 pro laptop delivering unbelievable sustained performance, Touch Bar and 20 hours battery life.',
      specs: [
        'Chip: Apple M1 chip · 8-core CPU (4P + 4E) · 8-core GPU · 16-core Neural Engine · Active thermal cooling fan',
        'Sustained Power: Active cooling fan keeps M1 running at peak clock speeds during heavy video renders and compiles',
        'Display: 13.3" Retina display (2560 × 1600, 500 nits brightness, wide color P3, True Tone)',
        'Touch Bar: Dynamic multi-touch OLED Touch Bar with Touch ID sensor and Apple Secure Enclave',
        'Unified Memory: 8GB or 16GB unified memory architecture',
        'Storage: 256GB, 512GB, 1TB or 2TB high-speed PCIe NVMe SSD',
        'Audio & Mic: Stereo speakers with high dynamic range · Studio-quality 3-mic array with directional beamforming',
        'Battery Life: 58.2Wh battery delivering up to 20 hours of movie playback (longest Mac battery life at launch) · 1.4 kg'
      ],
      photo: 'assets/macbooks/macbook-pro-13-m1-2020.jpg',
      badge: 'Apple M1 · 20h Battery',
    },
    {
      line: 'MacBook Pro',
      chipFamily: 'Apple Silicon',
      model: '14.2" MacBook Pro (M1 Pro / M1 Max, Late 2021)',
      year: '2021',
      size: '14.2"',
      screenExact: '14.2"',
      summary: 'The revolutionary Pro redesign: Liquid Retina XDR Mini-LED 120Hz display, HDMI, SDXC, MagSafe 3 and M1 Pro/Max chips.',
      specs: [
        'Chip: Apple M1 Pro (8/10-core CPU, 14/16-core GPU, 200GB/s) or M1 Max (10-core CPU, 24/32-core GPU, 400GB/s bandwidth)',
        'Display: 14.2" Liquid Retina XDR Mini-LED (3024 × 1964, 120Hz ProMotion, 1000 nits sustained, 1600 nits peak HDR, 1M:1 contrast)',
        'Unified Memory: 16GB, 32GB (M1 Pro/Max) or 64GB (M1 Max)',
        'Storage: 512GB, 1TB, 2TB, 4TB or 8TB blazingly fast SSD (up to 7.4GB/s read)',
        'Pro Ports: MagSafe 3 · 3 × Thunderbolt 4 (USB-C) · Full-size HDMI port · SDXC card slot · 3.5mm headphone jack with high-impedance',
        'Keyboard: Full-height physical function key row replacing the Touch Bar · Touch ID in a tactile double-anodized ring',
        'Audio & Camera: 6-speaker sound system with force-cancelling woofers · 1080p FaceTime HD camera with advanced ISP',
        'Battery & Charging: 70Wh battery (up to 17h) · Fast charge 50% in 30 minutes with 96W adapter · 1.6 kg (3.5 lbs)'
      ],
      photo: 'assets/macbooks/macbook-pro-14-m1-2021.jpg',
      badge: 'Liquid Retina XDR · M1 Pro/Max',
    },
    {
      line: 'MacBook Pro',
      chipFamily: 'Apple Silicon',
      model: '16.2" MacBook Pro (M1 Pro / M1 Max, Late 2021)',
      year: '2021',
      size: '16" - 16.2"',
      screenExact: '16.2"',
      summary: 'The pinnacle 16-inch workstation: 3456 × 2234 XDR Mini-LED, up to 32-core GPU, 400GB/s memory bandwidth and 21h battery.',
      specs: [
        'Chip: Apple M1 Pro (10-core CPU, 16-core GPU) or M1 Max (10-core CPU, 32-core GPU, 57 billion transistors, 400GB/s bandwidth)',
        'Display: 16.2" Liquid Retina XDR Mini-LED (3456 × 2234, 120Hz ProMotion, 1000 nits sustained, 1600 nits peak HDR)',
        'Unified Memory: 16GB, 32GB or 64GB unified memory',
        'Storage: 512GB, 1TB, 2TB, 4TB or 8TB PCIe Gen 4 SSD (up to 7.4GB/s)',
        'Ports: MagSafe 3 · 3 × Thunderbolt 4 · HDMI port · SDXC UHS-II slot · 3.5mm headphone jack',
        'Performance Mode: High Power Mode available on M1 Max configurations for intensive 8K color grading',
        'Audio: High-fidelity 6-speaker sound system with force-cancelling woofers, wide stereo and Dolby Atmos',
        'Battery & Power: 100Wh battery (up to 21 hours) · 140W USB-C GaN power adapter with MagSafe 3 · 2.1 kg (4.7 lbs)'
      ],
      photo: 'assets/macbooks/macbook-pro-16-m1-2021.jpg',
      badge: '16.2" XDR Mini-LED · 100Wh',
    },
    {
      line: 'MacBook Pro',
      chipFamily: 'Apple Silicon',
      model: '13.3" MacBook Pro (M2, Mid 2022)',
      year: '2022',
      size: '13" - 13.6"',
      screenExact: '13.3"',
      summary: 'Compact pro form factor supercharged with M2 chip, ProRes acceleration, active fan cooling and Touch Bar.',
      specs: [
        'Chip: Apple M2 chip · 8-core CPU · 10-core GPU · 16-core Neural Engine · 100GB/s unified memory bandwidth',
        'Media Engine: Dedicated ProRes and ProRes RAW video encode and decode engines (handles up to 11 streams of 4K or 2 streams of 8K)',
        'Display: 13.3" Retina display (2560 × 1600, 500 nits, P3 wide color gamut, True Tone)',
        'Unified Memory: 8GB, 16GB or 24GB unified memory',
        'Storage: 256GB, 512GB, 1TB or 2TB high-speed PCIe SSD',
        'Touch Bar & Keyboard: Multi-touch Touch Bar with Touch ID biometric security · Magic Keyboard with scissor mechanism',
        'Thermal Design: Active cooling system maintains high peak performance without throttling during long video exports',
        'Battery & Weight: 58.2Wh battery (up to 20h video playback) · 67W USB-C adapter · 1.4 kg (3.0 lbs)'
      ],
      photo: 'assets/macbooks/macbook-pro-13-m2-2022.jpg',
      badge: 'Apple M2 · Touch Bar',
    },
    {
      line: 'MacBook Pro',
      chipFamily: 'Apple Silicon',
      model: '14.2" MacBook Pro (M2 Pro / M2 Max, Early 2023)',
      year: '2023',
      size: '14.2"',
      screenExact: '14.2"',
      summary: 'Pro laptop with M2 Pro / M2 Max, up to 96GB unified memory, HDMI 2.1 with 8K output and Wi-Fi 6E connectivity.',
      specs: [
        'Chip: Apple M2 Pro (10 or 12-core CPU, 16 or 19-core GPU, 200GB/s) or M2 Max (12-core CPU, 30 or 38-core GPU, 400GB/s)',
        'Display: 14.2" Liquid Retina XDR Mini-LED (3024 × 1964, 120Hz ProMotion, 1000 nits sustained, 1600 nits peak HDR)',
        'Unified Memory: 16GB, 32GB (M2 Pro/Max), 64GB or up to 96GB (M2 Max 38-core GPU)',
        'Storage: 512GB, 1TB, 2TB, 4TB or 8TB ultra-fast PCIe Gen 4 SSD',
        'Upgraded HDMI: HDMI 2.1 supporting 8K displays up to 60Hz or 4K displays up to 240Hz',
        'Wireless: Wi-Fi 6E (802.11ax) for up to 2x faster wireless transfer speeds · Bluetooth 5.3',
        'Ports: MagSafe 3 · 3 × Thunderbolt 4 (USB-C) · SDXC slot · 3.5mm headphone jack',
        'Battery Life: 70Wh battery providing up to 18 hours of Apple TV playback · 1.6 kg (3.5 lbs)'
      ],
      photo: 'assets/macbooks/macbook-pro-14-m2-2023.jpg',
      badge: 'M2 Pro/Max · HDMI 2.1 8K',
    },
    {
      line: 'MacBook Pro',
      chipFamily: 'Apple Silicon',
      model: '16.2" MacBook Pro (M2 Pro / M2 Max, Early 2023)',
      year: '2023',
      size: '16" - 16.2"',
      screenExact: '16.2"',
      summary: 'The ultimate creator laptop: 16.2" XDR display, up to 38-core GPU, 96GB RAM, HDMI 2.1 and class-leading 22 hours battery.',
      specs: [
        'Chip: Apple M2 Pro (12-core CPU, 19-core GPU) or M2 Max (12-core CPU, 38-core GPU, 67B transistors, 400GB/s)',
        'Display: 16.2" Liquid Retina XDR Mini-LED (3456 × 2234, 120Hz ProMotion, 1000 nits sustained, 1600 nits peak HDR)',
        'Unified Memory: 16GB, 32GB, 64GB or massive 96GB unified memory',
        'Storage: 512GB, 1TB, 2TB, 4TB or 8TB SSD',
        'Ports & Video: MagSafe 3 · 3 × Thunderbolt 4 · HDMI 2.1 (8K@60Hz / 4K@240Hz) · SDXC card slot',
        'Audio: 6-speaker sound system with force-cancelling woofers, studio mics and spatial audio',
        'Battery Life: 100Wh battery delivering an incredible 22 hours runtime · 140W USB-C GaN charger',
        'Dimensions & Weight: Precision CNC aluminum chassis · 2.15 kg (4.7 lbs)'
      ],
      photo: 'assets/macbooks/macbook-pro-16-m2-2023.jpg',
      badge: '16.2" M2 Max · 22h Battery',
    },
    {
      line: 'MacBook Pro',
      chipFamily: 'Apple Silicon',
      model: '14.2" MacBook Pro (M3 / M3 Pro / M3 Max, Late 2023)',
      year: '2023',
      size: '14.2"',
      screenExact: '14.2"',
      summary: 'First 3nm pro family introducing revolutionary Dynamic Caching, hardware ray tracing and stunning Space Black finish.',
      specs: [
        'Chip: Apple M3 (8-core CPU, 10-core GPU) / M3 Pro (11/12-core CPU, 14/18-core GPU) / M3 Max (14/16-core CPU, 30/40-core GPU)',
        'Graphics Architecture: Dynamic Caching with hardware-accelerated ray tracing and mesh shading for next-gen 3D rendering',
        'Display: 14.2" Liquid Retina XDR Mini-LED (3024 × 1964, 120Hz ProMotion, 600 nits SDR, 1600 nits peak HDR)',
        'Unified Memory: 8GB, 16GB, 18GB, 24GB, 36GB, 48GB, 64GB, 96GB or 128GB unified memory',
        'Storage: 512GB, 1TB, 2TB, 4TB or 8TB PCIe Gen 4 SSD',
        'Finish: Space Black with breakthrough anodization seal reducing fingerprints, or classic Silver',
        'Ports: MagSafe 3 · 2 or 3 × Thunderbolt 4 · HDMI 2.1 · SDXC UHS-II · 3.5mm headphone jack',
        'Battery Life: 70Wh/72.4Wh battery offering up to 22 hours of movie playback · 1.55 kg - 1.62 kg'
      ],
      photo: 'assets/macbooks/macbook-pro-14-m3-2023.jpg',
      badge: 'Space Black · M3 Family',
    },
    {
      line: 'MacBook Pro',
      chipFamily: 'Apple Silicon',
      model: '16.2" MacBook Pro (M3 Pro / M3 Max, Late 2023)',
      year: '2023',
      size: '16" - 16.2"',
      screenExact: '16.2"',
      summary: 'Extreme 3nm pro compute with up to 16-core CPU, 40-core GPU, 128GB memory, 92B transistors and Space Black elegance.',
      specs: [
        'Chip: Apple M3 Pro (12-core CPU, 18-core GPU, 150GB/s) or M3 Max (14 or 16-core CPU, 30 or 40-core GPU, 92B transistors, up to 400GB/s)',
        'Display: 16.2" Liquid Retina XDR Mini-LED (3456 × 2234, 120Hz ProMotion, 600 nits SDR, 1600 nits peak HDR)',
        'Unified Memory: 18GB, 36GB (M3 Pro), 48GB, 64GB, 96GB or massive 128GB unified RAM (M3 Max)',
        'Storage: 512GB, 1TB, 2TB, 4TB or 8TB PCIe SSD',
        'Hardware Ray Tracing: Delivers up to 2.5x faster rendering in Blender, Cinema 4D and professional game engines',
        'Ports: MagSafe 3 · 3 × Thunderbolt 4 · HDMI 2.1 · SDXC slot · 3.5mm jack with high-impedance support',
        'Audio: 6-speaker sound system with force-cancelling woofers, studio mics and spatial audio',
        'Battery & Power: 100Wh battery (up to 22 hours) · 140W USB-C GaN fast adapter · 2.14 kg (4.7 lbs)'
      ],
      photo: 'assets/macbooks/macbook-pro-16-m3-2023.jpg',
      badge: '16.2" M3 Max · 128GB RAM',
    },
    {
      line: 'MacBook Pro',
      chipFamily: 'Apple Silicon',
      model: '14.2" MacBook Pro (M4 / M4 Pro / M4 Max, 2024-2026)',
      year: '2024',
      size: '14.2"',
      screenExact: '14.2"',
      summary: '2nd-generation 3nm powerhouse with Thunderbolt 5 (120Gbps), 1000 nits SDR display, 12MP Center Stage camera and Apple Intelligence.',
      specs: [
        'Chip: Apple M4 (10-core CPU, 10-core GPU) / M4 Pro (12/14-core CPU, 16/20-core GPU, 273GB/s) / M4 Max (14/16-core CPU, 32/40-core GPU, up to 546GB/s)',
        'Display: 14.2" Liquid Retina XDR (3024 × 1964, 120Hz ProMotion, 1000 nits SDR brightness, 1600 nits peak HDR, optional nano-texture glass)',
        'Next-Gen Ports: 3 × Thunderbolt 5 ports (up to 120Gbps on M4 Pro/Max models) or 3 × Thunderbolt 4 · HDMI 2.1 · SDXC · MagSafe 3',
        'Camera: 12MP Center Stage camera with Desk View and advanced HDR video',
        'Apple Intelligence: Built-in intelligence architecture for systemwide writing, visual intelligence and Siri execution',
        'Unified Memory: 16GB, 24GB, 36GB, 48GB, 64GB or up to 128GB unified memory',
        'Storage: 512GB, 1TB, 2TB, 4TB or 8TB ultra-fast PCIe Gen 4 SSD',
        'Battery Life: Up to 24 hours of battery life (the longest ever in a 14-inch Mac) · 1.55 kg - 1.62 kg'
      ],
      photo: 'assets/macbooks/macbook-pro-14-m4-2024.jpg',
      badge: 'Thunderbolt 5 · 24h Battery',
    },
    {
      line: 'MacBook Pro',
      chipFamily: 'Apple Silicon',
      model: '16.2" MacBook Pro (M4 Pro / M4 Max, 2024-2026)',
      year: '2024',
      size: '16" - 16.2"',
      screenExact: '16.2"',
      summary: 'The ultimate desktop replacement: M4 Pro / M4 Max with up to 546GB/s memory bandwidth, Thunderbolt 5, nano-texture display and 24h battery.',
      specs: [
        'Chip: Apple M4 Pro (14-core CPU, 20-core GPU, 273GB/s) or M4 Max (14/16-core CPU, 32/40-core GPU, up to 546GB/s bandwidth)',
        'Display: 16.2" Liquid Retina XDR Mini-LED (3456 × 2234, 120Hz ProMotion, 1000 nits SDR, 1600 nits peak HDR, optional nano-texture glass)',
        'Thunderbolt 5: 3 × Thunderbolt 5 ports with bidirectional bandwidth up to 120Gbps for ultra-fast storage arrays and multiple 8K displays',
        'Unified Memory: 24GB, 36GB, 48GB, 64GB, 96GB or 128GB ultra-wide bandwidth unified RAM',
        'Storage: 512GB, 1TB, 2TB, 4TB or 8TB SSD (up to 7.4GB/s sequential read)',
        'Camera & Audio: 12MP Center Stage camera with Desk View · 6-speaker sound system with studio-grade mics',
        'Apple Intelligence: Purpose-built for running on-device large language models and local AI generation',
        'Battery & Power: 100Wh battery (up to 24 hours of continuous playback) · 140W fast GaN adapter · 2.14 kg'
      ],
      photo: 'assets/macbooks/macbook-pro-16-m4-2024.jpg',
      badge: '16.2" M4 Max · Thunderbolt 5',
    },
    {
      line: 'MacBook Pro',
      chipFamily: 'Apple Silicon (M5 Pro)',
      model: '14.2" MacBook Pro (M5 Pro, 2026)',
      year: '2026',
      size: '14.2"',
      screenExact: '14.2"',
      summary: 'The latest 14-inch Pro pairs Apple M5 Pro performance with Thunderbolt 5, up to 64GB unified memory, a 1TB starting SSD and up to 22-hour battery life.',
      specs: [
        'Chip: Apple M5 Pro with a 15-core CPU and 16-core GPU, configurable to an 18-core CPU and 20-core GPU',
        'Memory bandwidth: Up to 307GB/s with Neural Accelerators and hardware-accelerated ray tracing',
        'Display: 14.2-inch Liquid Retina XDR (3024 × 1964, ProMotion up to 120Hz, up to 1000 nits SDR and 1600 nits peak HDR)',
        'Unified memory: 24GB or 48GB; up to 64GB with the 20-core GPU configuration',
        'Storage: 1TB, 2TB or 4TB SSD',
        'Ports: 3 × Thunderbolt 5 · HDMI · SDXC card slot · MagSafe 3 · headphone jack',
        'Wireless: Wi-Fi 7 and Bluetooth 6 · supports up to three external displays',
        'Camera & Audio: 12MP Center Stage camera · studio-quality microphones · six-speaker sound system',
        'Battery: Up to 22 hours of video streaming; fast-charge capable with a compatible USB-C power adapter'
      ],
      photo: 'assets/macbooks/macbook-pro-14-m5-pro-2026.jpg',
      badge: 'M5 Pro · Thunderbolt 5',
    },
    {
      line: 'MacBook Pro',
      chipFamily: 'Apple Silicon (M5 Pro)',
      model: '16.2" MacBook Pro (M5 Pro, 2026)',
      year: '2026',
      size: '16" - 16.2"',
      screenExact: '16.2"',
      summary: 'A large 16-inch XDR display and M5 Pro power for demanding workflows, with up to 64GB unified memory and up to 24-hour battery life.',
      specs: [
        'Chip: Apple M5 Pro with a 15-core CPU and 16-core GPU, configurable to an 18-core CPU and 20-core GPU',
        'Memory bandwidth: Up to 307GB/s with Neural Accelerators and hardware-accelerated ray tracing',
        'Display: 16.2-inch Liquid Retina XDR (3456 × 2234, ProMotion up to 120Hz, up to 1000 nits SDR and 1600 nits peak HDR)',
        'Unified memory: 24GB or 48GB; up to 64GB with the 20-core GPU configuration',
        'Storage: 1TB, 2TB or 4TB SSD',
        'Ports: 3 × Thunderbolt 5 · HDMI · SDXC card slot · MagSafe 3 · headphone jack',
        'Wireless: Wi-Fi 7 and Bluetooth 6 · supports up to three external displays',
        'Camera & Audio: 12MP Center Stage camera · studio-quality microphones · six-speaker sound system',
        'Battery: Up to 24 hours of video streaming; fast-charge capable with a compatible USB-C power adapter'
      ],
      photo: 'assets/macbooks/macbook-pro-16-m5-pro-2026.jpg',
      badge: '16.2" M5 Pro · Thunderbolt 5',
    },
    {
      line: 'MacBook Pro',
      chipFamily: 'Apple Silicon (M6)',
      model: '14.2" MacBook Pro (M6, 2026)',
      year: '2026',
      size: '14.2"',
      screenExact: '14.2"',
      summary: 'The 14-inch MacBook Pro with M6 delivers a 12-core CPU and GPU, Wi-Fi 7, a brilliant XDR display and up to 24-hour battery life.',
      specs: [
        'Chip: Apple M6 with a 12-core CPU (2 super, 4 performance and 6 efficiency cores) and 12-core GPU',
        'Neural Engine: Dual 16-core Neural Engine · up to 170GB/s memory bandwidth',
        'Display: 14.2-inch Liquid Retina XDR (3024 × 1964, ProMotion up to 120Hz, up to 1000 nits SDR and 1600 nits peak HDR)',
        'Unified memory: 16GB standard; configurable to 24GB or 32GB',
        'Storage: 1TB, 2TB or 4TB SSD',
        'Ports: 3 × Thunderbolt 4 · HDMI · SDXC card slot · MagSafe 3 · headphone jack',
        'Wireless: Wi-Fi 7 and Bluetooth 6 · supports up to two external displays',
        'Camera & Audio: 12MP Center Stage camera with Desk View · studio-quality microphones · six-speaker sound system',
        'Battery: Up to 24 hours of video streaming; fast-charge capable with a compatible USB-C power adapter'
      ],
      photo: 'assets/macbooks/macbook-pro-14-m6-2026.jpg',
      badge: 'New 2026 · M6',
    }
  ];

  // Expose MacBook data before the catalog-only early return so the standalone
  // specifications page can look up its selected model too.
  window.macbookProducts = macbookProducts;
  window.GMAX_PRODUCT_DATA = window.GMAX_PRODUCT_DATA || {};
  window.GMAX_PRODUCT_DATA.macbook = { products: macbookProducts };
  window.buildMacbookOrderUrl = mac => {
    const defaultConfigs = mac.line === 'MacBook Neo'
      ? '8GB RAM / 256GB SSD|8GB RAM / 512GB SSD'
      : mac.chipFamily.includes('M6')
      ? '16GB RAM / 1TB SSD|16GB RAM / 2TB SSD|24GB RAM / 1TB SSD|24GB RAM / 2TB SSD|32GB RAM / 2TB SSD|32GB RAM / 4TB SSD'
      : mac.chipFamily.includes('M5 Pro')
      ? '24GB RAM / 1TB SSD|24GB RAM / 2TB SSD|48GB RAM / 1TB SSD|48GB RAM / 2TB SSD|64GB RAM / 2TB SSD|64GB RAM / 4TB SSD'
      : mac.chipFamily.includes('Intel')
      ? '8GB RAM / 256GB SSD|16GB RAM / 512GB SSD|16GB RAM / 1TB SSD|32GB RAM / 1TB SSD|64GB RAM / 2TB SSD'
      : mac.line === 'MacBook Air'
      ? '16GB RAM / 256GB SSD|16GB RAM / 512GB SSD|16GB RAM / 1TB SSD|24GB RAM / 512GB SSD|24GB RAM / 1TB SSD'
      : '18GB RAM / 512GB SSD|24GB RAM / 512GB SSD|36GB RAM / 1TB SSD|48GB RAM / 1TB SSD|64GB RAM / 1TB SSD|128GB RAM / 2TB SSD';

    return `order.html?kind=macbook&brand=Apple&category=${encodeURIComponent(mac.line)}&model=${encodeURIComponent(mac.model)}&size=${encodeURIComponent(mac.screenExact)}&options=${encodeURIComponent(defaultConfigs)}`;
  };

  function safe(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const searchInput = document.getElementById('computer-search');
  const lineFilters = document.getElementById('computer-line-filters');
  const chipFilters = document.getElementById('computer-chip-filters');
  const sizeFilters = document.getElementById('computer-size-filters');
  const countEl = document.getElementById('computer-count');
  const gridEl = document.getElementById('computer-grid');

  if (gridEl) {
    const lines = ['All MacBooks', 'MacBook Neo', 'MacBook Air', 'MacBook Pro'];
    const chips = ['All chips', 'Apple A18 Pro', 'Apple Silicon', 'Intel Core'];
    const sizes = ['All sizes', '13" - 13.6"', '14.2"', '15" - 15.4"', '16" - 16.2"'];

    let selectedLine = 'All MacBooks';
    let selectedChip = 'All chips';
    let selectedSize = 'All sizes';

    function renderFilterGroup(container, items, datasetKey, selectedVal) {
    if (!container) return;
    container.innerHTML = items.map(item => {
      const isActive = item.toLowerCase() === selectedVal.toLowerCase();
      const active = isActive ? ' active' : '';
      return `<button type="button" class="appliance-filter${active}" data-${datasetKey}="${safe(item)}" aria-pressed="${isActive}">${safe(item)}</button>`;
    }).join('');
  }

  function render() {
    const q = (searchInput ? searchInput.value : '').trim().toLowerCase();

    const visible = macbookProducts.filter(item => {
      // Line filter
      const matchLine = selectedLine === 'All MacBooks' || item.line.toLowerCase() === selectedLine.toLowerCase();

      // Chip filter
      let matchChip = true;
      if (selectedChip !== 'All chips') {
        if (selectedChip === 'Apple A18 Pro') {
          matchChip = item.chipFamily.toLowerCase().includes('a18');
        } else if (selectedChip === 'Apple Silicon') {
          matchChip = item.chipFamily.toLowerCase().includes('silicon') || item.chipFamily.toLowerCase().includes('a18');
        } else if (selectedChip === 'Intel Core') {
          matchChip = item.chipFamily.toLowerCase().includes('intel');
        } else {
          matchChip = item.chipFamily.toLowerCase() === selectedChip.toLowerCase();
        }
      }

      // Size filter
      const matchSize = selectedSize === 'All sizes' || item.size.toLowerCase() === selectedSize.toLowerCase();

      // Search query
      const hay = `${item.line} ${item.chipFamily} ${item.model} ${item.year} ${item.size} ${item.screenExact} ${item.summary} ${item.badge} ${item.specs.join(' ')}`.toLowerCase();
      const matchSearch = !q || hay.includes(q);

      return matchLine && matchChip && matchSize && matchSearch;
    });

    if (countEl) {
      countEl.textContent = `Showing ${visible.length} of ${macbookProducts.length} Apple MacBooks (${selectedLine !== 'All MacBooks' ? selectedLine + ' · ' : ''}2018–2026)`;
    }

    gridEl.innerHTML = visible.map(mac => {
      return `
      <article class="appliance-card tv-card macbook-product-card">
        <figure class="appliance-photo">
          <a class="macbook-spec-toggle" href="macbook-specifications.html?model=${macbookProducts.indexOf(mac)}" target="_blank" rel="noopener" aria-label="Open specifications for ${safe(mac.model)} in a new tab">
            <div class="appliance-image">
              <img src="${safe(mac.photo)}" alt="${safe(mac.model)}" loading="lazy" decoding="async" onerror="this.remove()">
            </div>
          </a>
        </figure>
        <div class="appliance-card-content">
          <h3>${safe(mac.model)}</h3>
          <p class="appliance-summary">${safe(mac.summary)}</p>
          <a class="tv-order-button product-spec-button" href="macbook-specifications.html?model=${macbookProducts.indexOf(mac)}" target="_blank" rel="noopener">ORDER NOW</a>
        </div>
      </article>`;
    }).join('');

    gridEl.hidden = visible.length === 0;
    let empty = document.getElementById('no-computer-results');
    if (!empty) {
      empty = document.createElement('p');
      empty.className = 'appliance-empty';
      empty.id = 'no-computer-results';
      empty.textContent = 'No MacBook models match your filters or search. Try another category, chip family or screen size.';
      gridEl.after(empty);
    }
    empty.hidden = visible.length > 0;
  }

  // Initial render of filters
  if (lineFilters && chipFilters && sizeFilters) {
    renderFilterGroup(lineFilters, lines, 'line', selectedLine);
    renderFilterGroup(chipFilters, chips, 'chip', selectedChip);
    renderFilterGroup(sizeFilters, sizes, 'size', selectedSize);

    lineFilters.addEventListener('click', event => {
      const btn = event.target.closest('[data-line]');
      if (!btn) return;
      selectedLine = btn.dataset.line;
      renderFilterGroup(lineFilters, lines, 'line', selectedLine);
      render();
    });

    chipFilters.addEventListener('click', event => {
      const btn = event.target.closest('[data-chip]');
      if (!btn) return;
      selectedChip = btn.dataset.chip;
      renderFilterGroup(chipFilters, chips, 'chip', selectedChip);
      render();
    });

    sizeFilters.addEventListener('click', event => {
      const btn = event.target.closest('[data-size]');
      if (!btn) return;
      selectedSize = btn.dataset.size;
      renderFilterGroup(sizeFilters, sizes, 'size', selectedSize);
      render();
    });

    if (searchInput) {
      const initialQuery = typeof URLSearchParams === 'function' && typeof location !== 'undefined' ? (new URLSearchParams(location.search).get('q') || '').trim() : '';
      if (initialQuery && (!location.hash || location.hash === '#macbook-catalog')) {
        searchInput.value = initialQuery;
      }
      searchInput.addEventListener('input', render);
    }

      render();
    }
  }

  // Each generation is listed as its own model with its own published configuration options.
  const surfaceProducts = [
    {family:'Surface Pro',model:'Surface Pro 3',photo:'assets/computers/surface/surface-pro-11.jpg',summary:'12-inch detachable 2-in-1 with 3:2 ClearType display.',specs:['Display: 12-inch, 2160 × 1440','Processor: 4th Gen Intel Core i3, i5 or i7','Memory/storage: 4GB with 64/128GB; 8GB with 256/512GB','Graphics: Intel HD Graphics, varies by processor','Ports: USB 3.0, Mini DisplayPort, microSD']},
    {family:'Surface Pro',model:'Surface Pro 4',photo:'assets/computers/surface/surface-pro-11.jpg',summary:'12.3-inch PixelSense detachable with a higher-resolution screen.',specs:['Display: 12.3-inch, 2736 × 1824','Processor options: Core m3-6Y30; Core i5-6300U; Core i7-6650U (6th Gen)','Memory: 4GB, 8GB or 16GB','Storage: SSD options from 128GB to 1TB','Graphics by processor: HD Graphics 515 (m3), HD Graphics 520 (i5), Iris Graphics 540 (i7)']},
    {family:'Surface Pro',model:'Surface Pro (5th Gen)',photo:'assets/computers/surface/surface-pro-11.jpg',summary:'2017 Surface Pro with 7th Gen Intel processor options.',specs:['Display: 12.3-inch PixelSense, 2736 × 1824','Processor: 7th Gen Intel Core m3, i5 or i7','Memory: 4GB, 8GB or 16GB','Storage: SSD options from 128GB to 1TB','Graphics: Intel HD 615 or Iris Plus 640, by CPU']},
    {family:'Surface Pro',model:'Surface Pro 6',photo:'assets/computers/surface/surface-pro-11.jpg',summary:'12.3-inch 2-in-1 updated with 8th Gen Intel quad-core processors.',specs:['Display: 12.3-inch PixelSense, 2736 × 1824','Processor: 8th Gen Intel Core i5 or i7','Memory: 8GB or 16GB','Storage: SSD options from 128GB to 1TB','Graphics: Intel UHD 620 (i5) or Iris Plus 640 (i7)']},
    {family:'Surface Pro',model:'Surface Pro 7',photo:'assets/computers/surface/surface-pro-11.jpg',summary:'12.3-inch 2-in-1 with USB-C and 10th Gen Intel processors.',specs:['Display: 12.3-inch PixelSense, 2736 × 1824','Processor: 10th Gen Intel Core i3, i5 or i7','Memory: 4GB, 8GB or 16GB','Storage: removable SSD options from 128GB to 1TB','Graphics: Intel UHD (i3) or Iris Plus (i5/i7)']},
    {family:'Surface Pro',model:'Surface Pro 7+',photo:'assets/computers/surface/surface-pro-11.jpg',summary:'Business refresh with 11th Gen Intel and a removable SSD.',specs:['Display: 12.3-inch PixelSense, 2736 × 1824','Processor: 11th Gen Intel Core i3, i5 or i7','Memory: 8GB, 16GB or 32GB','Storage: removable SSD options from 128GB to 1TB','Graphics: Intel UHD (i3) or Iris Xe (i5/i7)']},
    {family:'Surface Pro',model:'Surface Pro 8',photo:'assets/computers/surface/surface-pro-11.jpg',summary:'Redesigned 13-inch Pro with thinner bezels and a 120Hz display.',specs:['Display: 13-inch PixelSense Flow, 2880 × 1920, up to 120Hz','Processor: 11th Gen Intel Core i5 or i7','Memory: 8GB, 16GB or 32GB','Storage: removable SSD options from 128GB to 1TB','Graphics: Intel Iris Xe']},
    {family:'Surface Pro',model:'Surface Pro 9',photo:'assets/computers/surface/surface-pro-11.jpg',summary:'13-inch Pro offered in Intel and 5G ARM versions.',specs:['Display: 13-inch PixelSense Flow, 2880 × 1920, up to 120Hz','Processor: Intel Core i5-1235U/i7-1255U; 5G version uses Microsoft SQ3','Memory: 8/16/32GB (Intel); 8/16GB (SQ3)','Storage: removable SSD options from 128GB to 1TB','Graphics: Intel Iris Xe or Qualcomm Adreno, by version']},
    {family:'Surface Pro',model:'Surface Pro 10 for Business',photo:'assets/computers/surface/surface-pro-11.jpg',summary:'Commercial 13-inch Pro with Intel Core Ultra processors.',specs:['Display: 13-inch PixelSense Flow, 2880 × 1920, up to 120Hz','Processor: Intel Core Ultra 5 135U or Core Ultra 7 165U','Memory: 8GB, 16GB or 32GB','Storage: removable SSD options from 256GB to 1TB','Graphics: Intel Graphics']},
    {family:'Surface Pro',model:'Surface Pro (11th Edition)',photo:'assets/computers/surface/surface-pro-11.jpg',summary:'13-inch Copilot+ 2-in-1 in Snapdragon and business Intel editions.',specs:['Display: 13-inch PixelSense Flow, 2880 × 1920, up to 120Hz','Processor: Snapdragon X Plus/X Elite; business Intel Core Ultra 5 236V/238V or Ultra 7 266V/268V','Memory: configuration-dependent, up to 32GB','Storage: removable SSD, configuration-dependent','Graphics: Qualcomm Adreno or Intel Arc, by processor']},
    {family:'Surface Laptop',model:'Surface Laptop 2',photo:'assets/computers/surface/surface-laptop-7.jpg',summary:'13.5-inch clamshell with separate Core i5 and i7 configurations.',specs:['Display: 13.5-inch PixelSense, 2256 × 1504','Core i5 configuration: 8th Gen i5-8250U with Intel UHD Graphics 620','Core i7 configuration: 8th Gen i7-8650U with Intel UHD Graphics 620','Memory options: 8GB or 16GB','Storage options: 128GB, 256GB, 512GB or 1TB SSD']},
    {family:'Surface Laptop',model:'Surface Laptop 3',photo:'assets/computers/surface/surface-laptop-7.jpg',summary:'13.5-inch and 15-inch versions with generation-specific Intel or AMD options.',specs:['Display: 13.5-inch (2256 × 1504) or 15-inch (2496 × 1664)','Processor: 10th Gen Intel Core i5/i7 (13.5-inch); AMD Ryzen 5/7 Surface Edition (15-inch consumer)','Memory: 8GB or 16GB','Storage: removable SSD; capacity varies by configuration','Graphics: Intel Iris Plus or Radeon Vega, by version']},
    {family:'Surface Laptop',model:'Surface Laptop 4',photo:'assets/computers/surface/surface-laptop-7.jpg',summary:'13.5-inch and 15-inch models with Intel or AMD Ryzen configurations.',specs:['Display: 13.5-inch (2256 × 1504) or 15-inch (2496 × 1664)','Processor: 11th Gen Intel Core i5/i7 or AMD Ryzen 5/7 Microsoft Surface Edition','Memory: 8GB, 16GB or 32GB, depending on model','Storage: removable SSD options from 256GB to 1TB','Graphics: Intel Iris Xe or AMD Radeon, by version']},
    {family:'Surface Laptop',model:'Surface Laptop 5',photo:'assets/computers/surface/surface-laptop-7.jpg',summary:'13.5-inch or 15-inch premium laptop with 12th Gen Intel processors.',specs:['Display: 13.5-inch (2256 × 1504) or 15-inch (2496 × 1664)','Processor: 12th Gen Intel Core i5 or i7','Memory: 8GB, 16GB or 32GB','Storage: removable SSD options from 256GB to 1TB','Graphics: Intel Iris Xe']},
    {family:'Surface Laptop',model:'Surface Laptop 6 for Business',photo:'assets/computers/surface/surface-laptop-7.jpg',summary:'Business laptop in 13.5-inch and 15-inch sizes with Intel Core Ultra.',specs:['Display: 13.5-inch or 15-inch PixelSense touchscreen','Processor: Intel Core Ultra 5 135H or Core Ultra 7 165H','Memory: 8GB, 16GB or 32GB','Storage: removable SSD, configuration-dependent','Graphics: Intel Arc or Intel Graphics, by CPU']},
    {family:'Surface Laptop',model:'Surface Laptop (7th Edition)',photo:'assets/computers/surface/surface-laptop-7.jpg',summary:'Copilot+ laptop with Snapdragon X processors in two screen sizes.',specs:['Display: 13.8-inch (2304 × 1536) or 15-inch (2496 × 1664), up to 120Hz','Processor: Snapdragon X Plus or X Elite, configuration-dependent','Memory: 16GB or 32GB','Storage: removable SSD options from 256GB to 1TB','Graphics: Qualcomm Adreno GPU']},
    {family:'Surface Book',model:'Surface Book (1st Gen)',photo:'assets/computers/surface/surface-book-3.jpg',summary:'Original 13.5-inch detachable Surface Book with optional discrete graphics base.',specs:['Display: 13.5-inch PixelSense, 3000 × 2000','Processor: 6th Gen Intel Core i5 or i7','Memory: 8GB or 16GB','Storage: SSD options from 128GB to 1TB','Graphics: Intel HD 520; selected base configurations add NVIDIA GeForce GPU']},
    {family:'Surface Book',model:'Surface Book 2',photo:'assets/computers/surface/surface-book-3.jpg',summary:'13.5-inch or 15-inch detachable laptop with optional NVIDIA graphics.',specs:['Display: 13.5-inch (3000 × 2000) or 15-inch (3240 × 2160)','Processor: 7th Gen dual-core or 8th Gen quad-core Intel Core i5/i7, by SKU','Memory: 8GB or 16GB','Storage: SSD options from 256GB to 1TB','Graphics: Intel HD/UHD or NVIDIA GTX 1050/1060, by model']},
    {family:'Surface Book',model:'Surface Book 2 (13.5", Core i7 8th Gen · 2GB GTX 1050)',photo:'assets/computers/surface/surface-book-3.jpg',summary:'13.5-inch detachable Surface Book 2 powered by an 8th Gen Intel Core i7 processor and dedicated 2GB NVIDIA GeForce GTX 1050 graphics.',specs:['Display: 13.5-inch PixelSense Display, 3000 × 2000 (267 PPI), 3:2 aspect ratio, 1600:1 contrast, 10-point multi-touch G5','Processor: 8th Gen Intel Core i7-8650U quad-core (1.9GHz base, up to 4.2GHz Turbo Boost)','Graphics: NVIDIA GeForce GTX 1050 discrete GPU with 2GB GDDR5 memory (plus Intel UHD Graphics 620 integrated)','Memory: 8GB or 16GB 1866MHz LPDDR3 RAM','Storage: 256GB, 512GB or 1TB PCIe NVMe SSD','Ports: 2 × USB-A 3.1 Gen 1, 1 × USB-C (USB Power Delivery & DisplayPort), 3.5mm headphone jack, 2 × Surface Connect ports, full-size SDXC card reader','Cameras & audio: Windows Hello face authentication, 5.0MP front (1080p), 8.0MP rear autofocus (1080p), dual mics, front-facing stereo speakers with Dolby Audio','Wireless & OS: Wi-Fi 802.11a/b/g/n/ac, Bluetooth 4.1 · Windows 10 Pro (eligible for Windows 11 upgrade)','Battery & dimensions: Up to 17 hours video playback · 312 × 232 × 15–23mm · starting at 1.64kg (3.62 lbs) with base']},
    {family:'Surface Book',model:'Surface Book 3',photo:'assets/computers/surface/surface-book-3.jpg',summary:'13.5-inch or 15-inch detachable with 10th Gen Intel and NVIDIA graphics options.',specs:['Display: 13.5-inch (3000 × 2000) or 15-inch (3240 × 2160)','Processor: 10th Gen Intel Core i5-1035G7 or Core i7-1065G7','Memory: 8GB, 16GB or 32GB','Storage: 256GB, 512GB or 1TB SSD; selected 15-inch up to 2TB','Graphics: Iris Plus; optional GTX 1650/1660 Ti or Quadro RTX 3000, by SKU']},
    {family:'Surface Book',model:'Surface Book 3 (13.5", Core i7 10th Gen · 4GB GTX 1650)',photo:'assets/computers/surface/surface-book-3.jpg',summary:'13.5-inch detachable Surface Book 3 with 10th Gen Intel Core i7-1065G7 and 4GB NVIDIA GeForce GTX 1650 Max-Q graphics.',specs:['Display: 13.5-inch PixelSense Display, 3000 × 2000 (267 PPI), 3:2 aspect ratio, 1600:1 contrast, 10-point multi-touch G5','Processor: 10th Gen Intel Core i7-1065G7 quad-core (1.3GHz base, up to 3.9GHz Turbo Boost)','Graphics: NVIDIA GeForce GTX 1650 with Max-Q Design, 4GB GDDR5 dedicated memory (plus Intel Iris Plus integrated)','Memory: 16GB or 32GB 3733MHz LPDDR4x RAM','Storage: 256GB, 512GB or 1TB removable PCIe SSD (select commercial editions up to 2TB)','Ports: 2 × USB-A 3.1 Gen 2, 1 × USB-C 3.1 Gen 2 (USB Power Delivery 3.0), 3.5mm headphone jack, 2 × Surface Connect ports, full-size SDXC card reader','Cameras & audio: Windows Hello face authentication, 5.0MP front (1080p), 8.0MP rear autofocus (1080p), dual far-field studio mics, stereo speakers with Dolby Atmos','Wireless & OS: Wi-Fi 6 (802.11ax), Bluetooth 5.0, TPM 2.0 · Windows 10 Pro (upgradeable to Windows 11)','Battery & dimensions: Up to 15.5 hours typical device usage · 312 × 232 × 15–23mm · approx. 1.64kg (3.62 lbs) with base']},
    {family:'Surface Book',model:'Surface Book 3 (15", Core i7 10th Gen · 6GB GTX 1660 Ti)',photo:'assets/computers/surface/surface-book-3.jpg',summary:'15-inch detachable Surface Book 3 pairing a 10th Gen Intel Core i7-1065G7 with 6GB NVIDIA GeForce GTX 1660 Ti Max-Q graphics.',specs:['Display: 15-inch PixelSense Display, 3240 × 2160 (260 PPI), 3:2 aspect ratio, 1600:1 contrast, 10-point multi-touch G5','Processor: 10th Gen Intel Core i7-1065G7 quad-core (1.3GHz base, up to 3.9GHz Turbo Boost)','Graphics: NVIDIA GeForce GTX 1660 Ti with Max-Q Design, 6GB GDDR6 dedicated memory (plus Intel Iris Plus G7 integrated)','Memory: 16GB or 32GB 3733MHz LPDDR4x RAM','Storage: 256GB, 512GB, 1TB or 2TB removable PCIe SSD','Ports: 2 × USB-A 3.1 Gen 2, 1 × USB-C 3.1 Gen 2 (USB Power Delivery 3.0), 3.5mm headphone jack, 2 × Surface Connect ports, full-size SDXC card reader','Cameras & audio: Windows Hello face authentication, 5.0MP front (1080p), 8.0MP rear autofocus (1080p), dual far-field studio mics, stereo speakers with Dolby Atmos','Wireless & OS: Wi-Fi 6 (802.11ax), Bluetooth 5.0, built-in Xbox Wireless, TPM 2.0 · Windows 10 Pro (upgradeable to Windows 11)','Battery & dimensions: Up to 17.5 hours typical device usage · 343 × 251 × 15–23mm · approx. 1.91kg (4.20 lbs) with base']},
    {family:'Surface Laptop Studio',model:'Surface Laptop Studio (1st Gen)',photo:'assets/computers/surface/surface-laptop-studio-1.jpg',summary:'14.4-inch convertible creative laptop with 11th Gen Intel Core and optional NVIDIA graphics.',specs:['Display: 14.4-inch PixelSense Flow touchscreen, 2400 × 1600, up to 120Hz','Processor options: 11th Gen Intel Core i5-11300H or Core i7-11370H','Graphics: Intel Iris Xe (i5); GeForce RTX 3050 Ti 4GB or RTX A2000 4GB (i7 business models)','Memory: 16GB or 32GB LPDDR4x','Storage: removable SSD options from 256GB to 2TB','Connectivity: Wi-Fi 6, Bluetooth 5.1; 2 × Thunderbolt 4 USB-C, USB-A, headphone jack, Surface Connect','Battery/weight: up to 19 hours (Iris Xe) or 18 hours (NVIDIA); approx. 1.74–1.82kg']},
    {family:'Surface Laptop Studio',model:'Surface Laptop Studio 2',photo:'assets/computers/surface/surface-laptop-studio-2.png',summary:'14.4-inch 120Hz creative laptop with 13th Gen Intel Core and RTX graphics options.',specs:['Display: 14.4-inch HDR PixelSense Flow touchscreen, 2400 × 1600, up to 120Hz','Processor: 13th Gen Intel Core i7-13700H (consumer) or Core i7-13800H (commercial)','Graphics options: Intel Iris Xe; GeForce RTX 4050 6GB; RTX 4060 8GB; RTX 2000 Ada 8GB','Memory: 16GB, 32GB or 64GB LPDDR5x','Storage: removable Gen 4 SSD options, 512GB, 1TB or 2TB','Connectivity: Wi-Fi 6E, Bluetooth 5.3; 2 × USB-C/USB4/Thunderbolt 4, USB-A, microSDXC, headphone jack, Surface Connect','Battery/weight: up to 19 hours (Iris Xe) or up to 18 hours (NVIDIA); approx. 1.89–1.98kg']},
    {family:'Surface Studio',model:'Surface Studio (1st Gen)',photo:'assets/computers/surface/surface-studio-2-plus.jpg',summary:'28-inch adjustable all-in-one touchscreen desktop for creative work.',specs:['Display: 28-inch PixelSense, 4500 × 3000','Processor: 6th Gen Intel Core i5 or i7','Memory: 8GB, 16GB or 32GB','Storage: hybrid drive options vary by configuration','Graphics: NVIDIA GeForce GTX 965M or GTX 980M, by configuration']},
    {family:'Surface Studio',model:'Surface Studio 2',photo:'assets/computers/surface/surface-studio-2-plus.jpg',summary:'28-inch adjustable all-in-one with upgraded display and graphics.',specs:['Display: 28-inch PixelSense, 4500 × 3000, 10-point multitouch','Processor: 7th Gen Intel Core i7-7820HQ','Memory: 16GB or 32GB','Storage: 1TB or 2TB SSD','Graphics: NVIDIA GeForce GTX 1060 6GB or GTX 1070 8GB']},
    {family:'Surface Studio',model:'Surface Studio 2+',photo:'assets/computers/surface/surface-studio-2-plus.jpg',summary:'28-inch all-in-one updated with 11th Gen Intel and RTX graphics.',specs:['Display: 28-inch PixelSense, 4500 × 3000, 10-point multitouch','Processor: 11th Gen Intel Core i7-11370H','Memory: 32GB','Storage: 1TB SSD','Graphics: NVIDIA GeForce RTX 3060 Laptop GPU, 6GB']},
  ];
  const surfacePhotoOverrides = new Map([["Surface Pro 3","assets/product-gallery/surface-surface-pro-3/angle-02.avif"],["Surface Pro 4","assets/product-gallery/surface-surface-pro-4/angle-02.jpg"],["Surface Pro (5th Gen)","assets/product-gallery/surface-surface-pro-5th-gen/angle-02.jpg"],["Surface Pro 6","assets/product-gallery/surface-surface-pro-6/angle-02.jpg"],["Surface Pro 7","assets/product-gallery/surface-surface-pro-7/angle-02.webp"],["Surface Pro 7+","assets/product-gallery/surface-surface-pro-7-plus/angle-03.jpg"],["Surface Pro 8","assets/product-gallery/surface-surface-pro-8/angle-02.jpg"],["Surface Pro 9","assets/product-gallery/surface-surface-pro-9/angle-02.jpg"],["Surface Pro 10 for Business","assets/product-gallery/surface-surface-pro-10-for-business/angle-02.webp"],["Surface Pro (11th Edition)","assets/product-gallery/surface-surface-pro-11th-edition/angle-03.avif"],["Surface Laptop 2","assets/product-gallery/surface-surface-laptop-2/angle-02.png"],["Surface Laptop 3","assets/product-gallery/surface-surface-laptop-3/angle-02.jpg"],["Surface Laptop 4","assets/product-gallery/surface-surface-laptop-4/angle-02.avif"],["Surface Laptop 5","assets/product-gallery/surface-surface-laptop-5/angle-03.jpg"],["Surface Laptop 6 for Business","assets/product-gallery/surface-surface-laptop-6-for-business/angle-02.jpg"],["Surface Laptop (7th Edition)","assets/product-gallery/surface-surface-laptop-7th-edition/angle-02.png"],["Surface Book (1st Gen)","assets/product-gallery/surface-surface-book-1st-gen/angle-04.jpg"],["Surface Book 2","assets/product-gallery/surface-surface-book-2/normal-product-photo.jpg"],["Surface Book 2 (13.5\", Core i7 8th Gen · 2GB GTX 1050)","assets/product-gallery/surface-surface-book-2-13-5-core-i7-8th-gen-2gb-gtx-1050/angle-03.jpg"],["Surface Book 3","assets/product-gallery/surface-surface-book-3/angle-02.jpg"],["Surface Book 3 (13.5\", Core i7 10th Gen · 4GB GTX 1650)","assets/product-gallery/surface-surface-book-3-13-5-core-i7-10th-gen-4gb-gtx-1650/angle-02.jpg"],["Surface Book 3 (15\", Core i7 10th Gen · 6GB GTX 1660 Ti)","assets/product-gallery/surface-surface-book-3-15-core-i7-10th-gen-6gb-gtx-1660-ti/angle-02.jpg"],["Surface Laptop Studio (1st Gen)","assets/product-gallery/surface-surface-laptop-studio-1st-gen/angle-02.jpg"],["Surface Laptop Studio 2","assets/product-gallery/surface-surface-laptop-studio-2/angle-02.jpg"],["Surface Studio (1st Gen)","assets/product-gallery/surface-surface-studio-1st-gen/angle-02.webp"],["Surface Studio 2","assets/product-gallery/surface-surface-studio-2/angle-02.jpg"],["Surface Studio 2+","assets/product-gallery/surface-surface-studio-2-plus/angle-03.jpg"]]);
  surfaceProducts.forEach(product => { const photo = surfacePhotoOverrides.get(product.model); if (photo) product.photo = photo; });
  window.GMAX_PRODUCT_DATA.surface = { products: surfaceProducts };
  const surfaceGrid = document.getElementById('surface-grid');
  const surfaceSearch = document.getElementById('surface-search');
  const surfaceFilters = document.getElementById('surface-family-filters');
  const surfaceCount = document.getElementById('surface-count');

  if (surfaceGrid && surfaceFilters) {
    const surfaceFamilies = ['All Surface devices', ...new Set(surfaceProducts.map(item => item.family))];
    let selectedSurfaceFamily = 'All Surface devices';

    function renderSurfaceFilters() {
      surfaceFilters.innerHTML = surfaceFamilies.map(family => {
        const isActive = selectedSurfaceFamily === family;
        const active = isActive ? ' active' : '';
        return `<button type="button" class="appliance-filter${active}" data-surface-family="${safe(family)}" aria-pressed="${isActive}">${safe(family)}</button>`;
      }).join('');
    }

    function renderSurface() {
      const query = (surfaceSearch ? surfaceSearch.value : '').trim().toLowerCase();
      const visible = surfaceProducts.filter(item => {
        const haystack = `${item.family} ${item.model} ${item.summary} ${item.specs.join(' ')}`.toLowerCase();
        return (selectedSurfaceFamily === 'All Surface devices' || item.family === selectedSurfaceFamily) && (!query || haystack.includes(query));
      });
      if (surfaceCount) surfaceCount.textContent = `Showing ${visible.length} of ${surfaceProducts.length} Microsoft Surface models`;
      surfaceGrid.innerHTML = visible.map(item => {
        const configOptions = item.specs.filter(spec => /^(?:Processor|Graphics|Core i\d)/i.test(spec));
        const detailQuery = new URLSearchParams({ family: item.family, model: item.model, photo: item.photo, summary: item.summary, specs: JSON.stringify(item.specs), orderOptions: configOptions.join('|') });
        const detailsUrl = `surface-details.html?${detailQuery.toString()}`;
        const summary = item.specs.slice(0, 3).join(' · ');
        return `<article class="appliance-card surface-machine-card">
          <a class="appliance-photo surface-photo-link" href="${detailsUrl}" aria-label="View ${safe(item.model)} specifications"><div class="appliance-image"><img src="${safe(item.photo)}" alt="Microsoft ${safe(item.model)}" loading="lazy" decoding="async"></div></a>
          <div class="appliance-card-content">
            <div class="appliance-brand-line"><span>Microsoft</span><small>${safe(item.family)}</small></div>
            <h3>${safe(item.model)}</h3>
            <p class="appliance-summary">${safe(summary)}</p>
            <a class="tv-order-button product-spec-button catalog-centered-button" href="${detailsUrl}">ORDER NOW</a>
          </div>
        </article>`;
      }).join('');
      let empty = document.getElementById('no-surface-results');
      if (!empty) {
        empty = document.createElement('p');
        empty.className = 'appliance-empty';
        empty.id = 'no-surface-results';
        empty.textContent = 'No Surface models match your search. Try another model name.';
        surfaceGrid.after(empty);
      }
      surfaceGrid.hidden = visible.length === 0;
      empty.hidden = visible.length > 0;
    }

    renderSurfaceFilters();
    surfaceFilters.addEventListener('click', event => {
      const button = event.target.closest('[data-surface-family]');
      if (!button) return;
      selectedSurfaceFamily = button.dataset.surfaceFamily;
      renderSurfaceFilters();
      renderSurface();
    });
    if (surfaceSearch) {
      const initialQuery = typeof URLSearchParams === 'function' && typeof location !== 'undefined' ? (new URLSearchParams(location.search).get('q') || '').trim() : '';
      if (initialQuery && location.hash === '#surface-catalog') {
        surfaceSearch.value = initialQuery;
      }
      surfaceSearch.addEventListener('input', renderSurface);
    }
    renderSurface();
  }

  const gamingProducts = [
    {
      brand: 'Alienware', model: 'Alienware m15 R6', gpu: 'RTX 3070', photo: 'assets/computers/gaming/alienware-m15-r6.jpg',
      specs: [
        ['Processor', '11th Gen Intel Core i7-11800H, 8 cores / 16 threads (other CPU options varied by SKU)'],
        ['Operating system', 'Windows 11 Home or Pro; originally shipped with Windows 10 options'],
        ['Graphics', 'NVIDIA GeForce RTX 3070 Laptop GPU · 8GB GDDR6'],
        ['Display', '15.6-inch FHD (1920 × 1080), 165Hz, anti-glare, 300 nits, 100% sRGB (other panel options varied by SKU)'],
        ['Memory', '16GB DDR4-3200 (2 × 8GB); upgrade configurations vary'],
        ['Storage', '1TB NVMe SSD; m15 R6 supports M.2 SSD storage'],
        ['Wireless', 'Wi-Fi 6 (802.11ax), Bluetooth'],
        ['Ports', 'Thunderbolt 4, USB-C, 3 × USB-A, HDMI 2.1, Mini DisplayPort, Ethernet, headset jack'],
        ['Battery and size', '56Wh or 86Wh battery, depending on configuration · approximately 2.42kg · 15.6-inch chassis']
      ]
    },
    {
      brand: 'Alienware', model: 'Alienware 16 Aurora (AC16250)', gpu: 'RTX 5050', photo: 'assets/computers/gaming/alienware.png',
      specs: [
        ['Processor', 'Intel Core 7 240H · 10 cores · up to 5.2GHz'],
        ['Operating system', 'Windows 11 Home'],
        ['Graphics', 'NVIDIA GeForce RTX 5050 Laptop GPU · 8GB GDDR7'],
        ['Display', '16-inch WQXGA (2560 × 1600), 120Hz, 300 nits, 100% sRGB, ComfortView Plus'],
        ['Memory', '16GB DDR5-5600 (2 × 8GB); selected configurations offer 32GB'],
        ['Storage', '512GB or 1TB PCIe Gen 4 NVMe SSD'],
        ['Wireless', 'MediaTek Wi-Fi 7, 2 × 2 MU-MIMO, Bluetooth'],
        ['Ports', '2 × USB-A, 2 × USB-C (DisplayPort; one with Power Delivery), HDMI 2.1, Gigabit Ethernet, audio jack'],
        ['Battery and size', '96Wh battery · starting weight 2.49kg · 356.98 × 265.43 × 22.70mm']
      ]
    },
    {
      brand: 'Alienware', model: 'Alienware 16 Aurora (AC16250)', gpu: 'RTX 5060', photo: 'assets/computers/gaming/alienware.png',
      specs: [
        ['Processor', 'Intel Core 7 240H · 10 cores · up to 5.2GHz'],
        ['Operating system', 'Windows 11 Home'],
        ['Graphics', 'NVIDIA GeForce RTX 5060 Laptop GPU · 8GB GDDR7'],
        ['Display', '16-inch WQXGA (2560 × 1600), 120Hz, 300 nits, 100% sRGB, ComfortView Plus'],
        ['Memory', '16GB DDR5-5600 (2 × 8GB); selected configurations offer 32GB'],
        ['Storage', '512GB or 1TB PCIe Gen 4 NVMe SSD'],
        ['Wireless', 'MediaTek Wi-Fi 7, 2 × 2 MU-MIMO, Bluetooth'],
        ['Ports', '2 × USB-A, 2 × USB-C (DisplayPort; one with Power Delivery), HDMI 2.1, Gigabit Ethernet, audio jack'],
        ['Battery and size', '96Wh battery · starting weight 2.49kg · 356.98 × 265.43 × 22.70mm']
      ]
    },
    ...[
      { gpu: 'RTX 3050', graphics: '4GB GDDR6 · up to 80W (95W with Dynamic Boost)', photo: 'assets/computers/gaming/asus-rog.jpg' },
      { gpu: 'RTX 3050 Ti', graphics: '4GB GDDR6 · up to 80W (95W with Dynamic Boost)', photo: 'assets/computers/gaming/asus-rog.jpg' },
      { gpu: 'RTX 3060', graphics: '6GB GDDR6 · up to 115W (130W with Dynamic Boost)', photo: 'assets/computers/gaming/asus-rog.jpg' },
      { gpu: 'RTX 3070', graphics: '8GB GDDR6 · up to 115W (130W with Dynamic Boost)', photo: 'assets/computers/gaming/asus-rog.jpg' }
    ].map(({ gpu, graphics, photo }) => ({
      brand: 'ASUS ROG', model: 'ROG Strix G15 (2021, G513)', gpu, photo,
      specs: [
        ['Processor', 'AMD Ryzen 7 4800H / Ryzen 7 5800H / Ryzen 9 5900HX, depending on configuration'],
        ['Operating system', 'Windows 10 Home or Windows 11 Home, depending on SKU'],
        ['Graphics', `NVIDIA GeForce ${gpu} Laptop GPU · ${graphics}`],
        ['Display', '15.6-inch FHD (1920 × 1080), 144Hz or 300Hz; selected configurations offer QHD 165Hz'],
        ['Memory', 'DDR4-3200 SO-DIMM · up to 32GB · two memory slots'],
        ['Storage', '512GB or 1TB PCIe Gen 3 NVMe SSD · two M.2 slots'],
        ['Wireless', 'Dual-band Wi-Fi 6, Bluetooth 5.1'],
        ['Ports', 'USB-C 3.2 Gen 2 (DisplayPort/Power Delivery/G-SYNC), 3 × USB-A, HDMI 2.0b, Gigabit Ethernet, 3.5mm audio'],
        ['Battery and size', '56Wh or 90Wh battery, depending on SKU · approximately 2.1–2.3kg']
      ]
    })),
    ...[
      { gpu: 'RTX 4060', graphics: '8GB GDDR6 · up to 140W', photo: 'assets/computers/gaming/asus-rog.jpg' },
      { gpu: 'RTX 4070', graphics: '8GB GDDR6 · up to 140W', photo: 'assets/computers/gaming/asus-rog.jpg' }
    ].map(({ gpu, graphics, photo }) => ({
      brand: 'ASUS ROG', model: 'ROG Strix G16 (2023, G614)', gpu, photo,
      specs: [
        ['Processor', '13th Gen Intel Core i7-13650HX or Core i9-13980HX, depending on SKU'],
        ['Operating system', 'Windows 11 Home or Pro, depending on SKU'],
        ['Graphics', `NVIDIA GeForce ${gpu} Laptop GPU · ${graphics}`],
        ['Display', '16-inch 16:10 ROG Nebula IPS display · up to QHD+ (2560 × 1600), 240Hz, 3ms, 100% DCI-P3'],
        ['Memory', 'DDR5-4800 SO-DIMM · up to 32GB · dual-channel, two slots'],
        ['Storage', 'PCIe Gen 4 NVMe M.2 SSD · configurations up to 2TB · two M.2 slots'],
        ['Wireless', 'Tri-band Wi-Fi 6E, Bluetooth 5.2'],
        ['Ports', 'USB-C with DisplayPort/Power Delivery, USB-C, USB-A, HDMI 2.1, 2.5Gb Ethernet, 3.5mm audio'],
        ['Battery and size', '90Wh battery · approximately 2.5kg · 16-inch chassis']
      ]
    })),
    ...[
      { gpu: 'RTX 4080', graphics: '12GB GDDR6 · up to 175W', photo: 'assets/computers/gaming/asus-rog.jpg' },
      { gpu: 'RTX 4090', graphics: '16GB GDDR6 · up to 175W', photo: 'assets/computers/gaming/asus-rog.jpg' }
    ].map(({ gpu, graphics, photo }) => ({
      brand: 'ASUS ROG', model: 'ROG Strix SCAR 16 (2024, G634)', gpu, photo,
      specs: [
        ['Processor', 'Intel Core i9-14900HX · 24 cores / 32 threads'],
        ['Operating system', 'Windows 11 Pro'],
        ['Graphics', `NVIDIA GeForce ${gpu} Laptop GPU · ${graphics}`],
        ['Display', '16-inch 2.5K (2560 × 1600) Mini LED Nebula HDR, 240Hz, 3ms, G-SYNC, 100% DCI-P3'],
        ['Memory', 'DDR5 SO-DIMM · up to 64GB · dual-channel, two slots'],
        ['Storage', '1TB PCIe Gen 4 NVMe M.2 SSD · two M.2 slots'],
        ['Wireless', 'Tri-band Wi-Fi 6E, Bluetooth 5.3'],
        ['Ports', 'Thunderbolt 4, USB-C with DisplayPort/Power Delivery, 2 × USB-A, 2.5Gb Ethernet, HDMI 2.1, 3.5mm audio'],
        ['Battery and size', '90Wh battery · 330W adapter · approximately 2.65kg']
      ]
    })),
    {
      brand: 'ASUS ROG', model: 'ROG Strix G16 (2026, G615)', gpu: 'RTX 5070', photo: 'assets/computers/gaming/asus-rog-strix-g16-2026.png',
      specs: [
        ['Processor', 'Intel Core Ultra 9 290HX Plus · 24 cores / 24 threads · integrated AI Boost NPU'],
        ['Operating system', 'Windows 11 Home'],
        ['Graphics', 'NVIDIA GeForce RTX 5070 Laptop GPU · 8GB GDDR7 · up to 115W'],
        ['Display', '16-inch 2.5K (2560 × 1600) 16:10 IPS, 300Hz maximum, 3ms, 100% DCI-P3'],
        ['Memory', 'DDR5 SO-DIMM; capacity and speed depend on regional configuration'],
        ['Storage', 'PCIe NVMe M.2 SSD; capacity depends on regional configuration'],
        ['Wireless', 'Wi-Fi 7 and Bluetooth, depending on regional SKU'],
        ['Ports', 'USB-C / USB4, USB-A, HDMI 2.1, Ethernet, 3.5mm audio; port configuration varies by region'],
        ['Battery and size', 'Gaming-laptop chassis; exact battery and weight vary by configuration']
      ]
    },
    {
      brand: 'ASUS ROG', model: 'ROG Strix G16 (2025 AMD, G614)', gpu: 'RTX 5070 Ti', photo: 'assets/computers/gaming/asus-rog.jpg',
      specs: [
        ['Processor', 'Up to AMD Ryzen 9 9955HX3D · 16 cores / 32 threads'],
        ['Operating system', 'Windows 11 Home'],
        ['Graphics', 'NVIDIA GeForce RTX 5070 Ti Laptop GPU · 12GB GDDR7 · up to 140W'],
        ['Display', '16-inch 2.5K ROG Nebula, 240Hz, 3ms, 100% DCI-P3, 16:10'],
        ['Memory', 'Up to 32GB DDR5-5600'],
        ['Storage', 'PCIe Gen 4 SSD up to 2TB; one slot supports a PCIe Gen 5 drive'],
        ['Wireless', 'Wi-Fi 6E'],
        ['Ports', '2 × USB-C / USB4, 2 × USB-A, HDMI 2.1, Gigabit Ethernet, 3.5mm audio'],
        ['Battery and size', '90Wh battery · approximately 2.5kg']
      ]
    },
    {
      brand: 'ASUS ROG', model: 'ROG Strix SCAR 16 (2025, G635)', gpu: 'RTX 5090', photo: 'assets/computers/gaming/asus-rog-strix-scar16-2025.jpg',
      specs: [
        ['Processor', 'Intel Core Ultra 9 275HX · 24 cores / 24 threads'],
        ['Operating system', 'Windows 11 Home or Pro, depending on SKU'],
        ['Graphics', 'NVIDIA GeForce RTX 5090 Laptop GPU · 24GB GDDR7 · up to 175W'],
        ['Display', '16-inch 2.5K (2560 × 1600) 16:10 display, 240Hz, 3ms, 100% DCI-P3; Mini LED on select configurations'],
        ['Memory', 'DDR5-5600 SO-DIMM · 32GB standard on selected SKU · up to 64GB'],
        ['Storage', '1TB or 2TB PCIe Gen 4 NVMe M.2 SSD, depending on SKU'],
        ['Wireless', 'Tri-band Wi-Fi 7, Bluetooth 5.4'],
        ['Ports', 'USB-C / Thunderbolt, USB-A, HDMI 2.1, Ethernet, 3.5mm audio'],
        ['Battery and size', '90Wh battery · 380W adapter · approximately 2.8kg']
      ]
    }
  ];
  // Manufacturer-specific laptop SKUs. Each variant stores its own specification sheet.
  function addGamingFamily({ brand, model, photo, variants }) {
    variants.forEach(variant => gamingProducts.push({
      brand, model, gpu: variant.gpu, photo,
      specs: [
        ['Exact SKU', variant.sku],
        ['Processor', variant.cpu],
        ['Operating system', variant.os || 'Windows 11 Home (regional SKU may vary)'],
        ['Graphics', variant.graphics],
        ['Display', variant.display],
        ['Memory', variant.memory],
        ['Storage', variant.storage],
        ['Wireless', variant.wireless],
        ['Ports', variant.ports],
        ['Camera, audio and keyboard', variant.extras],
        ['Power and chassis', variant.power]
      ]
    }));
  }

  addGamingFamily({
    brand: 'ASUS TUF', model: 'TUF Gaming A15 (FA507, 2023)', photo: 'assets/computers/gaming/asus-tuf.jpg',
    variants: [
      { gpu: 'RTX 4050', sku: 'FA507NUR', cpu: 'AMD Ryzen 7 7435HS, 8 cores / 16 threads, up to 4.5GHz', graphics: 'GeForce RTX 4050 Laptop GPU · 6GB GDDR6 · up to 140W (115W + 25W Dynamic Boost)', display: '15.6-inch FHD IPS, 144Hz, 100% sRGB, G-SYNC', memory: '16GB DDR5-4800 SO-DIMM; up to 64GB', storage: '512GB PCIe 4.0 NVMe M.2 SSD; two M.2 slots', wireless: 'Wi-Fi 6, Bluetooth (version varies by regional SKU)', ports: 'HDMI 2.1, 2 USB-A, 2 USB-C (DisplayPort; one supports PD), RJ45, 3.5mm audio', extras: '720p camera, Dolby Atmos, two speakers, one-zone RGB backlit keyboard', power: '90Wh battery; 200W adapter; 2.2kg class' },
      { gpu: 'RTX 4060', sku: 'FA507NVR', cpu: 'AMD Ryzen 7 7435HS, 8 cores / 16 threads, up to 4.5GHz', graphics: 'GeForce RTX 4060 Laptop GPU · 8GB GDDR6 · up to 140W (115W + 25W Dynamic Boost)', display: '15.6-inch FHD IPS, 144Hz, 100% sRGB, G-SYNC', memory: '16GB DDR5-4800 SO-DIMM; up to 64GB', storage: '512GB PCIe 4.0 NVMe M.2 SSD; two M.2 slots', wireless: 'Wi-Fi 6, Bluetooth (version varies by regional SKU)', ports: 'HDMI 2.1, 2 USB-A, 2 USB-C (DisplayPort; one supports PD), RJ45, 3.5mm audio', extras: '720p camera, Dolby Atmos, two speakers, one-zone RGB backlit keyboard', power: '90Wh battery; 200W adapter; 2.2kg class' }
    ]
  });
  addGamingFamily({
    brand: 'ASUS TUF', model: 'TUF Gaming A15 (FA507, 2024)', photo: 'assets/computers/gaming/asus-tuf.jpg',
    variants: [{ gpu: 'RTX 4070', sku: 'FA507UI', cpu: 'AMD Ryzen 9 8945H, 8 cores / 16 threads, up to 5.2GHz', graphics: 'GeForce RTX 4070 Laptop GPU · 8GB GDDR6 · up to 140W (115W + 25W Dynamic Boost)', display: '15.6-inch QHD (2560 × 1440) IPS, 165Hz, 100% DCI-P3, G-SYNC, MUX Switch, Advanced Optimus', memory: '16GB DDR5-5600 (2 × 8GB); up to 32GB', storage: '1TB PCIe 4.0 NVMe M.2 SSD; second M.2 slot available', wireless: 'Wi-Fi 6E, Bluetooth 5.3', ports: 'USB4 Type-C, USB-C 3.2 Gen 2, 2 USB-A, HDMI 2.1, RJ45, 3.5mm audio', extras: '720p camera, Dolby Atmos, two speakers, RGB backlit keyboard', power: '90Wh battery; 240W adapter; 2.2kg class' }]
  });
  addGamingFamily({
    brand: 'ASUS TUF', model: 'TUF Gaming F15 (FX507, 2023)', photo: 'assets/computers/gaming/asus-tuf-f15-fx507.jpg',
    variants: [
      { gpu: 'RTX 4050', sku: 'FX507VU', cpu: '13th Gen Intel Core i7-13620H, 10 cores / 16 threads, up to 4.9GHz', graphics: 'GeForce RTX 4050 Laptop GPU · 6GB GDDR6 · up to 140W', display: '15.6-inch FHD IPS, 144Hz, G-SYNC, MUX Switch, Advanced Optimus', memory: '16GB DDR5-4800; two SO-DIMM slots, up to 64GB', storage: '512GB PCIe 4.0 NVMe M.2 SSD; two M.2 slots', wireless: 'Wi-Fi 6, Bluetooth 5.1/5.2 by SKU', ports: 'Thunderbolt 4, USB-C 3.2 Gen 2, 2 USB-A, HDMI 2.1, RJ45, 3.5mm audio', extras: '720p camera, Dolby Atmos, two speakers, one-zone RGB keyboard', power: '90Wh battery; 240W adapter; approximately 2.2kg' },
      { gpu: 'RTX 4060', sku: 'FX507VV', cpu: '13th Gen Intel Core i7-13620H, 10 cores / 16 threads, up to 4.9GHz', graphics: 'GeForce RTX 4060 Laptop GPU · 8GB GDDR6 · up to 140W (115W + 25W Dynamic Boost)', display: '15.6-inch FHD IPS, 144Hz, G-SYNC, MUX Switch, Advanced Optimus', memory: '16GB DDR5-4800; two SO-DIMM slots, up to 64GB', storage: '512GB PCIe 4.0 NVMe M.2 SSD; two M.2 slots', wireless: 'Wi-Fi 6, Bluetooth 5.1/5.2 by SKU', ports: 'Thunderbolt 4, USB-C 3.2 Gen 2, 2 USB-A, HDMI 2.1, RJ45, 3.5mm audio', extras: '720p camera, Dolby Atmos, two speakers, one-zone RGB keyboard', power: '90Wh battery; 240W adapter; approximately 2.2kg' },
      { gpu: 'RTX 4070', sku: 'FX507VI', cpu: '13th Gen Intel Core i7-13620H, 10 cores / 16 threads, up to 4.9GHz', graphics: 'GeForce RTX 4070 Laptop GPU · 8GB GDDR6 · up to 140W (115W + 25W Dynamic Boost)', display: '15.6-inch FHD IPS, 144Hz, 100% sRGB, G-SYNC, MUX Switch, Advanced Optimus', memory: '16GB DDR5-4800; two SO-DIMM slots, up to 64GB', storage: '512GB PCIe 4.0 NVMe M.2 SSD; two M.2 slots', wireless: 'Wi-Fi 6, Bluetooth 5.1/5.2 by SKU', ports: 'Thunderbolt 4, USB-C 3.2 Gen 2, 2 USB-A, HDMI 2.1, RJ45, 3.5mm audio', extras: '720p camera, Dolby Atmos, two speakers, one-zone RGB keyboard', power: '90Wh battery; 240W adapter; approximately 2.2kg' }
    ]
  });
  addGamingFamily({
    brand: 'ASUS TUF', model: 'TUF Gaming A16 (FA608, 2025)', photo: 'assets/computers/gaming/asus-tuf-a16-fa608-2025.png',
    variants: [
      { gpu: 'RTX 5050', sku: 'FA608UH', cpu: 'AMD Ryzen 7 260, 8 cores / 16 threads, up to 5.1GHz; XDNA NPU up to 16 TOPS', graphics: 'GeForce RTX 5050 Laptop GPU · 8GB GDDR7 · up to 115W Dynamic Boost', display: '16-inch WUXGA (1920 × 1200) IPS, 165Hz, 3ms, G-SYNC, MUX Switch, Advanced Optimus', memory: '16GB DDR5-5600; 2 SO-DIMM slots; up to 64GB', storage: '1TB PCIe 4.0 NVMe M.2 SSD; two M.2 slots', wireless: 'Wi-Fi 6E, Bluetooth 5.3', ports: 'USB4 Type-C, USB-C 3.2 Gen 2, 2 USB-A, HDMI 2.1, RJ45, 3.5mm audio', extras: '1080p camera, Dolby Atmos, two speakers, RGB backlit keyboard', power: '90Wh battery; 240W adapter; approximately 2.2kg' },
      { gpu: 'RTX 5060', sku: 'FA608UM', cpu: 'AMD Ryzen 7 260, 8 cores / 16 threads, up to 5.1GHz; XDNA NPU up to 16 TOPS', graphics: 'GeForce RTX 5060 Laptop GPU · 8GB GDDR7 · up to 115W Dynamic Boost', display: '16-inch 2.5K (2560 × 1600) IPS, 165Hz, 3ms, G-SYNC, MUX Switch, Advanced Optimus', memory: '16GB DDR5-5600; 2 SO-DIMM slots; up to 64GB', storage: '512GB or 1TB PCIe 4.0 NVMe M.2 SSD; two M.2 slots', wireless: 'Wi-Fi 6E, Bluetooth 5.3', ports: 'USB4 Type-C, USB-C 3.2 Gen 2, 2 USB-A, HDMI 2.1, RJ45, 3.5mm audio', extras: '1080p camera, Dolby Atmos, two speakers, RGB backlit keyboard', power: '90Wh battery; 240W adapter; approximately 2.2kg' },
      { gpu: 'RTX 5070', sku: 'FA608UP', cpu: 'AMD Ryzen 7 260, 8 cores / 16 threads, up to 5.1GHz; XDNA NPU up to 16 TOPS', graphics: 'GeForce RTX 5070 Laptop GPU · 8GB GDDR7 · up to 115W (100W + 15W Dynamic Boost)', display: '16-inch 2.5K (2560 × 1600) IPS, 165Hz, 3ms, G-SYNC, MUX Switch, Advanced Optimus', memory: '16GB DDR5-5600; 2 SO-DIMM slots; up to 64GB', storage: '512GB or 1TB PCIe 4.0 NVMe M.2 SSD; two M.2 slots', wireless: 'Wi-Fi 6E, Bluetooth 5.3', ports: 'USB4 Type-C, USB-C 3.2 Gen 2, 2 USB-A, HDMI 2.1, RJ45, 3.5mm audio', extras: '1080p camera, Dolby Atmos, two speakers, RGB backlit keyboard', power: '90Wh battery; 240W adapter; approximately 2.2kg' }
    ]
  });

  // DOM Elements
  addGamingFamily({
    brand: 'ASUS TUF', model: 'TUF Gaming A15 (FA506NCR, RTX 3050)', photo: 'assets/computers/gaming/asus-tuf-a15-fa506ncr.jpg',
    variants: [{ gpu: 'RTX 3050', sku: 'FA506NCR-HN044W', cpu: 'AMD Ryzen 7 7435HS, 8 cores / 16 threads, up to 4.5GHz', graphics: 'GeForce RTX 3050 Laptop GPU · 4GB GDDR6 · 60W, up to 75W with Dynamic Boost', display: '15.6-inch FHD IPS, 144Hz, 62.5% sRGB, Adaptive-Sync', memory: '16GB DDR5 (manufacturer configuration); two SO-DIMM slots, up to 64GB', storage: '512GB PCIe 4.0 NVMe M.2 SSD; two M.2 slots', wireless: 'Wi-Fi 6, Bluetooth 5.2', ports: 'USB-C with DisplayPort, 3 USB-A, HDMI 2.1, RJ45, 3.5mm audio', extras: '720p camera, two speakers with DTS processing, one-zone RGB keyboard', power: '48Wh battery; 180W adapter; 2.30kg' }]
  });
  addGamingFamily({
    brand: 'ASUS TUF', model: 'TUF Gaming F15 (FX507ZC, RTX 3050)', photo: 'assets/computers/gaming/asus-tuf-f15-fx507.jpg',
    variants: [{ gpu: 'RTX 3050', sku: 'FX507ZC4-HN002W', cpu: '12th Gen Intel Core i7-12700H', graphics: 'GeForce RTX 3050 Laptop GPU · 4GB GDDR6 · up to 95W', display: '15.6-inch FHD IPS, 144Hz', memory: '16GB DDR4-3200 (manufacturer configuration); two SO-DIMM slots', storage: '512GB PCIe 3.0 NVMe M.2 SSD', wireless: 'Wi-Fi 6, Bluetooth', ports: 'USB-C, USB-A, HDMI, RJ45, 3.5mm audio', extras: '720p camera, stereo speakers, RGB backlit keyboard', power: '90Wh battery; adapter rating varies by regional SKU' }]
  });
  addGamingFamily({
    brand: 'Acer', model: 'Nitro V 15 (ANV15-51)', photo: 'assets/computers/gaming/acer-nitro-v-anv15-51.jpg',
    variants: [
      { gpu: 'RTX 3050', sku: 'ANV15-51-532J', cpu: 'Intel Core i5-13420H, 8 cores, up to 4.60GHz', graphics: 'GeForce RTX 3050 Laptop GPU · 6GB GDDR6', display: '15.6-inch FHD IPS, 144Hz', memory: '8GB DDR5; two slots; family supports up to 32GB', storage: '512GB PCIe NVMe SSD', wireless: 'Wi-Fi 6, Gigabit Ethernet, Bluetooth 5.1 or later', ports: 'Thunderbolt 4 USB-C, 3 USB-A, HDMI, RJ45, audio', extras: '720p webcam, stereo speakers with DTS:X Ultra, backlit keyboard', power: '57Wh battery; 135W adapter; 2.11kg' },
      { gpu: 'RTX 4050', sku: 'ANV15-51-73B9', cpu: 'Intel Core i7-13620H, 10 cores, up to 4.9GHz', graphics: 'GeForce RTX 4050 Laptop GPU · 6GB GDDR6', display: '15.6-inch FHD IPS, 144Hz', memory: '16GB DDR5; two slots; up to 32GB', storage: '512GB PCIe NVMe SSD', wireless: 'Wi-Fi 6, Gigabit Ethernet, Bluetooth 5.1 or later', ports: 'Thunderbolt 4 USB-C, 3 USB-A, HDMI, RJ45, audio', extras: '720p webcam, stereo speakers, backlit keyboard', power: 'Battery configuration varies by SKU; 135W adapter; approximately 2.11kg' }
    ]
  });
  addGamingFamily({
    brand: 'Acer', model: 'Nitro 16 AMD (AN16-A91, 2026)', photo: 'assets/computers/gaming/acer-nitro.webp',
    variants: [{ gpu: 'RTX 5070 Ti', sku: 'AN16-A91-R6YF', cpu: 'AMD Ryzen 9 9955HX3D, 16 cores / 32 threads', graphics: 'GeForce RTX 5070 Ti Laptop GPU · 12GB GDDR7 · up to 150W', display: '16-inch WQXGA (2560 × 1600) IPS, 240Hz, 100% DCI-P3, G-SYNC, Advanced Optimus', memory: '32GB DDR5-5600; maximum supported 32GB', storage: '1TB PCIe 4.0 NVMe SSD', wireless: 'Wi-Fi 6E, Bluetooth 5.3; 5 Gigabit Ethernet', ports: '2 USB4, 2 USB-A 3.2 Gen 2, USB-A 2.0, HDMI, RJ45, microSD, audio', extras: 'Microphone, two speakers, 4-zone RGB keyboard', power: '92Wh battery; 330W adapter; 2.40kg' }]
  });
  addGamingFamily({
    brand: 'Acer Predator', model: 'Predator Helios 18 AI (PH18-73, 2025)', photo: 'assets/computers/gaming/acer-predator-helios-18-ai.png',
    variants: [{ gpu: 'RTX 5090', sku: 'PH18-73 series', cpu: 'Up to Intel Core Ultra 9 275HX, 24 cores', graphics: 'GeForce RTX 5090 Laptop GPU · 24GB GDDR7 · up to 175W', display: '18-inch 16:10 Mini LED, up to 4K 120Hz / FHD 240Hz dual-mode, HDR 1000, 100% DCI-P3', memory: 'Up to 192GB DDR5-6400', storage: 'Up to 6TB PCIe Gen 5 NVMe across three M.2 slots', wireless: 'Killer Wi-Fi 7, Bluetooth 5.4, Killer Ethernet', ports: '2 Thunderbolt 5, 3 USB-A, HDMI 2.1, SD reader, RJ45, 3.5mm audio', extras: 'FHD IR webcam, 6-speaker DTS:X Ultra audio, per-key RGB MagKey keyboard', power: '99Wh battery; 400W adapter; approximately 3.2kg' }]
  });
  addGamingFamily({
    brand: 'Lenovo LOQ', model: 'LOQ 15IRX9 (Intel)', photo: 'assets/computers/gaming/lenovo-loq-15irx9.png',
    variants: [
      { gpu: 'RTX 3050', sku: '83DV010DSA', cpu: 'Intel Core i5-13450HX, 10 cores / 16 threads', graphics: 'GeForce RTX 3050 Laptop GPU · 6GB GDDR6 · 95W', display: '15.6-inch FHD IPS, 144Hz, 300 nits, 100% sRGB, G-SYNC', memory: '12GB DDR5-4800 (1 × 12GB); two SO-DIMM slots, up to 32GB', storage: '512GB PCIe 4.0 NVMe SSD; two M.2 slots', wireless: 'Wi-Fi 6, Bluetooth 5.2', ports: 'USB-C, 3 USB-A, HDMI 2.1, RJ45, 3.5mm audio', extras: '720p webcam with e-shutter, stereo Nahimic speakers, white backlit keyboard', power: '60Wh battery; 170W adapter; approximately 2.4kg' },
      { gpu: 'RTX 4060', sku: '83DV015BIN configuration', cpu: 'Intel Core i7-13650HX, 14 cores / 20 threads', graphics: 'GeForce RTX 4060 Laptop GPU · 8GB GDDR6 · up to 115W (adapter dependent)', display: '15.6-inch FHD IPS, 144Hz, 300 nits, 100% sRGB, G-SYNC', memory: '24GB DDR5-4800 (2 × 12GB); two SO-DIMM slots, up to 32GB', storage: '1TB PCIe 4.0 NVMe SSD; two M.2 slots', wireless: 'Wi-Fi 6, Bluetooth 5.2', ports: 'USB-C, 3 USB-A, HDMI 2.1, RJ45, 3.5mm audio', extras: '720p webcam with e-shutter, stereo Nahimic speakers, white backlit keyboard', power: '60Wh battery; 230W adapter for full 115W GPU power; approximately 2.4kg' }
    ]
  });
  addGamingFamily({
    brand: 'Lenovo Legion', model: 'Legion 5i (15-inch, Gen 11)', photo: 'assets/computers/gaming/lenovo-legion.jpg',
    variants: [{ gpu: 'RTX 5070', sku: 'Legion 5i 15IAX11 (83VK00C6TA)', cpu: 'Intel Core Ultra 7 251HX, 18 cores / 18 threads, up to 5.1GHz', graphics: 'GeForce RTX 5070 Laptop GPU · 12GB GDDR7 · 115W', display: '15.3-inch WQXGA OLED (2560 × 1600), 165Hz, 100% DCI-P3, G-SYNC, HDR True Black 1000', memory: '32GB DDR5-5600 (2 × 16GB); up to 32GB', storage: '1TB PCIe 5.0 NVMe SSD; two M.2 slots', wireless: 'Wi-Fi 7, Bluetooth 5.4', ports: 'USB-C, 3 USB-A, HDMI 2.1, RJ45, 3.5mm audio', extras: '5MP camera with e-shutter, Harman stereo speakers, white backlit keyboard', power: '80Wh battery; 245W adapter; approximately 2.4kg' }]
  });
  addGamingFamily({
    brand: 'Lenovo Legion', model: 'Legion Pro 7i (16IAX10H)', photo: 'assets/computers/gaming/lenovo-legion.jpg',
    variants: ['RTX 5070 Ti', 'RTX 5080', 'RTX 5090'].map(gpu => ({ gpu, sku: 'Legion Pro 7 16IAX10H', cpu: 'Intel Core Ultra 9 275HX, 24 cores / 24 threads', graphics: `GeForce ${gpu} Laptop GPU · ${{ 'RTX 5070 Ti': '12GB GDDR7 · 140W', 'RTX 5080': '16GB GDDR7 · 175W', 'RTX 5090': '24GB GDDR7 · 175W' }[gpu]}`, display: '16-inch WQXGA OLED (2560 × 1600), 240Hz, 100% DCI-P3, G-SYNC, HDR True Black 1000', memory: '32GB DDR5-6400 (2 × 16GB); up to 64GB', storage: '1TB NVMe SSD; two M.2 slots (PCIe 5.0 and 4.0)', wireless: 'Wi-Fi 7, Bluetooth 5.4', ports: 'Thunderbolt 4, USB-C, 3 USB-A, HDMI 2.1, RJ45, 3.5mm audio', extras: '5MP camera with e-shutter, four Nahimic speakers, per-key RGB keyboard', power: '99.9Wh battery; 400W adapter; approximately 2.6kg' }))
  });
  addGamingFamily({
    brand: 'HP Victus', model: 'Victus 15-fa2000 (2025)', photo: 'assets/computers/gaming/hp-victus.jpg',
    variants: [{ gpu: 'RTX 5060', sku: '15-fa2000na / BN8C7EA', cpu: 'Intel Core 5 210H, 8 cores (HP UK configuration)', graphics: 'GeForce RTX 5060 Laptop GPU · 8GB GDDR7', display: '15.6-inch FHD IPS, 144Hz, anti-glare, 300 nits', memory: '16GB DDR5 (SKU-specific capacity and speed)', storage: '512GB PCIe NVMe SSD', wireless: 'Wi-Fi 6, Bluetooth; Gigabit Ethernet', ports: 'USB-C, USB-A, HDMI 2.1, RJ45, 3.5mm audio', extras: 'HD webcam, stereo speakers, full-size backlit keyboard', power: '200W adapter; battery capacity varies by SKU; approximately 2.3kg' }]
  });
  addGamingFamily({
    brand: 'MSI', model: 'Katana 15 B13V', photo: 'assets/computers/gaming/msi-katana-15-b13v.png',
    variants: ['RTX 4050', 'RTX 4060', 'RTX 4070'].map((gpu, index) => ({ gpu, sku: ['B13VEK', 'B13VFK', 'B13VGK'][index], cpu: 'Up to 13th Gen Intel Core i7 (exact processor depends on SKU)', graphics: `GeForce ${gpu} Laptop GPU · ${{ 'RTX 4050': '6GB GDDR6', 'RTX 4060': '8GB GDDR6', 'RTX 4070': '8GB GDDR6' }[gpu]} · up to 105W`, display: '15.6-inch FHD IPS-Level, 144Hz', memory: 'DDR5-5200; two slots; up to 64GB', storage: 'Two M.2 PCIe Gen 4 NVMe slots; shipped SSD capacity varies by SKU', wireless: 'Wi-Fi 6, Bluetooth 5.2, Gigabit LAN', ports: 'USB-C, 3 USB-A, HDMI, RJ45, 3.5mm audio', extras: '720p webcam, two speakers, 4-zone RGB keyboard', power: 'Battery and adapter depend on exact SKU; approximately 2.25kg' }))
  });
  addGamingFamily({
    brand: 'MSI', model: 'Raider 18 HX AI (A2XW, 2025)', photo: 'assets/computers/gaming/msi-raider-18-hx-ai.jpg',
    variants: [{ gpu: 'RTX 5090', sku: 'A2XWJG-215TR', cpu: 'Intel Core Ultra 9 285HX, 24 cores / 24 threads, up to 5.5GHz', graphics: 'GeForce RTX 5090 Laptop GPU · 24GB GDDR7 · up to 175W; up to 260W combined CPU/GPU power', display: '18-inch UHD+ Mini LED (3840 × 2400), 120Hz, HDR 1000, 100% DCI-P3', memory: '64GB DDR5 (2 × 32GB); two slots, up to 96GB', storage: '2TB PCIe Gen 5 NVMe SSD + 2TB PCIe Gen 4 NVMe SSD', wireless: 'Wi-Fi 7, Bluetooth 5.4, Gigabit Ethernet', ports: '2 Thunderbolt 5, USB-A, HDMI 2.1, RJ45, SD reader, 3.5mm audio', extras: 'FHD webcam, six Dynaudio speakers, SteelSeries per-key RGB keyboard', power: '99.9Wh battery; high-wattage adapter; approximately 3.6kg' }]
  });
  addGamingFamily({
    brand: 'Alienware', model: 'Alienware 16 Area-51 (AA16250, 2025)', photo: 'assets/computers/gaming/alienware.png',
    variants: ['RTX 5060', 'RTX 5070', 'RTX 5070 Ti', 'RTX 5080', 'RTX 5090'].map(gpu => ({ gpu, sku: 'AA16250, GPU-specific configuration', cpu: 'Intel Core Ultra 9 290HX Plus, 24 cores, up to 5.5GHz', graphics: `GeForce ${gpu} Laptop GPU · ${{ 'RTX 5060': '8GB GDDR7', 'RTX 5070': '8GB GDDR7', 'RTX 5070 Ti': '12GB GDDR7', 'RTX 5080': '16GB GDDR7', 'RTX 5090': '24GB GDDR7' }[gpu]}`, display: '16-inch WQXGA OLED (2560 × 1600), 240Hz, G-SYNC, 620-nit HDR, 120% DCI-P3 color volume', memory: '32GB DDR5-6400 (2 × 16GB); configurations up to 64GB', storage: '1TB M.2 PCIe Gen 4 NVMe SSD (base configuration)', wireless: 'Killer Wi-Fi 7, Bluetooth 5.4', ports: '2 Thunderbolt 4 (RTX 5070 and below) or Thunderbolt 5 (RTX 5070 Ti and above), 3 USB-A, HDMI 2.1, SD reader, headset jack', extras: '1080p webcam and microphone, CherryMX low-profile mechanical keyboard with per-key RGB', power: '96Wh battery; 360W adapter required for RTX 5080/5090; up to 3.4kg' }))
  });
  addGamingFamily({
    brand: 'Acer Predator', model: 'Predator Helios Neo 16 AI (PHN16-73, 2025)', photo: 'assets/computers/gaming/acer-predator.png',
    variants: [
      { gpu:'RTX 5070', sku:'PHN16-73-7166', cpu:'Intel Core Ultra 7 255HX, 20 cores / 20 threads', graphics:'GeForce RTX 5070 Laptop GPU, 8GB GDDR7, up to 115W', display:'16-inch WQXGA IPS (2560 × 1600), 240Hz', memory:'16GB DDR5, up to 32GB', storage:'1TB PCIe Gen 4 NVMe SSD', wireless:'Killer Wi-Fi 6E, Bluetooth 5.4, 5Gb Ethernet', ports:'Thunderbolt 4 USB-C, USB-C, 3 USB-A, HDMI, RJ45, microSD, 3.5mm audio', extras:'FHD IR camera, stereo speakers, 4-zone RGB keyboard', power:'90Wh battery, 230W adapter, approximately 2.7kg' },
      { gpu:'RTX 5070 Ti', sku:'PHN16-73 series configuration', cpu:'Up to Intel Core Ultra 9 275HX, 24 cores / 24 threads', graphics:'GeForce RTX 5070 Ti Laptop GPU, 12GB GDDR7, up to 140W', display:'16-inch WQXGA IPS or OLED (2560 × 1600), up to 240Hz; panel varies by SKU', memory:'DDR5, configurations up to 64GB', storage:'PCIe Gen 4 NVMe SSD up to 2TB; two M.2 slots', wireless:'Wi-Fi 6E, Bluetooth 5.4, Killer Ethernet', ports:'Thunderbolt 4 USB-C, USB-C, USB-A, HDMI 2.1, RJ45, microSD, 3.5mm audio', extras:'FHD IR camera, stereo speakers, RGB keyboard', power:'90Wh battery; adapter varies by GPU; approximately 2.7kg' }
    ]
  });
  addGamingFamily({
    brand: 'Dell Precision', model: 'Precision 5690 Mobile Workstation', photo: 'assets/computers/gaming/dell-precision-5690.png',
    variants: ['RTX 1000 Ada','RTX 2000 Ada','RTX 3500 Ada','RTX 4000 Ada','RTX 5000 Ada'].map(gpu => ({ gpu, sku:'Precision 5690, GPU-specific configuration', cpu:'Intel Core Ultra 5 135H, Ultra 7 155H/165H, or Ultra 9 185H; exact pairing varies by SKU', graphics:`NVIDIA ${gpu} Generation Laptop GPU; VRAM varies by GPU`, display:'16-inch FHD+ IPS (1920 × 1200), 60Hz or UHD+ OLED (3840 × 2400), 60Hz', memory:'16GB, 32GB or 64GB LPDDR5x, onboard', storage:'M.2 PCIe Gen 4 NVMe SSD options from 256GB to 4TB', wireless:'Wi-Fi 6E or Wi-Fi 7 by configuration; Bluetooth', ports:'2 Thunderbolt 4 USB-C, USB-C, HDMI 2.1, microSD reader, headset jack', extras:'Windows Hello camera, dual microphones and speakers', power:'Mobile workstation power adapter; chassis approximately 2kg' }))
  });
  addGamingFamily({
    brand: 'HP ZBook', model: 'ZBook Fury G1i 16 Mobile Workstation', photo: 'assets/computers/gaming/hp-zbook-fury-g1i.jpg',
    variants: ['RTX PRO 1000 Blackwell','RTX PRO 2000 Blackwell','RTX PRO 3000 Blackwell','RTX PRO 4000 Blackwell','RTX PRO 5000 Blackwell'].map((gpu, index) => ({
      gpu, sku:'ZBook Fury G1i 16, discrete graphics configuration', cpu:'Intel Core Ultra 5 245HX, Ultra 7 255HX/265HX or Ultra 9 285HX; configuration-dependent',
      graphics:`NVIDIA ${gpu} Laptop GPU, ${{ 'RTX PRO 1000 Blackwell':'8GB GDDR7','RTX PRO 2000 Blackwell':'8GB GDDR7','RTX PRO 3000 Blackwell':'12GB GDDR7','RTX PRO 4000 Blackwell':'16GB GDDR7','RTX PRO 5000 Blackwell':'24GB GDDR7' }[gpu]}`,
      display:'16-inch WUXGA, WQXGA 120Hz or WQUXGA 120Hz; panel varies by SKU', memory:'DDR5-5600, 4 SODIMM slots, up to 128GB', storage:'NVMe SSD capacity and number of drives vary by configuration', wireless:'Intel Wi-Fi 7 and Bluetooth 5.4',
      ports:'2 Thunderbolt 5 USB-C, Thunderbolt 4 USB-C, USB-A, HDMI 2.1, RJ45, SD reader, headset jack', extras:'5MP camera, optional IR, Poly Studio speakers, backlit keyboard', power:'99Wh battery; power adapter varies by graphics option'
    }))
  });
  // Additional distinct ASUS TUF and MSI families, with separate GPU cards.
  addGamingFamily({
    brand: 'ASUS TUF', model: 'TUF Gaming A14 (FA401, 2025)', photo: 'assets/computers/gaming/asus-tuf-a14-fa401-2025.jpg',
    variants: [
      { gpu: 'RTX 5050', sku: 'FA401KH', cpu: 'AMD Ryzen AI 7 350, 8 cores / 16 threads, up to 5.0GHz; XDNA NPU up to 50 TOPS', graphics: 'GeForce RTX 5050 Laptop GPU, 8GB GDDR7, up to 105W', display: '14-inch 2.5K (2560 x 1600) IPS, 165Hz, 100% sRGB, G-SYNC, MUX Switch, Advanced Optimus', memory: '16GB LPDDR5X-7500 onboard', storage: '1TB PCIe 4.0 NVMe SSD; two M.2 slots', wireless: 'Wi-Fi 6E, Bluetooth (regional configuration varies)', ports: 'USB4 Type-C, USB-C 3.2 Gen 2, 2 USB-A, HDMI 2.1, microSD, 3.5mm audio', extras: '1080p camera, stereo speakers, backlit keyboard', power: '73Wh battery; adapter varies by region; compact 14-inch chassis' },
      { gpu: 'RTX 5060', sku: 'FA401KM', cpu: 'AMD Ryzen AI 7 350, 8 cores / 16 threads, up to 5.0GHz; XDNA NPU up to 50 TOPS', graphics: 'GeForce RTX 5060 Laptop GPU, 8GB GDDR7, up to 105W', display: '14-inch 2.5K (2560 x 1600) IPS, 165Hz, 100% sRGB, G-SYNC, MUX Switch, Advanced Optimus', memory: '16GB LPDDR5X-7500 onboard', storage: '1TB PCIe 4.0 NVMe SSD; two M.2 slots', wireless: 'Wi-Fi 6E, Bluetooth (regional configuration varies)', ports: 'USB4 Type-C, USB-C 3.2 Gen 2, 2 USB-A, HDMI 2.1, microSD, 3.5mm audio', extras: '1080p camera, stereo speakers, backlit keyboard', power: '73Wh battery; adapter varies by region; compact 14-inch chassis' }
    ]
  });
  addGamingFamily({
    brand: 'ASUS TUF', model: 'TUF Gaming F16 (FX608, 2025)', photo: 'assets/computers/gaming/asus-tuf-f16-fx608.png',
    variants: [
      { gpu: 'RTX 5050', sku: 'FX608JH / FX608JHR', cpu: 'Intel Core i5-13450HX or Core i7-14650HX, depending on exact SKU', graphics: 'GeForce RTX 5050 Laptop GPU, 8GB GDDR7, up to 115W', display: '16-inch WUXGA IPS, 165Hz, G-SYNC, MUX Switch, Advanced Optimus', memory: '8GB or 16GB DDR5 SO-DIMM; two slots, up to 64GB', storage: 'PCIe 4.0 NVMe SSD; dual M.2 slots', wireless: 'Wi-Fi 6, Bluetooth (SKU dependent)', ports: 'Thunderbolt 4 / USB-C, USB-C, 2 USB-A, HDMI 2.1, RJ45, 3.5mm audio', extras: 'HD camera, stereo speakers, RGB backlit keyboard', power: '90Wh battery; adapter rating varies by SKU; approximately 2.2kg' },
      { gpu: 'RTX 5060', sku: 'FX608LM / FX608JMI', cpu: 'Intel Core Ultra 9 275HX or Core i5-14450HX, depending on exact SKU', graphics: 'GeForce RTX 5060 Laptop GPU, 8GB GDDR7, up to 115W', display: '16-inch WQXGA IPS (2560 x 1600), 165Hz, G-SYNC, MUX Switch, Advanced Optimus', memory: '16GB DDR5-5600 SO-DIMM; two slots, up to 64GB', storage: 'PCIe 4.0 NVMe SSD; dual M.2 slots', wireless: 'Wi-Fi 6E, Bluetooth (SKU dependent)', ports: 'Thunderbolt 4 / USB-C, USB-C, 2 USB-A, HDMI 2.1, RJ45, 3.5mm audio', extras: 'HD camera, stereo speakers, RGB backlit keyboard', power: '90Wh battery; adapter rating varies by SKU; approximately 2.2kg' },
      { gpu: 'RTX 5070', sku: 'FX608LP / FX608JPR', cpu: 'Intel Core Ultra 9 275HX or Core i7-14650HX, depending on exact SKU', graphics: 'GeForce RTX 5070 Laptop GPU, 8GB GDDR7, up to 115W', display: '16-inch WQXGA IPS (2560 x 1600), 165Hz, G-SYNC, MUX Switch, Advanced Optimus', memory: '16GB DDR5-5600 SO-DIMM; two slots, up to 64GB', storage: 'PCIe 4.0 NVMe SSD; dual M.2 slots', wireless: 'Wi-Fi 6E, Bluetooth (SKU dependent)', ports: 'Thunderbolt 4 / USB-C, USB-C, 2 USB-A, HDMI 2.1, RJ45, 3.5mm audio', extras: 'HD camera, stereo speakers, RGB backlit keyboard', power: '90Wh battery; adapter rating varies by SKU; approximately 2.2kg' }
    ]
  });
  addGamingFamily({
    brand: 'ASUS TUF', model: 'TUF Gaming A18 (FA808, 2025)', photo: 'assets/computers/gaming/asus-tuf-a18-fa808.webp',
    variants: [
      { gpu: 'RTX 5050', sku: 'FA808UH', cpu: 'AMD Ryzen 7 260, 8 cores / 16 threads, up to 5.1GHz', graphics: 'GeForce RTX 5050 Laptop GPU, 8GB GDDR7, up to 115W', display: '18-inch FHD+ IPS (1920 x 1200), 144Hz, 100% sRGB, G-SYNC, MUX Switch, Advanced Optimus', memory: 'DDR5 SO-DIMM; two slots, capacity depends on configuration', storage: 'PCIe 4.0 NVMe SSD; two M.2 slots', wireless: 'Wi-Fi 6E, Bluetooth (regional configuration varies)', ports: 'USB-C, USB-A, HDMI 2.1, RJ45, 3.5mm audio', extras: '1080p camera, stereo speakers, RGB backlit keyboard', power: '90Wh battery; adapter varies by SKU; large 18-inch chassis' },
      { gpu: 'RTX 5060', sku: 'FA808UM', cpu: 'AMD Ryzen 7 260, 8 cores / 16 threads, up to 5.1GHz', graphics: 'GeForce RTX 5060 Laptop GPU, 8GB GDDR7, up to 115W', display: '18-inch FHD+ IPS (1920 x 1200), 144Hz, 100% sRGB, G-SYNC, MUX Switch, Advanced Optimus', memory: 'DDR5 SO-DIMM; two slots, capacity depends on configuration', storage: 'PCIe 4.0 NVMe SSD; two M.2 slots', wireless: 'Wi-Fi 6E, Bluetooth (regional configuration varies)', ports: 'USB-C, USB-A, HDMI 2.1, RJ45, 3.5mm audio', extras: '1080p camera, stereo speakers, RGB backlit keyboard', power: '90Wh battery; adapter varies by SKU; large 18-inch chassis' },
      { gpu: 'RTX 5070', sku: 'FA808UP / FA808PP', cpu: 'AMD Ryzen 7 260 or Ryzen 9 8940HX (SKU dependent)', graphics: 'GeForce RTX 5070 Laptop GPU, 8GB GDDR7, up to 115W', display: '18-inch FHD+ IPS (1920 x 1200), 144Hz, 100% sRGB, G-SYNC, MUX Switch, Advanced Optimus', memory: 'DDR5 SO-DIMM; two slots, capacity depends on configuration', storage: 'PCIe 4.0 NVMe SSD; two M.2 slots', wireless: 'Wi-Fi 6E, Bluetooth (regional configuration varies)', ports: 'USB-C, USB-A, HDMI 2.1, RJ45, 3.5mm audio', extras: '1080p camera, stereo speakers, RGB backlit keyboard', power: '90Wh battery; adapter varies by SKU; large 18-inch chassis' }
    ]
  });
  addGamingFamily({
    brand: 'MSI', model: 'Crosshair 16 HX AI (D2XW)', photo: 'assets/computers/gaming/msi-crosshair-16-hx-ai.png',
    variants: ['RTX 5060', 'RTX 5070'].map((gpu, index) => ({ gpu, sku: index ? 'D2XWGKG' : 'D2XWFKG', cpu: 'Intel Core Ultra 200HX series (processor varies by regional SKU)', graphics: `GeForce ${gpu} Laptop GPU, 8GB GDDR7, up to 115W Maximum Graphics Power with Dynamic Boost`, display: '16-inch QHD+ IPS-Level (2560 x 1600), 240Hz, 100% DCI-P3', memory: 'DDR5-6400 supported; two slots, up to 96GB', storage: 'PCIe Gen 4 and Gen 5 M.2 SSD slots; shipped capacity varies by SKU', wireless: 'Wi-Fi 6E, Bluetooth 5.3, Gigabit Ethernet', ports: 'Thunderbolt 4, 3 USB-A, HDMI 2.1, RJ45, 3.5mm audio', extras: '720p webcam, dual 2W speakers, 24-zone RGB keyboard', power: '90Wh battery; 240W adapter; 2.5kg' }))
  });
  addGamingFamily({
    brand: 'MSI', model: 'Cyborg 15 C2W', photo: 'assets/computers/gaming/msi-cyborg-15-c2w.png',
    variants: [
      { gpu: 'RTX 5050', sku: 'C2WEO / C2WE', cpu: 'Intel Core 200H series; processor varies by SKU', graphics: 'GeForce RTX 5050 Laptop GPU, 8GB GDDR7, up to 70W Dynamic Boost', display: '15.6-inch FHD IPS-Level, 144Hz, 100% sRGB', memory: 'DDR4-3200 or DDR5-5600 by SKU; two slots, up to 96GB', storage: 'One PCIe Gen 4 NVMe M.2 slot; capacity varies by SKU', wireless: 'Wi-Fi 6E, Bluetooth 5.3 or 5.4, Gigabit Ethernet', ports: 'USB-C with DisplayPort and power delivery, 2 USB-A, HDMI 2.1, RJ45, 3.5mm audio', extras: '720p webcam, dual 2W speakers, white backlit keyboard', power: '60Wh battery; 150W adapter; 1.98kg' },
      { gpu: 'RTX 5060', sku: 'C2WFO / C2WF', cpu: 'Intel Core 200H series; processor varies by SKU', graphics: 'GeForce RTX 5060 Laptop GPU, 8GB GDDR7', display: '15.6-inch FHD IPS-Level, 144Hz, 100% sRGB', memory: 'DDR4-3200 or DDR5-5600 by SKU; two slots, up to 96GB', storage: 'One PCIe Gen 4 NVMe M.2 slot; capacity varies by SKU', wireless: 'Wi-Fi 6E, Bluetooth 5.4, Gigabit Ethernet', ports: 'USB-C with DisplayPort and power delivery, 2 USB-A, HDMI 2.1, RJ45, 3.5mm audio', extras: '720p webcam, dual 2W speakers, white backlit keyboard', power: '60Wh battery; 150W adapter; 1.98kg' }
    ]
  });

  const gamingGrid = document.getElementById('gaming-grid');
  window.GMAX_PRODUCT_DATA.gaming = { products: gamingProducts };
  const gamingSearch = document.getElementById('gaming-search');
  const gamingFilters = document.getElementById('gaming-brand-filters');
  const gamingGpuFilters = document.getElementById('gaming-gpu-filters');
  const gamingCount = document.getElementById('gaming-count');

  if (gamingGrid && gamingFilters && gamingGpuFilters) {
    const brandNames = ['All brands', ...Array.from(new Set(gamingProducts.map(item => item.brand))).sort((a, b) => a.localeCompare(b))];
    const gpuOrder = gpu => {
      const lower = gpu.toLowerCase();
      const tier = lower.includes('blackwell') ? 200000 : lower.includes('ada') ? 100000 : 0;
      return tier + Number((gpu.match(/\d+/) || ['0'])[0]) * 10 + (lower.includes('ti') ? 1 : 0);
    };
    const gpuNames = ['All graphics', ...Array.from(new Set(gamingProducts.map(item => item.gpu))).sort((a, b) => gpuOrder(a) - gpuOrder(b))];
    let selectedBrand = 'All brands';
    let selectedGpu = 'All graphics';

    function renderGamingFilters(container, names, selected, dataKey) {
      container.innerHTML = names.map(name => {
        const isActive = selected === name;
        const active = isActive ? ' active' : '';
        return `<button type="button" class="appliance-filter${active}" data-${dataKey}="${safe(name)}" aria-pressed="${isActive}">${safe(name)}</button>`;
      }).join('');
    }

    function renderGaming() {
      const query = (gamingSearch ? gamingSearch.value : '').trim().toLowerCase();
      const visible = gamingProducts.filter(item => {
        const text = `${item.brand} ${item.model} ${item.gpu} ${item.specs.map(spec => spec.join(' ')).join(' ')}`.toLowerCase();
        return (selectedBrand === 'All brands' || item.brand === selectedBrand) && (selectedGpu === 'All graphics' || item.gpu === selectedGpu) && (!query || text.includes(query));
      });
      if (gamingCount) gamingCount.textContent = `Showing ${visible.length} PC configurations`;
      const detailsHref = item => `gaming-details.html?${new URLSearchParams({ brand: item.brand, model: item.model, gpu: item.gpu, photo: item.photo, specs: JSON.stringify(item.specs) }).toString()}`;
      const shortSpec = (item, label, max = 46) => {
        const row = item.specs.find(([name]) => name === label);
        if (!row) return '';
        const value = row[1].split(';')[0].split(' (')[0].trim();
        return value.length > max ? value.slice(0, max - 1).trimEnd() + '...' : value;
      };
      gamingGrid.innerHTML = visible.map(visibleItem => {
        const summary = [shortSpec(visibleItem, 'Processor', 40), visibleItem.gpu, shortSpec(visibleItem, 'Memory', 32), shortSpec(visibleItem, 'Storage', 30)].filter(Boolean).join(' / ');
        const availabilityUrl = detailsHref(visibleItem);
        return `<article class="gaming-compact-card">
          <a class="gaming-compact-photo" href="${availabilityUrl}" aria-label="View ${safe(visibleItem.model)} ${safe(visibleItem.gpu)} specifications"><img src="${safe(visibleItem.photo)}" alt="${safe(visibleItem.model)}" loading="lazy" decoding="async"></a>
          <div class="gaming-compact-info">
            <div class="appliance-brand-line"><span>${safe(visibleItem.brand)}</span></div>
            <h3>${safe(visibleItem.model)}</h3>
            <p class="gaming-compact-summary">${safe(summary)}</p>
            <a class="tv-order-button product-spec-button gaming-availability-button" href="${availabilityUrl}">CHECK FOR AVAILABILITY</a>
          </div>
        </article>`;
      }).join('');
      let empty = document.getElementById('no-gaming-results');
      if (!empty) {
        empty = document.createElement('p');
        empty.className = 'appliance-empty';
        empty.id = 'no-gaming-results';
        empty.textContent = 'No gaming configurations match your search. Try a different brand or graphics card.';
        gamingGrid.after(empty);
      }
      gamingGrid.hidden = visible.length === 0;
      empty.hidden = visible.length > 0;
    }

    renderGamingFilters(gamingFilters, brandNames, selectedBrand, 'gaming-brand');
    renderGamingFilters(gamingGpuFilters, gpuNames, selectedGpu, 'gaming-gpu');
    gamingFilters.addEventListener('click', event => {
      const button = event.target.closest('[data-gaming-brand]');
      if (!button) return;
      selectedBrand = button.dataset.gamingBrand;
      renderGamingFilters(gamingFilters, brandNames, selectedBrand, 'gaming-brand');
      renderGamingFilters(gamingGpuFilters, gpuNames, selectedGpu, 'gaming-gpu');
      renderGaming();
    });
    gamingGpuFilters.addEventListener('click', event => {
      const button = event.target.closest('[data-gaming-gpu]');
      if (!button) return;
      selectedGpu = button.dataset.gamingGpu;
      renderGamingFilters(gamingGpuFilters, gpuNames, selectedGpu, 'gaming-gpu');
      renderGaming();
    });
    if (gamingSearch) {
      const initialQuery = typeof URLSearchParams === 'function' && typeof location !== 'undefined' ? (new URLSearchParams(location.search).get('q') || '').trim() : '';
      if (initialQuery && location.hash === '#gaming-machines') {
        gamingSearch.value = initialQuery;
      }
      gamingSearch.addEventListener('input', renderGaming);
    }
    renderGaming();
  }
})();
