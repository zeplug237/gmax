(() => {
  // =========================================================================
  // GMAX CENTER CMR - SMART TVS CATALOG
  // BRANDS: Samsung, LG, TCL, Hisense
  // TECHNOLOGIES & SIZES: 50" to 115"
  // PRODUCT CARDS OPEN MODEL-SPECIFIC DETAILS AND ORDERING
  // =========================================================================

  const tvProducts = [
    {
        "brand": "Samsung",
        "series": "CRYSTAL",
        "model": "50\" DU7000 Crystal UHD 4K Smart TV",
        "size": "50\"",
        "summary": "50-inch 4K Crystal UHD TV with PurColor, Crystal Processor 4K and Tizen OS.",
        "specs": [
            "Screen size: 50\" (127 cm) · 4K Ultra HD (3840 × 2160)",
            "Processor: Crystal Processor 4K with smart AI upscaling",
            "Color & Contrast: PurColor, Mega Contrast & HDR10+ support",
            "Smart OS: Samsung Tizen OS with Gaming Hub & SmartThings",
            "Audio: 20W 2.0Ch with Object Tracking Sound Lite (OTS Lite) & Q-Symphony",
            "Connectivity: 3 × HDMI (eARC/ALLM), 1 × USB, Wi-Fi 5 & Bluetooth 5.2"
        ],
        "photo": "assets/smart-tvs/samsung-crystal-50-du7000.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6576/6576368_sd.jpg",
        "ref": "https://www.samsung.com/uk/tvs/crystal-uhd-tv/",
        "badge": "Crystal UHD 4K"
    },
    {
        "brand": "Samsung",
        "series": "CRYSTAL",
        "model": "55\" DU8000 Dynamic Crystal UHD 4K",
        "size": "55\"",
        "summary": "55-inch Dynamic Crystal Color TV with ultra-slim AirSlim design and SolarCell remote.",
        "specs": [
            "Screen size: 55\" (139 cm) · 4K Ultra HD (3840 × 2160)",
            "Dynamic Crystal Color with over 1 billion rich, lifelike shades",
            "Design: Ultra-thin AirSlim profile (only 25 mm depth) with flush wall mount support",
            "Processor: Crystal Processor 4K · Motion Xcelerator 60Hz",
            "SolarCell Remote charges with indoor light (zero battery waste)",
            "Ports: 3 × HDMI (eARC), 2 × USB, Optical audio, Ethernet & Wi-Fi"
        ],
        "photo": "assets/smart-tvs/samsung-crystal-55-du8000.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6575/6575164_sd.jpg",
        "ref": "https://www.samsung.com/uk/tvs/crystal-uhd-tv/",
        "badge": "AirSlim Design"
    },
    {
        "brand": "Samsung",
        "series": "CRYSTAL",
        "model": "65\" DU8000 Dynamic Crystal UHD 4K",
        "size": "65\"",
        "summary": "65-inch large living room Crystal UHD display with HDR10+ and Q-Symphony.",
        "specs": [
            "Screen size: 65\" (165 cm) · 4K Ultra HD (3840 × 2160)",
            "Dynamic Crystal Color delivers 64x more color gradation than standard UHD",
            "HDR10+ Adaptive adjusts brightness scene-by-scene for deep contrast",
            "Audio: 20W stereo with Adaptive Sound & Q-Symphony synchronized soundbar",
            "Samsung Knox Security protects smart home devices and passwords",
            "Connectivity: 3 × HDMI (eARC/ALLM), 2 × USB, Wi-Fi 5, Bluetooth 5.2"
        ],
        "photo": "assets/smart-tvs/samsung-crystal-65-du8000.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6575/6575139_sd.jpg",
        "ref": "https://www.samsung.com/uk/tvs/crystal-uhd-tv/",
        "badge": "Dynamic Crystal"
    },
    {
        "brand": "Samsung",
        "series": "CRYSTAL",
        "model": "75\" CU7000 / DU7000 Crystal UHD 4K",
        "size": "75\"",
        "summary": "75-inch grand cinematic screen with Crystal 4K upscaling and Apple AirPlay 2.",
        "specs": [
            "Screen size: 75\" (189 cm) · 4K Ultra HD (3840 × 2160)",
            "Mega Contrast & Contrast Enhancer for bold, punchy depth",
            "Motion Xcelerator delivers smooth gaming and sports clarity",
            "Smart TV powered by Tizen: Netflix, YouTube, Prime Video, Apple TV",
            "Auto Low Latency Mode (ALLM) automatically optimizes console input lag",
            "Ports: 3 × HDMI (eARC), 1 × USB, Optical, LAN, Wi-Fi"
        ],
        "photo": "assets/smart-tvs/samsung-crystal-75-du7000.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6575/6575124_sd.jpg",
        "ref": "https://www.samsung.com/uk/tvs/crystal-uhd-tv/",
        "badge": "75\" Big Screen"
    },
    {
        "brand": "Samsung",
        "series": "CRYSTAL",
        "model": "85\" DU8000 Supersize Crystal UHD 4K",
        "size": "85\"",
        "summary": "85-inch mammoth Crystal UHD display bringing commercial cinema scale into your lounge.",
        "specs": [
            "Screen size: 85\" (215 cm) · 4K Ultra HD (3840 × 2160)",
            "Dynamic Crystal Color with Dual LED backlighting technology",
            "AirSlim design with three-sided boundless ultra-narrow bezels",
            "Crystal Processor 4K optimizes low-resolution video to crisp 4K",
            "Audio: 20W OTS Lite with multi-room link and Bluetooth Audio",
            "Connectivity: 3 × HDMI (4K@60Hz, eARC), 2 × USB, Wi-Fi 5"
        ],
        "photo": "assets/smart-tvs/samsung-crystal-85-du8000.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6575/6575123_sd.jpg",
        "ref": "https://www.samsung.com/uk/tvs/crystal-uhd-tv/",
        "badge": "85\" Mammoth Scale"
    },
    {
        "brand": "Samsung",
        "series": "OLED",
        "model": "55\" S90D 4K OLED Smart TV",
        "size": "55\"",
        "summary": "55-inch self-illuminating OLED TV with NQ4 AI Gen2 processor and 144Hz gaming.",
        "specs": [
            "Screen size: 55\" (139 cm) · 4K OLED (3840 × 2160)",
            "Self-illuminating pixels with infinite contrast and pure blacks",
            "Refresh rate: 144Hz VRR with AMD FreeSync Premium Pro",
            "Processor: NQ4 AI Gen2 Processor with 20 AI neural networks",
            "HDR: Quantum HDR OLED+ & Pantone Validated true color reproduction",
            "Audio: 40W 2.1Ch with Dolby Atmos & Object Tracking Sound Lite",
            "Ports: 4 × HDMI 2.1 (4K@144Hz, eARC, ALLM, VRR), 2 × USB"
        ],
        "photo": "assets/smart-tvs/samsung-oled-55-s90d.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6576/6576559_sd.jpg",
        "ref": "https://www.samsung.com/uk/tvs/oled-tv/",
        "badge": "144Hz OLED"
    },
    {
        "brand": "Samsung",
        "series": "OLED",
        "model": "65\" S95D Glare-Free 4K OLED TV",
        "size": "65\"",
        "summary": "Flagship 65-inch OLED TV featuring groundbreaking OLED Glare-Free matte technology.",
        "specs": [
            "Screen size: 65\" (165 cm) · 4K OLED (3840 × 2160)",
            "OLED Glare-Free technology eliminates reflections in bright living rooms",
            "NQ4 AI Gen2 Processor with Real Depth Enhancer Pro",
            "Audio: 70W 4.2.2Ch Dolby Atmos with Object Tracking Sound+ (OTS+)",
            "One Connect Box: Single transparent cable for power, video and audio",
            "Gaming: 144Hz VRR, 4 × HDMI 2.1 ports, ultra-low 5ms input lag"
        ],
        "photo": "assets/smart-tvs/samsung-oled-65-s95d.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6576/6576556_sd.jpg",
        "ref": "https://www.samsung.com/uk/tvs/oled-tv/",
        "badge": "OLED Glare-Free"
    },
    {
        "brand": "Samsung",
        "series": "OLED",
        "model": "77\" S90D 4K OLED Smart TV",
        "size": "77\"",
        "summary": "77-inch massive OLED screen delivering pixel-level precision and 144Hz motion.",
        "specs": [
            "Screen size: 77\" (195 cm) · 4K OLED (3840 × 2160)",
            "Quantum HDR OLED+ enhances bright highlights against inky dark backgrounds",
            "NQ4 AI Gen2 Processor upscales all sub-4K content with AI detail",
            "LaserSlim profile (under 4 mm panel thickness) with minimalist stand",
            "Audio: 40W 2.1Ch Dolby Atmos with voice clarity booster",
            "Ports: 4 × HDMI 2.1 (4K@144Hz), 2 × USB, Optical, Wi-Fi 5"
        ],
        "photo": "assets/smart-tvs/samsung-oled-77-s90d.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6576/6576555_sd.jpg",
        "ref": "https://www.samsung.com/uk/tvs/oled-tv/",
        "badge": "77\" Flagship OLED"
    },
    {
        "brand": "Samsung",
        "series": "OLED",
        "model": "83\" S90D Giant 4K OLED Smart TV",
        "size": "83\"",
        "summary": "83-inch ultra-giant OLED flagship for ultimate luxury home theaters.",
        "specs": [
            "Screen size: 83\" (210 cm) · 4K OLED (3840 × 2160)",
            "Massive self-lit OLED panel certified for 100% color accuracy by Pantone",
            "144Hz Motion Xcelerator Pro with FreeSync Premium Pro",
            "Audio: 40W Dolby Atmos soundstage with Q-Symphony 3.0",
            "Smart Hub with Multi-View (view up to 2 screens simultaneously)",
            "Connectivity: 4 × HDMI 2.1 (4K@144Hz, eARC), 2 × USB, Wi-Fi 5"
        ],
        "photo": "assets/smart-tvs/samsung-oled-83-s90d.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6578/6578064_sd.jpg",
        "ref": "https://www.samsung.com/uk/tvs/oled-tv/",
        "badge": "83\" Giant OLED"
    },
    {
        "brand": "Samsung",
        "series": "QLED",
        "model": "50\" Q60D 4K QLED Smart TV",
        "size": "50\"",
        "summary": "50-inch Quantum Dot TV offering 100% color volume and Quantum HDR.",
        "specs": [
            "Screen size: 50\" (127 cm) · 4K Ultra HD (3840 × 2160)",
            "100% Color Volume with Quantum Dot technology (DCI-P3 certified)",
            "Dual LED backlighting delivers warmer, balanced contrast",
            "Quantum Processor Lite 4K with intelligent audio optimization",
            "AirSlim profile with adjustable dual-position stand feet",
            "Ports: 3 × HDMI (eARC/ALLM), 2 × USB, Optical, LAN, Wi-Fi"
        ],
        "photo": "assets/smart-tvs/samsung-qled-50-q60d.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6575/6575356_sd.jpg",
        "ref": "https://www.samsung.com/uk/tvs/qled-tv/",
        "badge": "100% Color Volume"
    },
    {
        "brand": "Samsung",
        "series": "QLED",
        "model": "75\" Q70D 4K QLED 120Hz TV",
        "size": "75\"",
        "summary": "75-inch large living room QLED TV with 120Hz native panel and AI upscaling.",
        "specs": [
            "Screen size: 75\" (189 cm) · 4K Ultra HD (3840 × 2160)",
            "120Hz Motion Xcelerator with 4 × HDMI 2.1 full bandwidth",
            "Quantum HDR with dynamic tone mapping for HDR10+ and HLG",
            "Quantum Processor 4K with adaptive sound & picture calibration",
            "SpaceFit Sound tailors audio acoustics to room layout",
            "AirSlim profile with center floating plate stand"
        ],
        "photo": "assets/smart-tvs/samsung-qled-75-q70d.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6576/6576586_sd.jpg",
        "ref": "https://www.samsung.com/uk/tvs/qled-tv/",
        "badge": "75\" 120Hz QLED"
    },
    {
        "brand": "Samsung",
        "series": "QLED",
        "model": "85\" Q80D Direct Full Array 4K QLED",
        "size": "85\"",
        "summary": "85-inch mammoth QLED screen with full array local dimming and Dolby Atmos.",
        "specs": [
            "Screen size: 85\" (215 cm) · 4K Ultra HD (3840 × 2160)",
            "Direct Full Array backlight grid delivers pinpoint contrast",
            "NQ4 AI Gen2 processor with real-time picture enhancement",
            "Audio: 40W 2.2Ch Dolby Atmos with OTS and Active Voice Amplifier",
            "Full Gaming Hub integration with FreeSync Premium Pro",
            "Ports: 4 × HDMI 2.1 (4K@120Hz), 2 × USB, Optical, Wi-Fi 5"
        ],
        "photo": "assets/smart-tvs/samsung-qled-85-q80d.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6576/6576598_sd.jpg",
        "ref": "https://www.samsung.com/uk/tvs/qled-tv/",
        "badge": "85\" Full Array"
    },
    {
        "brand": "Samsung",
        "series": "QLED",
        "model": "98\" Q80C / Q80D Supersize 4K QLED",
        "size": "98\"",
        "summary": "Monumental 98-inch (2.48 meter) QLED display with Supersize Picture Enhancer AI.",
        "specs": [
            "Screen size: 98\" (248 cm diagonal) · 4K Ultra HD (3840 × 2160)",
            "Supersize Picture Enhancer AI optimizes sharpness for immense screen scale",
            "Direct Full Array backlighting with Quantum Dot 100% color volume",
            "120Hz native refresh rate with 4 × HDMI 2.1 ports & Game Bar",
            "Audio: 40W 2.2Ch Dolby Atmos with Object Tracking Sound Lite",
            "Premium metallic three-bezel-less design with heavy central base"
        ],
        "photo": "assets/smart-tvs/samsung-qled-98-q80c.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6543/6543837_sd.jpg",
        "ref": "https://www.samsung.com/uk/tvs/qled-tv/",
        "badge": "98\" Giant Scale"
    },
    {
        "brand": "Samsung",
        "series": "Neo QLED",
        "model": "55\" QN85D Neo QLED 4K Smart TV",
        "size": "55\"",
        "summary": "55-inch Quantum Matrix Mini LED TV with NQ4 AI Gen2 Processor and Dolby Atmos.",
        "specs": [
            "Screen size: 55\" (139 cm) · 4K Neo QLED (3840 × 2160)",
            "Quantum Matrix Technology with Quantum Mini LEDs (1/40th size of regular LEDs)",
            "NQ4 AI Gen2 Processor with 20 AI neural networks for 4K AI upscaling",
            "Neo Quantum HDR with micro dimming precision & HDR10+ Adaptive",
            "Audio: 40W 2.2Ch with genuine Dolby Atmos and Object Tracking Sound",
            "Ports: 4 × HDMI 2.1 (4K@120Hz, eARC, ALLM, VRR), 2 × USB, Wi-Fi 5"
        ],
        "photo": "assets/smart-tvs/samsung-neo-qled-55-qn85d.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6576/6576552_sd.jpg",
        "ref": "https://www.samsung.com/uk/tvs/neo-qled-tv/",
        "badge": "Quantum Mini LED"
    },
    {
        "brand": "Samsung",
        "series": "Neo QLED",
        "model": "65\" QN90D Neo QLED 4K 144Hz TV",
        "size": "65\"",
        "summary": "65-inch flagship Mini LED with Anti-Reflection screen, 144Hz VRR and 60W audio.",
        "specs": [
            "Screen size: 65\" (165 cm) · 4K Neo QLED (3840 × 2160)",
            "Anti-Reflection screen absorbs ambient glare from salon windows",
            "144Hz refresh rate with Motion Xcelerator 144Hz & FreeSync Premium Pro",
            "Neo Quantum HDR+ delivers blinding peak highlights and pitch-black shadows",
            "Audio: 60W 4.2.2Ch Dolby Atmos with Object Tracking Sound+ (OTS+)",
            "Connectivity: 4 × HDMI 2.1 (4K@144Hz, eARC), 2 × USB, Optical, Wi-Fi"
        ],
        "photo": "assets/smart-tvs/samsung-neo-qled-65-qn90d.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6576/6576428_sd.jpg",
        "ref": "https://www.samsung.com/uk/tvs/neo-qled-tv/",
        "badge": "144Hz Mini LED"
    },
    {
        "brand": "Samsung",
        "series": "Neo QLED",
        "model": "75\" QN90D Neo QLED 4K 144Hz TV",
        "size": "75\"",
        "summary": "75-inch theater-grade Mini LED screen with Ultra Viewing Angle and 60W OTS+.",
        "specs": [
            "Screen size: 75\" (189 cm) · 4K Neo QLED (3840 × 2160)",
            "Quantum Matrix Mini LED array with thousands of individual dimming zones",
            "Ultra Viewing Angle ensures colors stay vibrant from any seating spot",
            "Real Depth Enhancer Pro detects subjects and boosts foreground contrast",
            "Audio: 60W 4.2.2Ch Dolby Atmos with Active Voice Amplifier Pro",
            "Ports: 4 × HDMI 2.1 (4K@144Hz, eARC), 2 × USB, Optical, Bluetooth 5.2"
        ],
        "photo": "assets/smart-tvs/samsung-neo-qled-75-qn90d.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6576/6576427_sd.jpg",
        "ref": "https://www.samsung.com/uk/tvs/neo-qled-tv/",
        "badge": "75\" Mini LED"
    },
    {
        "brand": "Samsung",
        "series": "Neo QLED",
        "model": "85\" QN90D Neo QLED 4K Smart TV",
        "size": "85\"",
        "summary": "85-inch mammoth flagship Mini LED television for executive private cinemas.",
        "specs": [
            "Screen size: 85\" (215 cm) · 4K Neo QLED (3840 × 2160)",
            "Supreme Quantum Matrix Technology with extreme luminance headroom",
            "NQ4 AI Gen2 Processor with Expert Calibration out of the box",
            "144Hz VRR gaming with Game Bar 3.0 and Super Ultra-Wide Game View",
            "Audio: 60W 4.2.2Ch with Dolby Atmos & Q-Symphony soundbar coupling",
            "Neo Slim Design with ultra-thin metallic border and center pedestal"
        ],
        "photo": "assets/smart-tvs/samsung-neo-qled-85-qn90d.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6576/6576424_sd.jpg",
        "ref": "https://www.samsung.com/uk/tvs/neo-qled-tv/",
        "badge": "85\" Flagship"
    },
    {
        "brand": "Samsung",
        "series": "Neo QLED",
        "model": "98\" QN90D Supersize Neo QLED 4K",
        "size": "98\"",
        "summary": "Ultimate 98-inch (248 cm) Neo QLED masterpiece with Quantum Matrix Mini LED.",
        "specs": [
            "Screen size: 98\" (248 cm diagonal) · 4K Neo QLED (3840 × 2160)",
            "Supersize Picture Enhancer AI ensures extreme sharpness on giant screen",
            "Thousands of precision Quantum Mini LEDs for peerless contrast & zero blooming",
            "144Hz high refresh rate with 4 × HDMI 2.1 ports for elite gaming & cinema",
            "Audio: 60W multi-channel Dolby Atmos with Object Tracking Sound+",
            "Solid architectural metal base with premium cable containment"
        ],
        "photo": "assets/smart-tvs/samsung-neo-qled-98-qn90d.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6576/6576415_sd.jpg",
        "ref": "https://www.samsung.com/uk/tvs/neo-qled-tv/",
        "badge": "98\" Mini LED Master"
    },
    {
        "brand": "LG",
        "series": "LG UHD AI ThinQ",
        "model": "50\" UT8000 / UR7800 4K UHD AI ThinQ",
        "size": "50\"",
        "summary": "50-inch Real 4K UHD TV powered by α5 AI Processor Gen7 and webOS 24 with ThinQ AI.",
        "specs": [
            "Screen size: 50\" (127 cm) · Real 4K UHD (3840 × 2160)",
            "Processor: α5 AI Processor 4K Gen7 with AI Brightness Control",
            "Smart platform: webOS 24 with LG ThinQ AI, Home Hub & Apple AirPlay 2",
            "HDR: HDR10 Pro & HLG with Filmmaker Mode for director-intended cinema",
            "Audio: 20W 2.0Ch with AI Sound Pro (Virtual 9.1.2 Up-mix)",
            "Ports: 3 × HDMI (eARC/ALLM), 2 × USB, Optical, LAN, Wi-Fi & Bluetooth 5.0"
        ],
        "photo": "assets/smart-tvs/lg-uhd-50-ut8000.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6578/6578195_sd.jpg",
        "ref": "https://www.lg.com/uk/tvs/uhd-4k-tvs/",
        "badge": "ThinQ AI 4K"
    },
    {
        "brand": "LG",
        "series": "LG UHD AI ThinQ",
        "model": "55\" UT8000 4K UHD AI ThinQ TV",
        "size": "55\"",
        "summary": "55-inch 4K UHD Smart TV with Magic Remote, voice control and Game Optimizer.",
        "specs": [
            "Screen size: 55\" (139 cm) · Real 4K UHD (3840 × 2160)",
            "Magic Remote with point-and-click navigation & voice commands",
            "webOS 24 with Re:New Program (guaranteed 5 years of OS upgrades)",
            "Game Optimizer & HGiG for responsive HDR console gaming",
            "Audio: 20W with Clear Voice Pro & Bluetooth Surround Ready",
            "Connectivity: 3 × HDMI (eARC, ALLM), 2 × USB, Optical audio, Wi-Fi"
        ],
        "photo": "assets/smart-tvs/lg-uhd-55-ut8000.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6578/6578186_sd.jpg",
        "ref": "https://www.lg.com/uk/tvs/uhd-4k-tvs/",
        "badge": "Magic Remote"
    },
    {
        "brand": "LG",
        "series": "LG UHD AI ThinQ",
        "model": "65\" UT8000 4K UHD AI ThinQ TV",
        "size": "65\"",
        "summary": "65-inch living room 4K TV with α5 AI Gen7 upscaling and multi-profile webOS.",
        "specs": [
            "Screen size: 65\" (165 cm) · Real 4K UHD (3840 × 2160)",
            "4K AI Upscaling sharpens standard broadcast content to crystal clarity",
            "Dynamic Tone Mapping optimizes contrast across individual frames",
            "ThinQ AI integrates with smart lights, air conditioners and appliances",
            "Audio: 20W stereo with AI Sound Pro virtual 9.1.2 soundstage",
            "Ports: 3 × HDMI (eARC), 2 × USB, Optical, Ethernet, Wi-Fi"
        ],
        "photo": "assets/smart-tvs/lg-uhd-65-ut8000.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6578/6578178_sd.jpg",
        "ref": "https://www.lg.com/uk/tvs/uhd-4k-tvs/",
        "badge": "65\" AI ThinQ"
    },
    {
        "brand": "LG",
        "series": "LG UHD AI ThinQ",
        "model": "75\" UR8000 / UT8000 4K UHD AI ThinQ",
        "size": "75\"",
        "summary": "75-inch grand cinema screen with HDR10 Pro, Filmmaker Mode and Magic Remote.",
        "specs": [
            "Screen size: 75\" (189 cm) · Real 4K UHD (3840 × 2160)",
            "Expansive 75-inch IPS-grade panel with wide viewing angles",
            "α5 AI Processor 4K Gen7 with AI Acoustic Tuning",
            "Full smart ecosystem: webOS 24, Apple AirPlay 2, HomeKit, Alexa built-in",
            "Auto Low Latency Mode (ALLM) eliminates control delay during gaming",
            "Ports: 3 × HDMI (eARC), 2 × USB, Optical, LAN, Wi-Fi"
        ],
        "photo": "assets/smart-tvs/lg-uhd-75-ut8000.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6578/6578189_sd.jpg",
        "ref": "https://www.lg.com/uk/tvs/uhd-4k-tvs/",
        "badge": "75\" Big Screen"
    },
    {
        "brand": "LG",
        "series": "LG UHD AI ThinQ",
        "model": "86\" UR8000 4K UHD AI ThinQ TV",
        "size": "86\"",
        "summary": "86-inch 4K UHD smart TV with ThinQ AI, HDR10 Pro and webOS 23.",
        "specs": [
            "Screen size: 86\" (218 cm) · Real 4K UHD (3840 × 2160)",
            "LED display with a 60Hz refresh rate",
            "α5 AI Processor 4K Gen6 with AI Sound Pro",
            "HDR10 Pro and HLG support",
            "webOS 23 with ThinQ AI and built-in streaming apps",
            "Ports: 3 × HDMI, 2 × USB, Ethernet, Wi-Fi and Bluetooth"
        ],
        "photo": "assets/smart-tvs/lg-uhd-86-ur8000.jpg",
        "fallbackPhoto": "https://media.us.lg.com/transform/ecomm-PDPGallery-1100x730/90fe72c9-1d6b-483c-81ec-c133a14d77f7/86UR8000PUA_gallery_01_front_3000x3000",
        "ref": "https://www.lg.com/us/tvs/lg-86ur8000aua-4k-uhd-tv",
        "badge": "86\" 4K UHD"
    },
    {
        "brand": "LG",
        "series": "OLED",
        "model": "65\" OLED evo G4 Gallery Edition 4K",
        "size": "65\"",
        "summary": "65-inch flagship Gallery design OLED with α11 AI processor and Brightness Booster Max.",
        "specs": [
            "Screen size: 65\" (165 cm) · 4K OLED evo (3840 × 2160)",
            "Brightness Booster Max with Micro Lens Array (MLA+) for up to 150% higher peak brightness",
            "Processor: Flagship α11 AI Processor 4K with Dual AI Engine",
            "Zero Gap Wall Mount design mounts perfectly flush like a picture frame",
            "5-Year panel warranty included directly from LG",
            "Audio: 60W 4.2Ch with Dolby Atmos & WOW Orchestra soundbar sync"
        ],
        "photo": "assets/smart-tvs/lg-oled-65-g4.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6578/6578042_sd.jpg",
        "ref": "https://www.lg.com/uk/tvs/oled-tvs/",
        "badge": "G4 Gallery Edition"
    },
    {
        "brand": "LG",
        "series": "OLED",
        "model": "77\" OLED evo C4 4K 144Hz Smart TV",
        "size": "77\"",
        "summary": "77-inch breathtaking home cinema OLED with 144Hz refresh rate and Dolby Vision IQ.",
        "specs": [
            "Screen size: 77\" (195 cm) · 4K OLED evo (3840 × 2160)",
            "Immersive 77-inch self-illuminating display with pitch-perfect blacks",
            "α9 AI Processor 4K Gen7 with AI Object & Genre enhancement",
            "4 × HDMI 2.1 ports with full 48Gbps 4K@144Hz bandwidth",
            "Audio: 40W 2.2Ch Dolby Atmos with AI Sound Pro virtual 11.1.2 surround",
            "Ultra-slim blade profile with reinforced composite fiber casing"
        ],
        "photo": "assets/smart-tvs/lg-oled-77-c4.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6578/6578047_sd.jpg",
        "ref": "https://www.lg.com/uk/tvs/oled-tvs/",
        "badge": "77\" OLED evo"
    },
    {
        "brand": "LG",
        "series": "OLED",
        "model": "83\" OLED evo C4 4K Cinema OLED",
        "size": "83\"",
        "summary": "83-inch 4K OLED evo TV with the α9 AI Processor 4K Gen7 and 144Hz gaming.",
        "specs": [
            "Screen size: 83\" (210 cm) · 4K OLED evo (3840 × 2160)",
            "Self-lit OLED evo panel with Dolby Vision, HDR10 and HLG",
            "α9 AI Processor 4K Gen7 with AI Super Upscaling",
            "Gaming: up to 144Hz refresh rate, VRR, ALLM and four HDMI 2.1 ports",
            "webOS smart TV with built-in streaming apps",
            "Dolby Atmos audio"
        ],
        "photo": "assets/smart-tvs/lg-oled-83-c4.jpg",
        "fallbackPhoto": "https://media.us.lg.com/transform/ecomm-PDPGallery-1100x730/239135b9-ea7c-48f6-b5f8-18736466a83b/OLED83C4PUA_gallery_01_3000x3000",
        "ref": "https://www.lg.com/us/tvs/lg-oled83c4pua-oled-4k-tv",
        "badge": "83\" Cinema OLED"
    },
    {
        "brand": "LG",
        "series": "OLED",
        "model": "97\" OLED evo G4 Flagship Giant OLED",
        "size": "97\"",
        "summary": "The world's largest consumer OLED television: a colossal 97-inch (2.46m) masterpiece.",
        "specs": [
            "Screen size: 97\" (246 cm diagonal) · 4K OLED evo (3840 × 2160)",
            "The ultimate luxury display: 97 inches of pure self-lit OLED contrast",
            "Flagship α11 AI Processor 4K Dual Engine with 400% faster graphics speed",
            "Zero Gap Wall Mount design transforms your entire wall into a private theater",
            "Audio: 60W 4.2Ch multi-dimensional Dolby Atmos with WOW Orchestra",
            "Connectivity: 4 × HDMI 2.1 (4K@144Hz, eARC), 3 × USB, Wi-Fi 6E"
        ],
        "photo": "assets/smart-tvs/lg-oled-97-g4.jpg",
        "fallbackPhoto": "https://media.us.lg.com/transform/ecomm-PDPGallery-1100x730/aae51d1d-9276-490e-99d9-a40da8cb8d6a/OLED97G4WUA_gallery_01_3000x3000",
        "ref": "https://www.lg.com/us/tvs/lg-oled97g4wua-oled-4k-tv",
        "badge": "97\" World's Largest OLED"
    },
    {
        "brand": "LG",
        "series": "QNED",
        "model": "50\" QNED80 / QNED75 4K Smart TV",
        "size": "50\"",
        "summary": "50-inch Quantum Dot + NanoCell combined TV with α5 AI Processor and Dimming Pro.",
        "specs": [
            "Screen size: 50\" (127 cm) · 4K QNED (3840 × 2160)",
            "Quantum Dot + NanoCell hybrid technology produces richer, purer colors",
            "Dimming Pro & Local Contrast control backlight edge blocks",
            "Processor: α5 AI Processor 4K Gen7 with AI Brightness Control",
            "webOS 24 with Magic Remote, Apple AirPlay 2 and Game Dashboard",
            "Ports: 3 × HDMI (eARC/ALLM), 2 × USB, Optical, Wi-Fi"
        ],
        "photo": "assets/smart-tvs/lg-qned-50-qned80.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6578/6578193_sd.jpg",
        "ref": "https://www.lg.com/uk/tvs/qned-tvs/",
        "badge": "Quantum Dot NanoCell"
    },
    {
        "brand": "LG",
        "series": "QNED",
        "model": "55\" QNED85 MiniLED 4K 120Hz TV",
        "size": "55\"",
        "summary": "55-inch Mini LED TV combining Quantum Dot NanoCell with 120Hz α8 AI Processor.",
        "specs": [
            "Screen size: 55\" (139 cm) · 4K QNED Mini LED (3840 × 2160)",
            "Precision Mini LED backlight for high peak brightness and fine dimming control",
            "Native 120Hz refresh rate with AMD FreeSync & VRR",
            "Processor: α8 AI Processor 4K with AI Picture Pro & AI Sound Pro",
            "Audio: 40W 2.2Ch with genuine Dolby Atmos and WOWCAST ready",
            "Ports: 4 × HDMI 2.1 (4K@120Hz, eARC), 2 × USB, Wi-Fi 5"
        ],
        "photo": "assets/smart-tvs/lg-qned-55-qned85.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6578/6578181_sd.jpg",
        "ref": "https://www.lg.com/uk/tvs/qned-tvs/",
        "badge": "QNED Mini LED 120Hz"
    },
    {
        "brand": "LG",
        "series": "QNED",
        "model": "65\" QNED85 MiniLED 4K 120Hz TV",
        "size": "65\"",
        "summary": "65-inch Mini LED display with Million Grey Scale precision and Dolby Vision.",
        "specs": [
            "Screen size: 65\" (165 cm) · 4K QNED Mini LED (3840 × 2160)",
            "Precision Dimming with thousands of tiny Mini LEDs across hundreds of zones",
            "100% Color Volume certified with Quantum Dot NanoCell technology",
            "α8 AI Processor 4K with deep-learning AI Super Upscaling",
            "Audio: 40W 2.2Ch Dolby Atmos with virtual 9.1.2 soundstage",
            "Ports: 4 × HDMI 2.1 (4K@120Hz, ALLM, VRR), 2 × USB, Optical, Wi-Fi"
        ],
        "photo": "assets/smart-tvs/lg-qned-65-qned85.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6578/6578192_sd.jpg",
        "ref": "https://www.lg.com/uk/tvs/qned-tvs/",
        "badge": "Precision Dimming"
    },
    {
        "brand": "LG",
        "series": "QNED",
        "model": "75\" QNED85 MiniLED 4K 120Hz TV",
        "size": "75\"",
        "summary": "75-inch theater-scale QNED Mini LED with blazing brightness and 120Hz gaming.",
        "specs": [
            "Screen size: 75\" (189 cm) · 4K QNED Mini LED (3840 × 2160)",
            "High peak brightness punch cuts through daylight and bright room lights",
            "Native 120Hz refresh rate with FreeSync Premium & 4 × HDMI 2.1",
            "Dolby Vision & Dolby Atmos with Filmmaker Mode for cinema lovers",
            "webOS 24 with multi-user profiles, Magic Remote & voice search",
            "Ultra-slim design with two-way adjustable stand"
        ],
        "photo": "assets/smart-tvs/lg-qned-75-qned85.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6578/6578180_sd.jpg",
        "ref": "https://www.lg.com/uk/tvs/qned-tvs/",
        "badge": "75\" Mini LED"
    },
    {
        "brand": "LG",
        "series": "QNED",
        "model": "86\" QNED85 MiniLED 4K 120Hz TV",
        "size": "86\"",
        "summary": "86-inch stadium-scale QNED Mini LED TV for expansive private lounges.",
        "specs": [
            "Screen size: 86\" (218 cm) · 4K QNED Mini LED (3840 × 2160)",
            "Enormous screen size combined with Mini LED contrast & Quantum Dot purity",
            "α8 AI Processor 4K Gen7 with AI Picture Pro & AI Sound Pro",
            "120Hz high frame rate with 4 × HDMI 2.1 ports & Game Optimizer",
            "Audio: 40W 2.2Ch with genuine Dolby Atmos multi-channel processing",
            "Connectivity: 4 × HDMI 2.1, 2 × USB, Optical, Ethernet, Wi-Fi"
        ],
        "photo": "assets/smart-tvs/lg-qned-86-qned85.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6578/6578191_sd.jpg",
        "ref": "https://www.lg.com/uk/tvs/qned-tvs/",
        "badge": "86\" QNED Giant"
    },
    {
        "brand": "LG",
        "series": "QNED",
        "model": "98\" QNED89T Supersize 4K 120Hz TV",
        "size": "98\"",
        "summary": "Massive 98-inch (2.48m) Quantum Dot NanoCell display delivering full stadium immersion.",
        "specs": [
            "Screen size: 98\" (248 cm diagonal) · 4K QNED (3840 × 2160)",
            "Supersize Quantum Dot NanoCell panel with vibrant billion-color gamut",
            "Native 120Hz high refresh rate with α8 AI Processor 4K",
            "AI Super Upscaling specifically tuned for 98\" giant viewing distance",
            "Audio: 40W 2.2Ch Dolby Atmos with AI Acoustic Tuning",
            "Heavy-duty dual base stand with integrated cable routing"
        ],
        "photo": "assets/smart-tvs/lg-qned-98-qned89t.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6578/6578182_sd.jpg",
        "ref": "https://www.lg.com/uk/tvs/qned-tvs/",
        "badge": "98\" QNED Colossus"
    },
    {
        "brand": "TCL",
        "series": "GOOGLE TV",
        "model": "50\" P755 4K HDR Google TV",
        "size": "50\"",
        "summary": "50-inch 4K HDR Google TV with Dolby Vision, Dolby Atmos, AiPQ 3.0 and hands-free voice.",
        "specs": [
            "Screen size: 50\" (127 cm) · 4K Ultra HD (3840 × 2160)",
            "Smart platform: Google TV with Google Assistant voice control & Chromecast built-in",
            "HDR formats: Dolby Vision, HDR10+ and HLG with dynamic metadata",
            "Processor: AiPQ Engine 3.0 optimizes clarity, contrast, motion and color in real time",
            "Audio: 20W stereo with Dolby Atmos & DTS Virtual:X 3D sound",
            "Ports: 3 × HDMI (eARC/ALLM), 1 × USB 3.0, Wi-Fi 5 & Bluetooth 5.0"
        ],
        "photo": "assets/smart-tvs/tcl-google-50-p755.jpg",
        "fallbackPhoto": "https://aws-obg-image-lb-3.tcl.com/content/dam/brandsite/product/tv/p/p755/id/50-2.jpg",
        "ref": "https://www.tcl.com/global/en/tvs/p755",
        "badge": "Google TV 4K"
    },
    {
        "brand": "TCL",
        "series": "GOOGLE TV",
        "model": "55\" P635 / P745 4K Google TV",
        "size": "55\"",
        "summary": "55-inch metallic bezel-less 4K Google TV with Game Master and Wide Color Gamut.",
        "specs": [
            "Screen size: 55\" (139 cm) · 4K Ultra HD (3840 × 2160)",
            "Metallic bezel-less design with slim profile and premium build",
            "Wide Color Gamut (93% DCI-P3) renders vivid cinematic tones",
            "Game Master 2.0 with ALLM (Auto Low Latency Mode) under 10ms",
            "Hands-Free Voice Control: Talk directly to your TV via \"Hey Google\"",
            "Connectivity: 3 × HDMI (eARC), 1 × USB, Optical, Ethernet, Wi-Fi"
        ],
        "photo": "assets/smart-tvs/tcl-google-55-p635.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6579/6579460_sd.jpg",
        "ref": "https://www.tcl.com/global/en/tvs",
        "badge": "Hands-Free Voice"
    },
    {
        "brand": "TCL",
        "series": "GOOGLE TV",
        "model": "65\" P755 4K HDR Google TV",
        "size": "65\"",
        "summary": "65-inch high-performance 4K HDR Google TV with MEMC 60Hz and Onkyo sound.",
        "specs": [
            "Screen size: 65\" (165 cm) · 4K Ultra HD (3840 × 2160)",
            "MEMC motion estimation algorithm eliminates blur in fast sports action",
            "Dolby Vision & Dolby Atmos certified for cinematic immersion",
            "Google TV smart hub with customized user profiles & kids mode",
            "Audio: 20W with Dolby Audio & DTS-HD master audio decoding",
            "Ports: 3 × HDMI (eARC, ALLM), 1 × USB, Optical, Wi-Fi 5"
        ],
        "photo": "assets/smart-tvs/tcl-google-65-p755.jpg",
        "fallbackPhoto": "https://aws-obg-image-lb-1.tcl.com/content/dam/brandsite/product/tv/p/p755/id/2.jpg",
        "ref": "https://www.tcl.com/global/en/tvs/p755",
        "badge": "MEMC Motion"
    },
    {
        "brand": "TCL",
        "series": "GOOGLE TV",
        "model": "75\" P745 4K HDR Google TV 120Hz DLG",
        "size": "75\"",
        "summary": "75-inch grand entertainment screen with 120Hz Game Accelerator and Dolby Atmos.",
        "specs": [
            "Screen size: 75\" (189 cm) · 4K Ultra HD (3840 × 2160)",
            "120Hz DLG (Dual Line Gate) Game Accelerator for smooth gaming response",
            "AiPQ Engine 3.0 with AI-Clarity, AI-Color, AI-Motion and AI-Contrast",
            "Dolby Vision IQ automatically adapts picture to changing room lighting",
            "Audio: 30W stereo with Dolby Atmos 3D spatial sound",
            "Connectivity: 3 × HDMI (including eARC), 1 × USB 3.0, Wi-Fi 5"
        ],
        "photo": "assets/smart-tvs/tcl-google-75-p755.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6579/6579463_sd.jpg",
        "ref": "https://www.tcl.com/global/en/tvs",
        "badge": "75\" 120Hz DLG"
    },
    {
        "brand": "TCL",
        "series": "GOOGLE TV",
        "model": "85\" P745 Giant 4K Google TV",
        "size": "85\"",
        "summary": "85-inch mammoth 4K Google TV bringing stadium sports and movies into your home.",
        "specs": [
            "Screen size: 85\" (215 cm) · 4K Ultra HD (3840 × 2160)",
            "Massive 2.15-meter display with metallic frameless architecture",
            "AiPQ 3.0 upscaling makes cable and YouTube video crisp on 85 inches",
            "Google TV platform with Google Duo/Meet video calls support (USB webcam)",
            "Audio: 30W with Dolby Atmos & DTS Virtual:X spatial surround",
            "Ports: 3 × HDMI (eARC), 2 × USB, Optical audio, LAN, Wi-Fi 5"
        ],
        "photo": "assets/smart-tvs/tcl-google-85-p745.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6579/6579461_sd.jpg",
        "ref": "https://www.tcl.com/global/en/tvs",
        "badge": "85\" Stadium Size"
    },
    {
        "brand": "TCL",
        "series": "GOOGLE TV",
        "model": "98\" P745 Supersize 144Hz 4K Google TV",
        "size": "98\"",
        "summary": "98-inch titan featuring native 144Hz VRR panel, Onkyo 2.1 Hi-Fi audio and Game Master Pro.",
        "specs": [
            "Screen size: 98\" (248 cm diagonal) · 4K Ultra HD (3840 × 2160)",
            "Native 144Hz VRR high refresh rate panel with AMD FreeSync Premium Pro",
            "Audio: ONKYO 2.1 Hi-Fi Sound System with integrated 20W subwoofer (60W total)",
            "AiPQ Processor 3.0 with deep-learning HDR tone mapping",
            "4 × HDMI (including 2 × HDMI 2.1 4K@144Hz, eARC, ALLM)",
            "Solid dual steel legs with integrated cable management"
        ],
        "photo": "assets/smart-tvs/tcl-google-98-p745.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6579/6579450_bd.jpg",
        "ref": "https://www.tcl.com/global/en/tvs",
        "badge": "98\" 144Hz ONKYO"
    },
    {
        "brand": "TCL",
        "series": "QLED",
        "model": "50\" C645 / C655 4K QLED Smart TV",
        "size": "50\"",
        "summary": "50-inch Quantum Dot Google TV with over 1 billion colors, Dolby Vision and AiPQ 3.0.",
        "specs": [
            "Screen size: 50\" (127 cm) · 4K QLED (3840 × 2160)",
            "Quantum Dot Technology with 95% DCI-P3 color gamut coverage",
            "Dolby Vision & HDR10+ with AiPQ Engine 3.0 color grading",
            "Game Master 2.0 with AMD FreeSync & low input latency",
            "Audio: 20W stereo with Dolby Atmos & DTS Virtual:X",
            "Ports: 3 × HDMI (eARC/ALLM), 1 × USB 3.0, Optical, Wi-Fi 5"
        ],
        "photo": "assets/smart-tvs/tcl-qled-50-c655.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6579/6579462_sd.jpg",
        "ref": "https://www.tcl.com/global/en/tvs",
        "badge": "Quantum Dot"
    },
    {
        "brand": "TCL",
        "series": "QLED",
        "model": "55\" C655 4K QLED with ONKYO 2.1 Audio",
        "size": "55\"",
        "summary": "55-inch QLED TV featuring built-in ONKYO 2.1 Hi-Fi subwoofer sound system.",
        "specs": [
            "Screen size: 55\" (139 cm) · 4K QLED (3840 × 2160)",
            "T-Screen Pro panel with 5x contrast enhancement and 178° viewing angle",
            "Audio: ONKYO 2.1 Hi-Fi audio with built-in rear subwoofer (35W)",
            "AiPQ Pro Processor with AI scene recognition",
            "Google TV with hands-free voice, AirPlay 2 and Miracast",
            "Ports: 3 × HDMI (eARC), 1 × USB 3.0, Optical, Ethernet, Wi-Fi"
        ],
        "photo": "assets/smart-tvs/tcl-qled-55-c655.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6579/6579457_sd.jpg",
        "ref": "https://www.tcl.com/global/en/tvs",
        "badge": "ONKYO 2.1 Subwoofer"
    },
    {
        "brand": "TCL",
        "series": "QLED",
        "model": "65\" C755 (MQLED80) QD-Mini LED 144Hz",
        "size": "65\"",
        "summary": "65-inch QD-Mini LED TV with 500+ local dimming zones, 1300 nits and 144Hz VRR.",
        "specs": [
            "Screen size: 65\" (165 cm) · 4K QD-Mini LED (3840 × 2160)",
            "QD-Mini LED technology with 500+ precise full-array local dimming zones",
            "Peak brightness: 1300 nits with IMAX Enhanced & Dolby Vision IQ",
            "144Hz native refresh rate with Game Master Pro 2.0 & FreeSync Premium Pro",
            "Audio: ONKYO 2.1 Hi-Fi sound system with Dolby Atmos (50W)",
            "Ports: 4 × HDMI (2 × HDMI 2.1 4K@144Hz), 2 × USB, Wi-Fi 5"
        ],
        "photo": "assets/smart-tvs/tcl-qled-65-c755.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6579/6579453_sd.jpg",
        "ref": "https://www.tcl.com/global/en/tvs",
        "badge": "QD-Mini LED 144Hz"
    },
    {
        "brand": "TCL",
        "series": "QLED",
        "model": "75\" C855 Premium QD-Mini LED 144Hz",
        "size": "75\"",
        "summary": "75-inch top-tier QD-Mini LED with 2,160 dimming zones and blinding 3,500 nits peak.",
        "specs": [
            "Screen size: 75\" (189 cm) · 4K QD-Mini LED (3840 × 2160)",
            "2,160 individual Mini LED local dimming zones for zero blooming & OLED-black depth",
            "Peak brightness: 3,500 nits with HDR Premium 3500 & Anti-Glare coating",
            "144Hz VRR with AiPQ Pro Processor and Game Bar dashboard",
            "Audio: ONKYO 2.1.2 60W sound system with up-firing Atmos speakers",
            "Connectivity: 4 × HDMI (2 × HDMI 2.1 4K@144Hz), 2 × USB, Wi-Fi 6"
        ],
        "photo": "assets/smart-tvs/tcl-qled-75-c855.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6579/6579442_sd.jpg",
        "ref": "https://www.tcl.com/global/en/tvs",
        "badge": "2160 Dimming Zones"
    },
    {
        "brand": "TCL",
        "series": "QLED",
        "model": "85\" C755 QD-Mini LED 144Hz 4K TV",
        "size": "85\"",
        "summary": "85-inch mammoth QD-Mini LED screen with 800+ zones, 144Hz VRR and Onkyo audio.",
        "specs": [
            "Screen size: 85\" (215 cm) · 4K QD-Mini LED (3840 × 2160)",
            "800+ local dimming zones delivering exceptional contrast and 1300 nits peak",
            "Quantum Dot color filter with over 1 billion pure colors (96% DCI-P3)",
            "144Hz high frame rate with 2 × HDMI 2.1 ports for PC/console master gaming",
            "Audio: ONKYO 2.1 Hi-Fi with integrated rear bass woofer",
            "Ports: 4 × HDMI (2 × HDMI 2.1, eARC), 2 × USB, Optical, Wi-Fi"
        ],
        "photo": "assets/smart-tvs/tcl-qled-85-c755.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6579/6579455_bd.jpg",
        "ref": "https://www.tcl.com/global/en/tvs",
        "badge": "85\" QD-Mini LED"
    },
    {
        "brand": "TCL",
        "series": "QLED",
        "model": "98\" C655 / C755 Giant QLED 144Hz",
        "size": "98\"",
        "summary": "Colossal 98-inch (248 cm) QLED display with 144Hz native refresh rate and Onkyo audio.",
        "specs": [
            "Screen size: 98\" (248 cm diagonal) · 4K QLED (3840 × 2160)",
            "Quantum Dot color technology on a massive 98-inch cinema surface",
            "Native 144Hz refresh rate with AMD FreeSync Premium Pro",
            "Audio: ONKYO 2.1 Sound System (60W) with dedicated subwoofer",
            "AiPQ Pro Processor automatically enhances clarity and HDR gradation",
            "Ports: 4 × HDMI (2 × HDMI 2.1 4K@144Hz), 2 × USB, Wi-Fi 5"
        ],
        "photo": "assets/smart-tvs/tcl-qled-98-c655.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6580/6580694_sd.jpg",
        "ref": "https://www.tcl.com/global/en/tvs",
        "badge": "98\" QLED Giant"
    },
    {
        "brand": "TCL",
        "series": "QLED",
        "model": "115\" X955 Max / QM891G Flagship QD-Mini LED",
        "size": "115\"",
        "summary": "The World's Largest QD-Mini LED TV: 115-inch (2.92m) titan with 20,000+ dimming zones and 5000 nits.",
        "specs": [
            "Screen size: 115\" (292 cm diagonal) · 4K QD-Mini LED (3840 × 2160)",
            "World's Largest QD-Mini LED screen with over 20,000 independent local dimming zones",
            "Peak brightness: 5,000 nits with breakthrough optical lens architecture",
            "Refresh rate: 144Hz VRR with 4K@144Hz gaming and IMAX Enhanced certification",
            "Audio: ONKYO 6.2.2 240W Hi-Fi audio system with dual subwoofers and Atmos up-firers",
            "Connectivity: 4 × HDMI (2 × HDMI 2.1 4K@144Hz, eARC), 2 × USB, Wi-Fi 6"
        ],
        "photo": "assets/smart-tvs/tcl-qled-115-x955max.jpg",
        "fallbackPhoto": "https://us.tcl.com/cdn/shop/files/02115QM891G-UI_Front.png?v=1764039723&width=1500",
        "ref": "https://www.tcl.com/global/en/tvs/x955",
        "badge": "115\" World's Largest QD-Mini LED"
    },
    {
        "brand": "Hisense",
        "series": "VIDAA",
        "model": "50\" A6K 4K VIDAA Smart TV",
        "size": "50\"",
        "summary": "50-inch 4K UHD Smart TV powered by lightning-fast VIDAA U7 OS with Dolby Vision.",
        "specs": [
            "Screen size: 50\" (127 cm) · 4K Ultra HD (3840 × 2160)",
            "Smart OS: VIDAA U7 OS with blazing fast 0.8s boot and instant app switching",
            "HDR: Dolby Vision HDR & HDR10 with dynamic frame contrast",
            "Audio: DTS Virtual:X 3D spatial surround sound (16W)",
            "Direct Full Array LED backlight ensures uniform screen brightness",
            "Ports: 3 × HDMI (eARC/ALLM), 2 × USB, Optical, Wi-Fi & Bluetooth 5.0"
        ],
        "photo": "assets/smart-tvs/hisense-vidaa-50-a6k.jpg",
        "fallbackPhoto": "https://hisense.co.za/wp-content/uploads/2024/07/50-A6K-TV-2023-v2.jpg",
        "ref": "https://hisense.co.za/products/hisense-50a6k-uhd-tv/",
        "badge": "VIDAA U7 OS"
    },
    {
        "brand": "Hisense",
        "series": "VIDAA",
        "model": "55\" A6K 4K VIDAA Smart TV",
        "size": "55\"",
        "summary": "55-inch Direct Full Array 4K TV with AI sports mode, AirPlay 2 and VIDAA Voice.",
        "specs": [
            "Screen size: 55\" (139 cm) · 4K Ultra HD (3840 × 2160)",
            "Precision Colour algorithm maps natural skin tones and deep foliage",
            "AI Sports Mode enhances ball tracking and crowd stadium acoustics",
            "Apple AirPlay 2 and Apple HomeKit built right in",
            "Voice remote with VIDAA Voice & Amazon Alexa integration",
            "Connectivity: 3 × HDMI (eARC), 2 × USB, Optical, Ethernet, Wi-Fi"
        ],
        "photo": "assets/smart-tvs/hisense-vidaa-55-a6k.jpg",
        "fallbackPhoto": "https://hisense.co.za/wp-content/uploads/2024/07/55-A6K-TV-2023-v2.jpg",
        "ref": "https://hisense.co.za/products/hisense-55a6k-uhd-tv/",
        "badge": "Sports Mode"
    },
    {
        "brand": "Hisense",
        "series": "VIDAA",
        "model": "65\" A6N 4K VIDAA Smart TV",
        "size": "65\"",
        "summary": "65-inch 4K AI upscaling television with bezel-less frame and DTS Virtual:X sound.",
        "specs": [
            "Screen size: 65\" (165 cm) · 4K Ultra HD (3840 × 2160)",
            "4K AI Upscaler analyzes individual frames to restore fine textures",
            "Pixel Tuning dynamically adjusts highlight brightness and dark areas",
            "Smooth Motion MEMC eliminates judder during action sequences",
            "Audio: 20W with DTS Virtual:X dialogue clarity boost",
            "Ports: 3 × HDMI (eARC), 2 × USB, Optical, LAN, Wi-Fi"
        ],
        "photo": "assets/smart-tvs/hisense-vidaa-65-a6n.jpg",
        "fallbackPhoto": "https://hisense.co.za/wp-content/uploads/2024/07/A6N-TV-Inlay-65.jpg",
        "ref": "https://hisense.co.za/products/hisense-65a6n-uhd-4k-tv/",
        "badge": "4K AI Upscaler"
    },
    {
        "brand": "Hisense",
        "series": "VIDAA",
        "model": "75\" A6K 4K VIDAA Smart TV",
        "size": "75\"",
        "summary": "75-inch grand living room cinema display with quad-core processor and HDR10+.",
        "specs": [
            "Screen size: 75\" (189 cm) · 4K Ultra HD (3840 × 2160)",
            "Direct Full Array LED panel delivering even backlighting across 75 inches",
            "Quad-core picture processor with low latency Game Mode",
            "VIDAA smart store with YouTube, Netflix, Prime, Disney+ and local African apps",
            "Audio: 30W stereo with DTS Virtual:X multi-room acoustic calibration",
            "Connectivity: 3 × HDMI (eARC/ALLM), 2 × USB, Wi-Fi 5, Bluetooth"
        ],
        "photo": "assets/smart-tvs/hisense-vidaa-75-a6k.jpg",
        "fallbackPhoto": "https://hisense.co.za/wp-content/uploads/2024/07/75-A6K-TV-2023-v2.jpg",
        "ref": "https://hisense.co.za/products/hisense-75a6k-uhd-tv/",
        "badge": "75\" VIDAA"
    },
    {
        "brand": "Hisense",
        "series": "GOOGLE",
        "model": "50\" A6H 4K Google TV",
        "size": "50\"",
        "summary": "50-inch 4K Google TV with personalized profiles, Google Assistant and Chromecast.",
        "specs": [
            "Screen size: 50\" (127 cm) · 4K Ultra HD (3840 × 2160)",
            "Smart platform: Official Google TV with Google Play Store & 10,000+ apps",
            "Voice control: Voice remote with Google Assistant built-in",
            "HDR formats: Dolby Vision HDR & HDR10 with dynamic scene tuning",
            "Game Mode Plus with ALLM & VRR 60Hz",
            "Ports: 3 × HDMI (eARC/ALLM), 2 × USB, Optical, Wi-Fi & Bluetooth"
        ],
        "photo": "assets/smart-tvs/hisense-google-50-a6h.jpg",
        "fallbackPhoto": "https://hisense.co.za/wp-content/uploads/2024/07/A6H-50.jpg",
        "ref": "https://hisense.co.za/products/hisense-50a6h-uhd-4k-tv/",
        "badge": "Google TV 4K"
    },
    {
        "brand": "Hisense",
        "series": "GOOGLE",
        "model": "65\" A7K 4K Google TV",
        "size": "65\"",
        "summary": "65-inch living room 4K Google TV with Game Mode Plus and hands-free voice.",
        "specs": [
            "Screen size: 65\" (165 cm) · 4K Ultra HD (3840 × 2160)",
            "AI Sports & Cinema modes dynamically tune audio and color temperature",
            "Direct Full Array LED backlighting for uniform contrast across screen",
            "Far-field microphone array: Ask Google to search films without picking up remote",
            "Audio: 20W stereo with Dolby Atmos & DTS Virtual:X",
            "Ports: 3 × HDMI (eARC/ALLM), 2 × USB, Wi-Fi 5, Bluetooth 5.1"
        ],
        "photo": "assets/smart-tvs/hisense-google-65-a7kq.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6594/6594980_sd.jpg",
        "ref": "https://hisense.com/",
        "badge": "Far-Field Voice"
    },
    {
        "brand": "Hisense",
        "series": "GOOGLE",
        "model": "75\" A7K 4K Google TV",
        "size": "75\"",
        "summary": "75-inch grand scale Google TV with Dolby Vision, Dolby Atmos and metallic bezel.",
        "specs": [
            "Screen size: 75\" (189 cm) · 4K Ultra HD (3840 × 2160)",
            "Imposing 75-inch panel with ultra-thin metallic floating frame",
            "Google TV personalized content recommendations for every family member",
            "4K AI Upscaling restores SD and HD streaming content to near-4K detail",
            "Audio: 30W with Dolby Atmos and dialogue enhancement",
            "Ports: 3 × HDMI (eARC), 2 × USB, Optical, Ethernet, Wi-Fi"
        ],
        "photo": "assets/smart-tvs/hisense-google-75-a7kq.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6621/6621194_sd.jpg",
        "ref": "https://hisense.com/",
        "badge": "75\" Google TV"
    },
    {
        "brand": "Hisense",
        "series": "QLED",
        "model": "50\" E7K / E7N 4K QLED TV",
        "size": "50\"",
        "summary": "50-inch Quantum Dot QLED TV with over 1 billion colors, Dolby Vision and Game Mode.",
        "specs": [
            "Screen size: 50\" (127 cm) · 4K QLED (3840 × 2160)",
            "Quantum Dot Colour technology creates rich, pure and natural primary colors",
            "Dolby Vision HDR, HDR10+ and HLG with dynamic metadata",
            "Game Mode Plus with ALLM and VRR 60Hz",
            "Audio: 20W stereo with Dolby Atmos & DTS Virtual:X",
            "Ports: 3 × HDMI (eARC), 2 × USB, Optical, Wi-Fi, Bluetooth"
        ],
        "photo": "assets/smart-tvs/hisense-qled-50-e7nq.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6621/6621192_sd.jpg",
        "ref": "https://hisense.com/",
        "badge": "Quantum Dot QLED"
    },
    {
        "brand": "Hisense",
        "series": "QLED",
        "model": "55\" E7N Pro 144Hz 4K QLED Gaming TV",
        "size": "55\"",
        "summary": "55-inch 144Hz Game Mode Pro QLED TV with AMD FreeSync Premium and built-in subwoofer.",
        "specs": [
            "Screen size: 55\" (139 cm) · 4K QLED (3840 × 2160)",
            "Native 144Hz refresh rate with 144Hz Game Mode Pro & AMD FreeSync Premium",
            "Quantum Dot technology covering over 95% DCI-P3 color space",
            "Audio: 40W 2.1Ch with built-in subwoofer & Dolby Atmos",
            "Hi-View Engine with real-time AI picture processing",
            "Ports: 4 × HDMI (2 × HDMI 2.1 4K@144Hz, eARC), 2 × USB"
        ],
        "photo": "assets/smart-tvs/hisense-qled-55-e7n-pro.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6621/6621190_sd.jpg",
        "ref": "https://hisense.com/",
        "badge": "144Hz Game Mode Pro"
    },
    {
        "brand": "Hisense",
        "series": "QLED",
        "model": "65\" E7NQ Pro 144Hz 4K QLED Gaming TV",
        "size": "65\"",
        "summary": "65-inch high-refresh 144Hz QLED with Dolby Vision IQ and 2.1 channel audio.",
        "specs": [
            "Screen size: 65\" (165 cm) · 4K QLED (3840 × 2160)",
            "144Hz native refresh rate with Game Bar status dashboard",
            "Dolby Vision IQ dynamically adapts HDR brightness to ambient room lux",
            "Audio: 40W 2.1Ch with integrated rear bass subwoofer",
            "Full Array Local Dimming enhances contrast depth across games and movies",
            "Ports: 4 × HDMI (including 2 × HDMI 2.1 4K@144Hz), 2 × USB"
        ],
        "photo": "assets/smart-tvs/hisense-qled-65-e7n-pro.png",
        "fallbackPhoto": "https://www.hisense.es/wp-content/uploads/2023/12/E7-PRO-55-75.png",
        "ref": "https://www.hisense.es/televisores/65e7nq-pro/",
        "badge": "Subwoofer Built-In"
    },
    {
        "brand": "Hisense",
        "series": "QLED",
        "model": "75\" E7K Pro 144Hz 4K QLED Gaming TV",
        "size": "75\"",
        "summary": "75-inch grand scale 144Hz QLED gaming display with Hi-View Engine and FreeSync.",
        "specs": [
            "Screen size: 75\" (189 cm) · 4K QLED (3840 × 2160)",
            "Quantum Dot color technology across an expansive 75-inch surface",
            "144Hz VRR and ALLM gaming with ultra-low 5ms response time",
            "Audio: 50W 2.1Ch with Dolby Atmos and DTS:X support",
            "Hi-View Engine picture processor with scene-by-scene AI optimization",
            "Ports: 4 × HDMI (2 × HDMI 2.1 4K@144Hz, eARC), 2 × USB, Wi-Fi"
        ],
        "photo": "assets/smart-tvs/hisense-qled-75-e7k-pro.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6621/6621198_sd.jpg",
        "ref": "https://hisense.com/",
        "badge": "75\" 144Hz QLED"
    },
    {
        "brand": "Hisense",
        "series": "QLED",
        "model": "85\" E7K Pro 144Hz 4K QLED Gaming TV",
        "size": "85\"",
        "summary": "85-inch mammoth QLED display with 144Hz refresh rate, IMAX Enhanced and Dolby Atmos.",
        "specs": [
            "Screen size: 85\" (215 cm) · 4K QLED (3840 × 2160)",
            "Massive 85-inch Quantum Dot panel with over 1 billion color tones",
            "144Hz Game Mode Pro with AMD FreeSync Premium Pro",
            "Audio: 50W 2.1Ch with integrated subwoofer and DTS Virtual:X",
            "Low Blue Light and flicker-free TÜV Rheinland eye comfort certification",
            "Ports: 4 × HDMI (2 × HDMI 2.1 4K@144Hz), 2 × USB, Optical, Wi-Fi"
        ],
        "photo": "assets/smart-tvs/hisense-qled-85-e7n-pro.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6621/6621200_sd.jpg",
        "ref": "https://hisense.com/",
        "badge": "85\" 144Hz Gaming"
    },
    {
        "brand": "Hisense",
        "series": "QLED",
        "model": "100\" 100E7NQ Pro Giant 144Hz QLED TV",
        "size": "100\"",
        "summary": "Century-class 100-inch (2.54m) giant QLED television with 144Hz VRR and 2.1 audio.",
        "specs": [
            "Screen size: 100\" (254 cm diagonal) · 4K QLED (3840 × 2160)",
            "Massive 2.54-meter cinema experience with Quantum Dot color fidelity",
            "144Hz native refresh rate with Game Mode Pro & FreeSync Premium",
            "Full Array Local Dimming with high peak brightness for HDR movies",
            "Audio: 50W 2.1Ch with integrated subwoofer and Dolby Atmos",
            "Heavy-duty dual architectural metal stand legs with cable channel"
        ],
        "photo": "assets/smart-tvs/hisense-qled-100-e7nq-pro.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6621/6621206_sd.jpg",
        "ref": "https://hisense.com/",
        "badge": "100\" Giant QLED"
    },
    {
        "brand": "Hisense",
        "series": "ULED",
        "model": "55\" U7K 4K ULED Smart TV",
        "size": "55\"",
        "summary": "55-inch Hisense ULED TV with Quantum Dot, Full Array Local Dimming and Hi-View Engine.",
        "specs": [
            "Screen size: 55\" (139 cm) · 4K ULED (3840 × 2160)",
            "Hisense ULED proprietary image enhancement: Ultra Color, Ultra Contrast, Ultra Motion",
            "Full Array Local Dimming with 1000 nits peak brightness",
            "Native 144Hz refresh rate with Game Mode Pro & FreeSync Premium",
            "Audio: 40W 2.1Ch with Dolby Atmos & DTS:X",
            "Ports: 4 × HDMI (2 × HDMI 2.1 4K@144Hz), 2 × USB, Wi-Fi 6"
        ],
        "photo": "assets/smart-tvs/hisense-uled-55-u7k.jpg",
        "fallbackPhoto": "https://hisense.co.za/wp-content/uploads/2024/07/55-U7K-TV-2023.jpg",
        "ref": "https://hisense.co.za/products/hisense-55u7k-mini-led-uled-4k-tv/",
        "badge": "1000 Nits ULED"
    },
    {
        "brand": "Hisense",
        "series": "ULED",
        "model": "65\" U7N 4K ULED Smart TV",
        "size": "65\"",
        "summary": "65-inch ULED TV with 240+ dimming zones, 1500 nits peak and IMAX Enhanced audio.",
        "specs": [
            "Screen size: 65\" (165 cm) · 4K ULED (3840 × 2160)",
            "240+ local dimming zones with 1500 nits peak luminance",
            "Hi-View Engine PRO with dynamic contrast and depth enhancement",
            "144Hz native refresh rate with 4 × HDMI (2 × HDMI 2.1 4K@144Hz)",
            "IMAX Enhanced & Filmmaker Mode for authentic studio film experience",
            "Audio: 50W 2.1Ch with dedicated rear subwoofer and Dolby Atmos"
        ],
        "photo": "assets/smart-tvs/hisense-uled-65-u7nq.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6577/6577010_sd.jpg",
        "ref": "https://hisense.com/",
        "badge": "IMAX Enhanced"
    },
    {
        "brand": "Hisense",
        "series": "ULED",
        "model": "75\" U7K 4K ULED Smart TV",
        "size": "75\"",
        "summary": "75-inch grand ULED television with Quantum Dot, 144Hz gaming and Dolby Vision IQ.",
        "specs": [
            "Screen size: 75\" (189 cm) · 4K ULED (3840 × 2160)",
            "Over 300+ local dimming zones delivering high contrast and deep black levels",
            "Quantum Dot color technology with 96% DCI-P3 color coverage",
            "144Hz Game Mode Pro with ALLM, VRR & AMD FreeSync Premium",
            "Audio: 50W 2.1Ch with integrated subwoofer and clear voice tuning",
            "Ports: 4 × HDMI (2 × HDMI 2.1, eARC), 2 × USB, Wi-Fi 6E"
        ],
        "photo": "assets/smart-tvs/hisense-uled-75-u7nq.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6577/6577008_sd.jpg",
        "ref": "https://hisense.com/",
        "badge": "75\" ULED"
    },
    {
        "brand": "Hisense",
        "series": "MINI LED",
        "model": "55\" U8K / U8N Mini-LED ULED TV",
        "size": "55\"",
        "summary": "55-inch Mini-LED powerhouse with 1000+ dimming zones, 3000 nits peak and 144Hz.",
        "specs": [
            "Screen size: 55\" (139 cm) · 4K Mini-LED ULED (3840 × 2160)",
            "Mini-LED backlighting with 1000+ local dimming zones for extreme black levels",
            "Incredible 3000 nits peak brightness with Anti-Glare Low Reflection screen",
            "144Hz native refresh rate with 144Hz Game Mode Pro and FreeSync Premium Pro",
            "Audio: 50W 2.1.2 multi-channel Dolby Atmos with up-firing height speakers",
            "Connectivity: 4 × HDMI (2 × HDMI 2.1 4K@144Hz), 2 × USB, Wi-Fi 6E"
        ],
        "photo": "assets/smart-tvs/hisense-miniled-55-u8kq.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6577/6577001_sd.jpg",
        "ref": "https://hisense.com/",
        "badge": "3000 Nits Mini-LED"
    },
    {
        "brand": "Hisense",
        "series": "MINI LED",
        "model": "65\" U8N Mini-LED ULED TV",
        "size": "65\"",
        "summary": "65-inch flagship Mini-LED with 1600+ dimming zones, Hi-View Engine PRO and 3000 nits.",
        "specs": [
            "Screen size: 65\" (165 cm) · 4K Mini-LED ULED (3840 × 2160)",
            "1600+ local dimming zones delivering OLED-like black depth with 3000 nits punch",
            "Hi-View Engine PRO processor with deep-learning AI picture engine",
            "IMAX Enhanced, Dolby Vision IQ & Filmmaker Mode for purist cinema reproduction",
            "Audio: 50W 2.1.2 multi-channel sound with dedicated upward spatial speakers",
            "Ports: 4 × HDMI (2 × HDMI 2.1 4K@144Hz), 2 × USB, Wi-Fi 6E"
        ],
        "photo": "assets/smart-tvs/hisense-miniled-65-u8nq.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6576/6576998_sd.jpg",
        "ref": "https://hisense.com/",
        "badge": "1600+ Zones"
    },
    {
        "brand": "Hisense",
        "series": "MINI LED",
        "model": "75\" U8N Mini-LED ULED TV",
        "size": "75\"",
        "summary": "75-inch theater-scale Mini-LED with 2000+ local dimming zones and 3000 nits peak.",
        "specs": [
            "Screen size: 75\" (189 cm) · 4K Mini-LED ULED (3840 × 2160)",
            "2000+ precision Mini-LED dimming zones for zero halo and total light control",
            "Native 144Hz refresh rate with full AMD FreeSync Premium Pro certification",
            "Audio: 50W 2.1.2 multi-channel Dolby Atmos with built-in subwoofer",
            "Anti-Reflective screen coating virtually eliminates room reflections",
            "Ports: 4 × HDMI (2 × HDMI 2.1 4K@144Hz, eARC), 2 × USB, Wi-Fi 6E"
        ],
        "photo": "assets/smart-tvs/hisense-miniled-75-u8nq.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6577/6577004_sd.jpg",
        "ref": "https://hisense.com/",
        "badge": "75\" Mini-LED"
    },
    {
        "brand": "Hisense",
        "series": "MINI LED",
        "model": "85\" U8N Mini-LED ULED TV",
        "size": "85\"",
        "summary": "85-inch mammoth flagship Mini-LED with 2400+ dimming zones and 50W audio.",
        "specs": [
            "Screen size: 85\" (215 cm) · 4K Mini-LED ULED (3840 × 2160)",
            "2400+ Mini-LED dimming zones on an imposing 2.15-meter screen",
            "Extreme 3000 nits peak brightness for dazzling sunlight and firework highlights",
            "144Hz native refresh rate with 4 × HDMI (2 × HDMI 2.1 4K@144Hz)",
            "Audio: 50W 2.1.2 multi-channel sound with Dolby Atmos & DTS:X",
            "Solid metal base with integrated cable management"
        ],
        "photo": "assets/smart-tvs/hisense-miniled-85-uxkq.jpg",
        "fallbackPhoto": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6577/6577020_bd.jpg",
        "ref": "https://hisense.com/",
        "badge": "85\" Mini-LED Titan"
    },
    {
        "brand": "Hisense",
        "series": "MINI LED",
        "model": "100\" 100U7K / 100U8K / UX Mini-LED TV",
        "size": "100\"",
        "summary": "100-inch (2.54m) cinema colossus with 1600+ Mini-LED zones and CineStage X 4.1.2 audio.",
        "specs": [
            "Screen size: 100\" (254 cm diagonal) · 4K Mini-LED ULED (3840 × 2160)",
            "Massive 2.54-meter screen with 1600+ Mini-LED dimming zones and 2500 nits peak",
            "144Hz native refresh rate with Game Mode Pro & FreeSync Premium Pro",
            "Audio: CineStage X Surround 4.1.2 multi-speaker system with 82W output",
            "IMAX Enhanced, Dolby Vision IQ & Filmmaker Mode for true private cinema",
            "Connectivity: 4 × HDMI (2 × HDMI 2.1 4K@144Hz), 2 × USB, Wi-Fi 6E"
        ],
        "photo": "assets/smart-tvs/hisense-miniled-100-u7kq.jpg",
        "fallbackPhoto": "https://hisense.co.za/wp-content/uploads/2024/07/100U7K-front-with-feature.jpg",
        "ref": "https://hisense.com/",
        "badge": "100\" Mini-LED Cinema"
    }
];

  // Helper safe escaping
  function safe(val) {
    if (val === null || val === undefined) return '';
    return String(val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // =========================================================================
  // DOM & FILTERING
  // =========================================================================
  window.GMAX_PRODUCT_DATA = window.GMAX_PRODUCT_DATA || {};
  window.GMAX_PRODUCT_DATA.tv = { products: tvProducts };

  const brands = ['All brands', 'Samsung', 'LG', 'TCL', 'Hisense'];

  const brandSeriesMap = {
    'All brands': [
      'All technologies',
      'CRYSTAL',
      'OLED',
      'QLED',
      'Neo QLED',
      'LG UHD AI ThinQ',
      'QNED',
      'GOOGLE TV',
      'VIDAA',
      'GOOGLE',
      'ULED',
      'MINI LED'
    ],
    'Samsung': ['All Samsung', 'CRYSTAL', 'OLED', 'QLED', 'Neo QLED'],
    'LG': ['All LG', 'LG UHD AI ThinQ', 'OLED', 'QNED'],
    'TCL': ['All TCL', 'GOOGLE TV', 'QLED'],
    'Hisense': ['All Hisense', 'VIDAA', 'GOOGLE', 'QLED', 'ULED', 'MINI LED']
  };

  const sizes = ['All sizes', '50"', '55"', '65"', '75"', '85"', '98" - 115"'];

  let selectedBrand = 'All brands';
  let selectedSeries = 'All technologies';
  let selectedSize = 'All sizes';

  const brandFilters = document.getElementById('tv-brand-filters');
  const seriesFilters = document.getElementById('tv-series-filters');
  const sizeFilters = document.getElementById('tv-size-filters');
  const searchInput = document.getElementById('tv-search');
  const countEl = document.getElementById('tv-count');
  const gridEl = document.getElementById('tv-grid');

  function renderFilterGroup(container, items, attr, current) {
    if (!container) return;
    container.innerHTML = items.map(item => {
      const active = item.toLowerCase() === current.toLowerCase();
      return `<button type="button" class="appliance-filter${active ? ' active' : ''}" data-${attr}="${safe(item)}">${safe(item)}</button>`;
    }).join('');
  }

  function updateSeriesOptions() {
    const list = brandSeriesMap[selectedBrand] || brandSeriesMap['All brands'];
    const found = list.some(s => s.toLowerCase() === selectedSeries.toLowerCase());
    if (!found) {
      selectedSeries = list[0];
    }
    renderFilterGroup(seriesFilters, list, 'series', selectedSeries);
  }

  function render() {
    if (!gridEl) return;
    const q = (searchInput ? searchInput.value : '').trim().toLowerCase();

    const visible = tvProducts.filter(item => {
      // Brand filter
      const matchBrand = selectedBrand === 'All brands' || item.brand.toLowerCase() === selectedBrand.toLowerCase();

      // Series / Tech filter
      let matchSeries = true;
      if (selectedSeries !== 'All technologies' && !selectedSeries.startsWith('All ')) {
        matchSeries = item.series.toLowerCase() === selectedSeries.toLowerCase();
      }

      // Size filter
      let matchSize = true;
      if (selectedSize !== 'All sizes') {
        if (selectedSize === '98" - 115"') {
          const num = parseInt(item.size, 10);
          matchSize = num >= 97;
        } else {
          matchSize = item.size.toLowerCase() === selectedSize.toLowerCase();
        }
      }

      // Search query
      const hay = `${item.brand} ${item.series} ${item.model} ${item.size} ${item.summary} ${item.specs.join(' ')}`.toLowerCase();
      const matchSearch = !q || hay.includes(q);

      return matchBrand && matchSeries && matchSize && matchSearch;
    });

    if (countEl) {
      countEl.textContent = `Showing ${visible.length} of ${tvProducts.length} Smart TVs (Samsung, LG, TCL & Hisense)`;
    }

    gridEl.innerHTML = visible.map(tv => {
      const detailUrl = `product-specifications.html?kind=tv&id=${tvProducts.indexOf(tv)}`;
      return `
      <article class="appliance-card tv-card product-card">
        <figure class="appliance-photo">
          <a class="product-photo-link" href="${detailUrl}" target="_blank" rel="noopener" aria-label="Open full specifications for ${safe(tv.brand + ' ' + tv.model)}">
            <div class="appliance-image">
            <img src="${safe(tv.photo)}" alt="${safe(tv.brand + ' ' + tv.model)}" loading="lazy" onerror="if(this.src!=='${safe(tv.fallbackPhoto)}'){this.src='${safe(tv.fallbackPhoto)}';}">
            </div>
          </a>
        </figure>
        <div class="appliance-card-content">
          <h3>${safe(tv.brand + ' ' + tv.model)}</h3>
          <p class="appliance-summary">${safe(tv.summary)}</p>
          <a class="tv-order-button product-spec-button" href="${detailUrl}" target="_blank" rel="noopener">ORDER NOW <span>↗</span></a>
        </div>
      </article>`;
    }).join('');

    gridEl.hidden = visible.length === 0;
    let empty = document.getElementById('no-tv-results');
    if (!empty) {
      empty = document.createElement('p');
      empty.className = 'appliance-empty';
      empty.id = 'no-tv-results';
      empty.textContent = 'No Smart TVs match your filters or search. Try another brand, technology or size.';
      gridEl.after(empty);
    }
    empty.hidden = visible.length > 0;
  }

  // Initial render of filters
  if (brandFilters && seriesFilters && sizeFilters) {
    renderFilterGroup(brandFilters, brands, 'brand', selectedBrand);
    updateSeriesOptions();
    renderFilterGroup(sizeFilters, sizes, 'size', selectedSize);

    brandFilters.addEventListener('click', event => {
      const btn = event.target.closest('[data-brand]');
      if (!btn) return;
      selectedBrand = btn.dataset.brand;
      renderFilterGroup(brandFilters, brands, 'brand', selectedBrand);
      updateSeriesOptions();
      render();
    });

    seriesFilters.addEventListener('click', event => {
      const btn = event.target.closest('[data-series]');
      if (!btn) return;
      selectedSeries = btn.dataset.series;
      renderFilterGroup(seriesFilters, brandSeriesMap[selectedBrand] || brandSeriesMap['All brands'], 'series', selectedSeries);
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
