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
      photo: 'assets/macbooks/macbook-neo-13-2026.jpg',
      fallbackPhoto: 'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/macbook-neo-13-inch-a18-pro.png',
      badge: 'New 2026 · A18 Pro',
      ref: 'https://www.apple.com/macbook-neo/'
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
      fallbackPhoto: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/5998/5998800_sd.jpg',
      badge: 'Retina Display · Touch ID',
      ref: 'https://support.apple.com/en-us/111956'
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
      fallbackPhoto: 'https://cdsassets.apple.com/live/SZLF0YNV/images/sp/111948_mba-2019.jpg',
      badge: 'True Tone Retina',
      ref: 'https://support.apple.com/en-us/111955'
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
      fallbackPhoto: 'https://crdms.images.consumerreports.org/f_auto,w_1200/prod/products/cr/models/401006-12-to-13-inch-laptops-apple-macbook-air-13-inch-2020-10012440.png',
      badge: 'Magic Keyboard · Quad-Core',
      ref: 'https://support.apple.com/en-us/111954'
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
      fallbackPhoto: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6489/6489687_sd.jpg',
      badge: 'Apple M1 Chip · Fanless',
      ref: 'https://support.apple.com/en-us/111883'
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
      fallbackPhoto: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6509/6509650_sd.jpg',
      badge: 'Apple M2 · MagSafe 3',
      ref: 'https://support.apple.com/en-us/111867'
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
      fallbackPhoto: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6534/6534606_sd.jpg',
      badge: '15.3" Liquid Retina · 6 Speakers',
      ref: 'https://support.apple.com/en-us/111866'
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
      fallbackPhoto: 'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/mba_13_m3_2024_hero.png',
      badge: 'Apple M3 · Dual Displays',
      ref: 'https://support.apple.com/en-us/118671'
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
      fallbackPhoto: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6565/6565842_sd.jpg',
      badge: '15.3" M3 · Dual Monitors',
      ref: 'https://support.apple.com/en-us/118670'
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
      fallbackPhoto: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6565/6565839_sd.jpg',
      badge: 'Apple M4 · 16GB Baseline',
      ref: 'https://www.apple.com/macbook-air/'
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
      fallbackPhoto: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6565/6565846_sd.jpg',
      badge: '15.3" M4 · Apple Intelligence',
      ref: 'https://www.apple.com/macbook-air/'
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
      fallbackPhoto: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6489/6489840_sd.jpg',
      badge: 'Touch Bar · 4 × TB3',
      ref: 'https://support.apple.com/en-us/111953'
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
      fallbackPhoto: 'https://cdsassets.apple.com/live/SZLF0YNV/images/sp/111941_sp776-mbp15touch-silver.jpeg',
      badge: '6-Core Intel i9 · Radeon Pro',
      ref: 'https://support.apple.com/en-us/111952'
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
      fallbackPhoto: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6489/6489836_sd.jpg',
      badge: 'Touch Bar Standard · 500 Nits',
      ref: 'https://support.apple.com/en-us/111951'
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
      fallbackPhoto: 'https://cdsassets.apple.com/live/SZLF0YNV/images/sp/111941_sp776-mbp15touch-space.jpeg',
      badge: '8-Core i9 · 5.0GHz Turbo',
      ref: 'https://support.apple.com/en-us/111950'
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
      fallbackPhoto: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6471/6471145_sd.jpg',
      badge: '16" Retina · 100Wh Battery',
      ref: 'https://support.apple.com/en-us/111949'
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
      fallbackPhoto: 'https://cdsassets.apple.com/live/SZLF0YNV/images/sp/111339_sp818-mbp13touch-silver-select-202005.png',
      badge: '10th-Gen Intel · 32GB RAM',
      ref: 'https://support.apple.com/en-us/111339'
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
      fallbackPhoto: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6489/6489696_sd.jpg',
      badge: 'Apple M1 · 20h Battery',
      ref: 'https://support.apple.com/en-us/111882'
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
      fallbackPhoto: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6544/6544232_sd.jpg',
      badge: 'Liquid Retina XDR · M1 Pro/Max',
      ref: 'https://support.apple.com/en-us/111902'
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
      fallbackPhoto: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6572/6572631_sd.jpg',
      badge: '16.2" XDR Mini-LED · 100Wh',
      ref: 'https://support.apple.com/en-us/111901'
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
      fallbackPhoto: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6509/6509654_sd.jpg',
      badge: 'Apple M2 · Touch Bar',
      ref: 'https://support.apple.com/en-us/111868'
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
      fallbackPhoto: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6455/6455369_sd.jpg',
      badge: 'M2 Pro/Max · HDMI 2.1 8K',
      ref: 'https://support.apple.com/en-us/111864'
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
      fallbackPhoto: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6550/6550202_sd.jpg',
      badge: '16.2" M2 Max · 22h Battery',
      ref: 'https://support.apple.com/en-us/111863'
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
      fallbackPhoto: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6568/6568121_sd.jpg',
      badge: 'Space Black · M3 Family',
      ref: 'https://support.apple.com/en-us/111861'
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
      fallbackPhoto: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6568/6568113_sd.jpg',
      badge: '16.2" M3 Max · 128GB RAM',
      ref: 'https://support.apple.com/en-us/111862'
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
      fallbackPhoto: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6602/6602741_sd.jpg',
      badge: 'Thunderbolt 5 · 24h Battery',
      ref: 'https://www.apple.com/macbook-pro/'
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
      fallbackPhoto: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6602/6602738_sd.jpg',
      badge: '16.2" M4 Max · Thunderbolt 5',
      ref: 'https://www.apple.com/macbook-pro/'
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
      fallbackPhoto: 'https://www.apple.com/newsroom/images/2026/03/apple-introduces-macbook-pro-with-all-new-m5-pro-and-m5-max/article/Apple-MacBook-Pro-M5-Pro-and-M5-Max-Capture-One-260303_big.jpg.large.jpg',
      badge: 'M5 Pro · Thunderbolt 5',
      ref: 'https://www.apple.com/macbook-pro/specs/'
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
      fallbackPhoto: 'https://www.apple.com/newsroom/images/2026/03/apple-introduces-macbook-pro-with-all-new-m5-pro-and-m5-max/article/Apple-MacBook-Pro-M5-Pro-and-M5-Max-LM-Studio-and-Autodesk-Maya-260303_big.jpg.large.jpg',
      badge: '16.2" M5 Pro · Thunderbolt 5',
      ref: 'https://www.apple.com/macbook-pro/specs/'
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
      fallbackPhoto: 'https://www.apple.com/newsroom/images/2026/10/apple-introduces-the-new-14-inch-macbook-pro-with-m6/article/Apple-MacBook-Pro-14-in-with-M6-hero-261027_big.jpg.large.jpg',
      badge: 'New 2026 · M6',
      ref: 'https://www.apple.com/macbook-pro/specs/'
    }
  ];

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

  // DOM Elements
  const searchInput = document.getElementById('computer-search');
  const lineFilters = document.getElementById('computer-line-filters');
  const chipFilters = document.getElementById('computer-chip-filters');
  const sizeFilters = document.getElementById('computer-size-filters');
  const countEl = document.getElementById('computer-count');
  const gridEl = document.getElementById('computer-grid');

  if (!gridEl) return;

  const lines = ['All MacBooks', 'MacBook Neo', 'MacBook Air', 'MacBook Pro'];
  const chips = ['All chips', 'Apple A18 Pro', 'Apple Silicon', 'Intel Core'];
  const sizes = ['All sizes', '13" - 13.6"', '14.2"', '15" - 15.4"', '16" - 16.2"'];

  let selectedLine = 'All MacBooks';
  let selectedChip = 'All chips';
  let selectedSize = 'All sizes';

  function safe(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderFilterGroup(container, items, datasetKey, selectedVal) {
    if (!container) return;
    container.innerHTML = items.map(item => {
      const active = item.toLowerCase() === selectedVal.toLowerCase() ? ' active' : '';
      return `<button type="button" class="appliance-filter${active}" data-${datasetKey}="${safe(item)}">${safe(item)}</button>`;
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
              <img src="${safe(mac.photo)}" alt="${safe(mac.model)}" loading="lazy" onerror="if(this.src!=='${safe(mac.fallbackPhoto)}'){this.src='${safe(mac.fallbackPhoto)}';}">
            </div>
          </a>
        </figure>
        <div class="appliance-card-content">
          <h3>${safe(mac.model)}</h3>
          <p class="appliance-summary">${safe(mac.summary)}</p>
          <a class="tv-order-button product-spec-button" href="macbook-specifications.html?model=${macbookProducts.indexOf(mac)}" target="_blank" rel="noopener">ORDER NOW <span>↗</span></a>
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
      searchInput.addEventListener('input', render);
    }

    render();
  }
})();
