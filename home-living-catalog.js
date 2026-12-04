(() => {
  // =========================================================================
  // 1. BRAND APPLIANCES DATASET (HISENSE, INNOVA & OSCAR)
  // =========================================================================
  const products = [
    // ------------------- HISENSE -------------------
    // Refrigerators
    {
      brand: 'Hisense',
      category: 'Refrigerators',
      model: 'RD-16DR4SA Double Door',
      summary: 'Compact double-door refrigerator for apartments, offices and modern kitchens.',
      specs: [
        'Capacity: 120 L (95 L fridge / 25 L freezer)',
        'Low energy consumption: A+ class rating',
        'Direct cooling with interior LED lighting',
        'Tempered glass shelves & fresh crisper box',
        'Low noise: 40 dB · R600a eco-refrigerant'
      ],
      photo: 'assets/appliances/hisense-rd-16dr4sa.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//r/_/r_frig_rateur-hisense-rd16--120l--gris-garantie-6mois.jpg',
      ref: 'https://hisense.com/',
      badge: 'A+ Class'
    },
    {
      brand: 'Hisense',
      category: 'Refrigerators',
      model: 'RT267D4AD1 Top-Mount',
      summary: 'Two-door top-mount refrigerator with balanced freezer and cooling capacity.',
      specs: [
        'Capacity: 205 L (164 L fridge / 41 L freezer)',
        'Multi Air Flow consistent temperature cooling',
        'Reversible doors & recessed pocket handles',
        'Moisture-controlled fresh vegetable crisper',
        'Silver Inox finish · Whisper quiet 40 dB'
      ],
      photo: 'assets/appliances/hisense-rt267d4ad1.jpg',
      fallbackPhoto: 'https://www.mistercucina.com/media/catalog/product/cache/e3fdbfebe21fd5b8520e4df76ef76aab/7/4/74345445_7267826414.jpg',
      ref: 'https://hisense.com/',
      badge: 'Multi-Air Flow'
    },
    {
      brand: 'Hisense',
      category: 'Refrigerators',
      model: 'RB390N4WB1 Combi with Dispenser',
      summary: 'Bottom-freezer combi refrigerator with integrated non-plumbed cold water dispenser.',
      specs: [
        'Capacity: 304 L (207 L fridge / 97 L freezer)',
        'Total No Frost & Multi-Air Flow technology',
        'Built-in non-plumbed cold water dispenser',
        'Easy-slide freezer drawers & chrome wine rack',
        'Premium Black finish · Ultra quiet 39 dB'
      ],
      photo: 'assets/appliances/hisense-rb390n4wb1.jpg',
      fallbackPhoto: 'https://brain-images-ssl.cdn.dixons.com/9/2/10210729/l_10210729.jpg',
      ref: 'https://hisense.co.uk/refrigeration/all-refrigeration/rb390n4wb1/',
      badge: 'Water Dispenser'
    },
    {
      brand: 'Hisense',
      category: 'Refrigerators',
      model: 'RS670N4AC1 Side-by-Side',
      summary: 'American-style side-by-side refrigerator for executive family living.',
      specs: [
        'Capacity: 516 L (339 L fridge / 177 L freezer)',
        'Total No Frost with dual cooling circuits',
        'External LED soft-touch temperature control',
        'Super Cool & Super Freeze rapid chill modes',
        'Brushed Inox Stainless Steel fingerprint-resistant finish'
      ],
      photo: 'assets/appliances/hisense-rs670n4ac1.jpg',
      fallbackPhoto: 'https://hisense.co.uk/wp-content/uploads/2021/04/RS670N4AC1-1.jpg',
      ref: 'https://hisense.co.uk/refrigeration/all-refrigeration/rs670n4ac1/',
      badge: 'Side-by-Side'
    },

    // Hisense Microwaves
    {
      brand: 'Hisense',
      category: 'Microwaves',
      model: 'H20MOWS14 Solo 20L',
      summary: 'Compact 20-liter solo microwave with 6 power levels and 30-minute timer.',
      specs: [
        'Capacity: 20 Liters · 700 W microwave power',
        '6 cooking power levels for versatile reheating',
        'Speed defrost by weight and time',
        'Durable easy-clean grey painted cavity',
        'Mechanical rotary dial knobs with alert bell'
      ],
      photo: 'assets/appliances/hisense-h20mows14.jpg',
      fallbackPhoto: 'https://brain-images-ssl.cdn.dixons.com/0/5/10222450/l_10222450.jpg',
      ref: 'https://hisense.co.uk/cooking/microwaves/h20mows14/',
      badge: 'Solo 20L'
    },
    {
      brand: 'Hisense',
      category: 'Microwaves',
      model: 'H25MOMS7H Digital Mirror 25L',
      summary: 'Mirror-finish digital microwave with 8 auto-cooking presets and memory recall.',
      specs: [
        'Capacity: 25 Liters · 900 W digital magnetron',
        '8 auto-cook menus (Pizza, Meat, Vegetables, Pasta)',
        'Express 30-second quick start and multi-stage cooking',
        'Sleek reflective mirror glass front with LED display',
        'Child safety lock and memory cook functions'
      ],
      photo: 'assets/appliances/hisense-h25moms7h.jpg',
      fallbackPhoto: 'https://brain-images-ssl.cdn.dixons.com/6/1/10222416/l_10222416.jpg',
      ref: 'https://hisense.co.uk/cooking/microwaves/h25moms7h/',
      badge: 'Mirror Digital'
    },
    {
      brand: 'Hisense',
      category: 'Microwaves',
      model: 'H34MOBS17 Combination 34L',
      summary: 'Extra-large 34-liter combination microwave with quartz grill and convection oven.',
      specs: [
        'Capacity: 34 Liters · 1000 W microwave + 1100 W grill',
        'Dual-grill & convection heating up to 200°C',
        'Crispy crust heating plate & elevated roasting wire rack',
        '10 auto presets with smart weight defrost sensor',
        'Black stainless steel luxury finish with pull-handle door'
      ],
      photo: 'assets/appliances/hisense-h34mobs17.jpg',
      fallbackPhoto: 'https://brain-images-ssl.cdn.dixons.com/5/1/10222415/l_10222415.jpg',
      ref: 'https://hisense.co.uk/cooking/microwaves/h34mobs17/',
      badge: 'Combi Grill 34L'
    },

    // Hisense Washing Machines
    {
      brand: 'Hisense',
      category: 'Washing machines',
      model: 'WFQP7012EVM Front Load 7kg',
      summary: 'Steam-assisted front-load washing machine with Inverter motor and 15 wash cycles.',
      specs: [
        'Capacity: 7 kg wash load · 1200 RPM spin speed',
        'Durable brushless Inverter motor (quieter & long-lasting)',
        'Pure Steam cycle removes 99.9% of bacteria and allergens',
        'Quick Wash 15 minutes for lightly soiled loads',
        'Energy rating: A+++ · Snowflake drum fabric protection'
      ],
      photo: 'assets/appliances/hisense-wfqp7012evm.png',
      fallbackPhoto: 'https://brain-images-ssl.cdn.dixons.com/4/3/10220634/l_10220634.jpg',
      ref: 'https://hisense.co.uk/laundry/all-laundry/wfqp7012evm/',
      badge: 'Inverter Steam'
    },
    {
      brand: 'Hisense',
      category: 'Washing machines',
      model: 'WFVB6010MT Front Load 6kg',
      summary: 'Space-saving slim-depth front load washer for apartments and small utility rooms.',
      specs: [
        'Capacity: 6 kg wash load · 1000 RPM variable spin',
        '15 preset programs including Baby Care and Drum Clean',
        'Time delay start up to 24 hours & pause-and-add feature',
        'Compact 46 cm slim depth cabinet design',
        'Self-diagnostic failure system and foam overflow sensing'
      ],
      photo: 'assets/appliances/hisense-wfvb-6010mt.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//m/a/machine_a_laver_frontale_hisense_6_kg.jpg',
      ref: 'https://hisense.com/',
      badge: 'Slim 6kg'
    },
    {
      brand: 'Hisense',
      category: 'Washing machines',
      model: 'WT3K9022UB Top Load 9kg',
      summary: 'High-capacity top-load washing machine with soft-close glass lid and bubble clean.',
      specs: [
        'Capacity: 9 kg heavy wash capacity',
        'Smart water level sensor and dual water inlets',
        'Bubble Clean system dissolves detergent into micro-foam',
        'Hydraulic soft-close tempered glass lid',
        'Lint trap filtration and child lock protection'
      ],
      photo: 'assets/appliances/hisense-wt3k9022ub.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//m/a/machine_a_laver_hisense_top_load_9_kg_wt3k9022ub_titanium.jpg',
      ref: 'https://hisense.com/',
      badge: 'Top Load 9kg'
    },

    // Hisense Cookers
    {
      brand: 'Hisense',
      category: 'Cookers',
      model: 'HFG50111X 4-Burner Gas Cooker',
      summary: '50×50 cm stainless steel 4-burner gas cooker with gas oven and rotisserie turnspit.',
      specs: [
        'Dimensions: 50 × 50 × 85 cm (Width × Depth × Height)',
        '4 Euro pool gas burners with individual brass caps',
        'Gas oven with gas grill and motorized turnspit rotisserie',
        'Full push-button automatic ignition for hob and oven',
        'Double-glazed removable glass oven door for easy cleaning'
      ],
      photo: 'assets/appliances/hisense-hfg50111x.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//c/u/cuisiniere_a_gaz_hisense_50x50_inox.jpg',
      ref: 'https://hisense.com/',
      badge: '50×50 Inox'
    },
    {
      brand: 'Hisense',
      category: 'Cookers',
      model: 'HFG60121X 60×60 Maxi Cooker',
      summary: '60×60 cm executive freestanding gas cooker with cast iron pan supports and timer.',
      specs: [
        'Dimensions: 60 × 60 × 85 cm (Full size freestanding)',
        '4 high-efficiency gas burners including 1 triple-crown Wok burner',
        'Heavy-duty cast iron pan supports (stable for large pots)',
        'Thermostatically controlled 70L oven with internal light',
        'Flame failure safety device (FFD) on all burners and oven'
      ],
      photo: 'assets/appliances/hisense-hfg60121x.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//c/u/cuisini_re__gaz_hisense_60x60_inox.jpg',
      ref: 'https://hisense.com/',
      badge: '60×60 Wok Burner'
    },

    // Hisense Blenders & Juicers
    {
      brand: 'Hisense',
      category: 'Blenders',
      model: 'H15TBSSS2 Tabletop Blender 1.5L',
      summary: 'Stainless steel 500W tabletop blender with durable 1.5L glass goblet and mill.',
      specs: [
        'Power: 500 W high-torque motor with pulse function',
        '1.5 Liters thermal shock-resistant glass pitcher',
        'Stainless steel 4-wing serrated ice-crushing blades',
        'Includes dry grinding mill attachment for spices & coffee',
        'Non-slip rubber suction feet & safety interlock base'
      ],
      photo: 'assets/appliances/hisense-h15tbsss2.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//b/l/blender_hisense_1_5l_verre.jpg',
      ref: 'https://hisense.com/',
      badge: '1.5L Glass'
    },
    {
      brand: 'Hisense',
      category: 'Juicers',
      model: 'JC805E Cold Press Slow Juicer',
      summary: 'Gentle cold-press masticating slow juicer that preserves vitamins and live enzymes.',
      specs: [
        'Power: 150 W quiet DC slow masticating motor (70 RPM)',
        'Preserves up to 90% more vitamins, antioxidants and natural color',
        'Reverse gear function prevents fruit clogging',
        'Anti-drip smart juice valve & separate pulp container',
        'BPA-free Tritan parts and dishwasher-safe attachments'
      ],
      photo: 'assets/appliances/hisense-jc805e.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//e/x/extracteur_de_jus_hisense_jc805e.jpg',
      ref: 'https://hisense.com/',
      badge: 'Cold Press Slow'
    },
    {
      brand: 'Hisense',
      category: 'Juicers',
      model: 'CJ100HE Citrus Press Juicer',
      summary: 'Electric citrus press for fresh orange, grapefruit, lemon and lime juice.',
      specs: [
        'Power: 100 W efficient direct-drive motor',
        'Two interchangeable cones for small and large citrus fruits',
        'Stainless steel anti-drip spout pours directly into glass',
        'Dust-proof transparent cover & cable storage compartment',
        'Stainless steel housing with detachable dishwasher-safe parts'
      ],
      photo: 'assets/appliances/hisense-cj100he.webp',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//p/r/presse_agrume_hisense_cj100he.jpg',
      ref: 'https://hisense.com/',
      badge: 'Citrus Press'
    },

    // Hisense Standing ACs & Fans
    {
      brand: 'Hisense',
      category: 'Standing ACs',
      model: 'AP-09CR4RKVS00 Portable Standing AC',
      summary: '9,000 BTU mobile standing air conditioner with rapid cooling and dehumidifier.',
      specs: [
        'Cooling capacity: 9,000 BTU/h (1.0 HP / 1.0 CV)',
        '3-in-1 multi-mode: Air Conditioning, Fan-only, Dehumidifier',
        'Smart digital LED display with handheld infrared remote',
        'Washable high-density air filter & 24h programmable timer',
        'Eco-friendly R410a refrigerant · 360° caster wheels'
      ],
      photo: 'assets/appliances/hisense-ap09-ac.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//c/l/climatiseur_portable_hisense_9_000_btu.jpg',
      ref: 'https://hisense.com/',
      badge: '9,000 BTU Standing'
    },
    {
      brand: 'Hisense',
      category: 'Standing ACs',
      model: 'AP-12CR4RNXS01 Portable Standing AC',
      summary: '12,000 BTU high-performance portable standing AC for living rooms and suites.',
      specs: [
        'Cooling capacity: 12,000 BTU/h (1.5 HP / 1.5 CV)',
        'Motorized horizontal auto-swing louvers for balanced airflow',
        'Whisper-quiet sleep mode (down to 48 dB sound level)',
        'Self-evaporating condensation design (no frequent emptying)',
        'Complete sliding window exhaust kit included · Heavy-duty wheels'
      ],
      photo: 'assets/appliances/hisense-ap12-ac.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//c/l/climatiseurs-portatifs-hisense-_-12-000-btu-_1_5-cv_-_-ap12nxg.jpg',
      ref: 'https://hisense.com/',
      badge: '12,000 BTU Standing'
    },
    {
      brand: 'Hisense',
      category: 'Fans',
      model: 'HSF35WE73M 16" Pedestal Stand Fan',
      summary: 'Adjustable height standing fan with aerodynamic 5-leaf quiet air circulation.',
      specs: [
        'Blade diameter: 16 inches (40 cm) · 5 AS quiet blades',
        '3 speed settings (Low / Medium / High) & 90° oscillation',
        'Height adjustable up to 135 cm & tilt-adjustable head',
        'Reinforced heavy-duty round base for zero wobble',
        'Low power consumption 50W 100% copper motor'
      ],
      photo: 'assets/appliances/hisense-hsf16-fan.jpg',
      fallbackPhoto: 'https://luxcom.co.ke/wp-content/uploads/2026/07/Hisense-HSF35WE73M-Stand-Fan.jpg',
      ref: 'https://hisense.com/',
      badge: '16" Quiet Stand'
    },

    // ------------------- INNOVA -------------------
    // Innova Refrigerators
    {
      brand: 'Innova',
      category: 'Refrigerators',
      model: 'IN-190 Single Door Refrigerator',
      summary: 'Efficient single-door refrigerator with top freezer box for compact spaces.',
      specs: [
        'Capacity: 135 Liters',
        'Low energy consumption Tropicalized compressor (T-Class)',
        'Interior chiller box with ice-cube tray included',
        'Adjustable wire shelving & bottle door rack',
        'Lock and key door security feature'
      ],
      photo: 'assets/appliances/innova-in190.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//r/_/r_frig_rateur_innova_in_190.jpg',
      ref: 'https://glotelho.cm/',
      badge: '135L Tropical'
    },
    {
      brand: 'Innova',
      category: 'Refrigerators',
      model: 'IN-241 Double Door Defrost',
      summary: 'Practical double-door refrigerator with independent freezer compartment.',
      specs: [
        'Capacity: 170 Liters',
        'Two separate exterior doors for cooling and freezing',
        'High-density thermal insulation keeps cold during power outages',
        'Interior adjustable thermostat & bright bulb lighting',
        'Recessed handle design in modern silver finish'
      ],
      photo: 'assets/appliances/innova-in241.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//r/_/r_frig_rateur_innova_in_241.jpg',
      ref: 'https://glotelho.cm/',
      badge: '170L Double Door'
    },
    {
      brand: 'Innova',
      category: 'Refrigerators',
      model: 'IN-265 Combi Bottom Freezer',
      summary: 'Bottom freezer refrigerator designed for effortless everyday access to fresh foods.',
      specs: [
        'Capacity: 205 Liters',
        'Bottom-mounted freezer with 3 transparent pull-out baskets',
        'Antibacterial door gasket and vegetable crisper',
        'Tropicalized heavy-duty compressor suitable for Cameroon voltage',
        'Low-noise cooling circuit (under 42 dB)'
      ],
      photo: 'assets/appliances/innova-in265.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//r/_/r_frig_rateur_innova_in_265.jpg',
      ref: 'https://glotelho.cm/',
      badge: '205L Bottom Freezer'
    },
    {
      brand: 'Innova',
      category: 'Refrigerators',
      model: 'IN-471 No Frost Double Door',
      summary: 'Large-capacity No Frost refrigerator with multi-vent air delivery.',
      specs: [
        'Capacity: 340 Liters',
        'Total No Frost: zero manual defrosting required',
        'Multi-flow air circulation preserves fresh meat and dairy',
        'Tempered safety glass shelves rated for 100 kg weight',
        'External digital temperature readout & door alarm'
      ],
      photo: 'assets/appliances/innova-in471.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//r/_/r_frig_rateur_innova_in_471.jpg',
      ref: 'https://glotelho.cm/',
      badge: '340L No Frost'
    },

    // Innova Microwaves
    {
      brand: 'Innova',
      category: 'Microwaves',
      model: 'IM-15TM Manual 20L',
      summary: 'Reliable 20L manual microwave with dual rotary dials and mechanical timer.',
      specs: [
        'Capacity: 20 Liters · 700 W power output',
        'Dual rotary control knobs for heat level and duration',
        '35-minute timer with audible acoustic end chime',
        'Defrost by weight setting for frozen fish and poultry',
        'White enamel coated body with tinted viewing window'
      ],
      photo: 'assets/appliances/innova-im15tm.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//m/i/micro_onde_innova_20_litres_im-15tm.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Manual 20L'
    },
    {
      brand: 'Innova',
      category: 'Microwaves',
      model: 'I8HC Digital Grill 28L',
      summary: '28-liter digital microwave with quartz grill and stainless steel interior.',
      specs: [
        'Capacity: 28 Liters · 900 W microwave + 1000 W grill',
        'Digital touch pad with bright LED display',
        'Combo microwave + grill modes for crispy roasting',
        'Stainless steel inner cavity for hygienic cooking and easy wiping',
        'Child safety keypad lock'
      ],
      photo: 'assets/appliances/innova-i8hc.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//m/i/micro_ondes_innova_i8hc_28l_inox.jpg',
      ref: 'https://glotelho.cm/',
      badge: '28L Inox Grill'
    },

    // Innova Washing Machines
    {
      brand: 'Innova',
      category: 'Washing machines',
      model: 'IN-5017 Semi-Automatic 5kg',
      summary: 'Twin-tub semi-automatic washing machine with high-speed spin dryer.',
      specs: [
        'Capacity: 5 kg wash tub / 3.5 kg spin tub',
        'Dual water inlet valves for wash and spin chambers',
        'Powerful pulsator creates vortex water flow to lift dirt',
        'Rust-proof plastic resin cabinet suitable for humid wash areas',
        'Low water and electricity consumption'
      ],
      photo: 'assets/appliances/innova-in5017.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//m/a/machine_a_laver_innova_semi_auto_5kg.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Twin-Tub 5kg'
    },
    {
      brand: 'Innova',
      category: 'Washing machines',
      model: 'IN-6402 Automatic Top Load 7kg',
      summary: 'Fully automatic top load washing machine with digital fuzzy logic.',
      specs: [
        'Capacity: 7 kg wash capacity',
        'Fuzzy logic automatic load weight & water level sensing',
        'Stainless steel diamond wash drum with gentle fabric action',
        '8 wash programs including Heavy Duty and Blanket',
        'Delay start timer and automatic error diagnosis'
      ],
      photo: 'assets/appliances/innova-in6402.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//m/a/machine_a_laver_innova_automatique_7kg.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Auto Top 7kg'
    },
    {
      brand: 'Innova',
      category: 'Washing machines',
      model: 'IN-9502 Heavy Load 10kg',
      summary: 'Large 10kg top load washer engineered for large families, duvets and heavy linens.',
      specs: [
        'Capacity: 10 kg extra-large wash capacity',
        'High-torque motor handles thick blankets, curtains and jeans',
        'Air Turbo drying system reduces line drying time',
        'Tempered glass damper lid with slow-fall closing',
        'Magic filter collects lint and debris at all water levels'
      ],
      photo: 'assets/appliances/innova-in9502.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//m/a/machine_a_laver_innova_in9502_10kg.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Heavy 10kg'
    },

    // Innova Cookers
    {
      brand: 'Innova',
      category: 'Cookers',
      model: 'I-20 4-Burner Gas Cooker 50×50',
      summary: 'Budget-friendly 50×50 cm 4-burner gas cooker with enamel top and oven.',
      specs: [
        'Dimensions: 50 × 50 × 85 cm',
        '4 gas burners with adjustable flame throttles',
        'Spacious gas oven with lower burner for baking',
        'Double glass oven door with heat shield handle',
        'White protective enamel finish with metal lid cover'
      ],
      photo: 'assets/appliances/innova-i-20.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//c/u/cuisiniere_innova_i-20_50x50_blanc.jpg',
      ref: 'https://glotelho.cm/',
      badge: '50×50 White'
    },
    {
      brand: 'Innova',
      category: 'Cookers',
      model: 'I-25 4-Burner Inox Cooker 50×50',
      summary: 'Stainless steel 50×50 cm gas cooker with ignition and oven grill.',
      specs: [
        'Dimensions: 50 × 50 × 85 cm',
        'Full stainless steel top plate and front fascia',
        'Oven with upper grill and lower bake burners',
        'Automatic push-button electronic spark ignition',
        'Removable wire oven racks and deep drip pan'
      ],
      photo: 'assets/appliances/innova-i-25.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//c/u/cuisiniere_innova_i-25_50x50_inox.jpg',
      ref: 'https://glotelho.cm/',
      badge: '50×50 Inox'
    },
    {
      brand: 'Innova',
      category: 'Cookers',
      model: 'I-2BG 4-Burner Glass & Steel 60×60',
      summary: 'Executive 60×60 cm cooker with black tempered glass lid, rotisserie and timer.',
      specs: [
        'Dimensions: 60 × 60 × 85 cm',
        '4 wide-spaced gas burners including 1 rapid burner',
        'Large capacity gas oven with motorized rotisserie skewer',
        'Tinted tempered glass folding cover',
        'Enamelled cast-iron style pan supports & mechanical timer'
      ],
      photo: 'assets/appliances/innova-i-2bg.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//c/u/cuisiniere_innova_i-2bg_60x60.jpg',
      ref: 'https://glotelho.cm/',
      badge: '60×60 Rotisserie'
    },

    // Innova Blenders & Juicers
    {
      brand: 'Innova',
      category: 'Blenders',
      model: 'Innova I-BL600 1.5L Blender',
      summary: '600W tabletop kitchen blender with unbreakable plastic jar and grinder mill.',
      specs: [
        'Power: 600 W copper-wound motor',
        '1.5 Liters BPA-free polycarbonate jug',
        '4-blade stainless steel cutting system for smoothies and purees',
        '2 speeds plus pulse control dial',
        'Includes dry spice and grain mill attachment'
      ],
      photo: 'assets/appliances/innova-juicer.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//m/i/mixeur_blender_innova_1_5l.jpg',
      ref: 'https://glotelho.cm/',
      badge: '600W Blender'
    },
    {
      brand: 'Innova',
      category: 'Juicers',
      model: 'Innova IN-JE800 Centrifugal Juicer',
      summary: 'High-speed 800W centrifugal juice extractor with wide 75mm feeding chute.',
      specs: [
        'Power: 800 W heavy-duty centrifugal motor',
        'Wide 75 mm feeder chute takes whole apples without pre-cutting',
        'Micro-mesh stainless steel filter basket for high juice yield',
        'Dual speed selection for soft berries and hard root vegetables',
        'Detachable 2L large pulp container and 1L juice jug'
      ],
      photo: 'assets/appliances/innova-juicer.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//c/e/centrifugeuse_innova_800w.jpg',
      ref: 'https://glotelho.cm/',
      badge: '800W Wide Chute'
    },

    // Innova Standing ACs & Fans
    {
      brand: 'Innova',
      category: 'Standing ACs',
      model: 'IN8XACP 9,000 BTU Portable Standing AC',
      summary: 'Compact mobile standing air conditioner tailored for tropical Cameroon climates.',
      specs: [
        'Cooling capacity: 9,000 BTU/h (1.25 CV cooling power)',
        'Built-in high-capacity air dehumidifier & dust filter',
        'Digital thermostat with wireless infrared remote control',
        'Low-voltage surge protection & auto-restart on power restoration',
        'Heavy-duty omnidirectional rolling wheels for easy room transfer'
      ],
      photo: 'assets/appliances/innova-in8xacp-ac.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//c/l/climatiseur_portable_innova_-_9_000_btu_1_25_cv_1_.jpg',
      ref: 'https://glotelho.cm/',
      badge: '1.25 CV Mobile AC'
    },
    {
      brand: 'Innova',
      category: 'Standing ACs',
      model: 'IN30AC 30L Mobile Standing Air Cooler',
      summary: 'High-capacity evaporative standing air cooler and mist chiller with 30L tank.',
      specs: [
        'Water tank capacity: 30 Liters for all-day continuous room cooling',
        'Thick honeycomb cooling pads with high evaporation chill efficiency',
        '3 fan speed levels & wide-angle auto-swing oscillation louvers',
        'Top ice compartment for accelerated temperature reduction',
        'Low power draw (130W) compatible with backup inverters & solar'
      ],
      photo: 'assets/appliances/innova-in30ac-cooler.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//v/e/ventilateur_brumisateur_innova_in30ac_30l_3_.jpg',
      ref: 'https://glotelho.cm/',
      badge: '30L Standing Cooler'
    },
    {
      brand: 'Innova',
      category: 'Fans',
      model: 'IN16SF 16" Rechargeable Stand Fan',
      summary: 'Solar & AC rechargeable standing fan with built-in emergency LED night lighting.',
      specs: [
        '16-inch aerodynamic 5-blade high airflow blade wheel',
        'Dual power: AC mains power & 12V rechargeable battery backup',
        'Runtime: 5 to 8 hours uninterrupted operation during outages',
        'USB 5V output port for emergency smartphone charging',
        'Infrared remote control & bright ambient LED light panel'
      ],
      photo: 'assets/appliances/innova-in16sf-fan.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//v/e/ventilateur_sur_pied_rechargeable_2.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Rechargeable + USB'
    },

    // ------------------- OSCAR -------------------
    // Oscar Refrigerators
    {
      brand: 'Oscar',
      category: 'Refrigerators',
      model: 'OSC-19PP Single Door 118L',
      summary: 'Compact single-door refrigerator with top freeze compartment for bedrooms and offices.',
      specs: [
        'Capacity: 118 Liters',
        'Integrated ice box with manual defrost push-button',
        'Heavy-duty door shelves for 2L soda and water bottles',
        'Adjustable wire grill shelves & bottom vegetable tray',
        'High-efficiency tropical compressor (T-Class rating)'
      ],
      photo: 'assets/appliances/oscar-osc-19pp.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//r/_/r_frig_rateur_oscar_osc_19pp_118l.jpg',
      ref: 'https://glotelho.cm/',
      badge: '118L Single Door'
    },
    {
      brand: 'Oscar',
      category: 'Refrigerators',
      model: 'OSC-260F Double Door 168L',
      summary: 'Double-door refrigerator with top freezer compartment and internal light.',
      specs: [
        'Capacity: 168 Liters',
        'Separate freezer section with fast ice formation',
        'High-retention door gaskets prevent cold air loss',
        'Tempered glass adjustable shelves',
        'Modern silver finish with recessed pocket handle'
      ],
      photo: 'assets/appliances/oscar-osc-260f.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//r/_/r_frig_rateur_oscar_osc_260f_168l.jpg',
      ref: 'https://glotelho.cm/',
      badge: '168L Double Door'
    },
    {
      brand: 'Oscar',
      category: 'Refrigerators',
      model: 'OSC-32PP Double Door 205L',
      summary: 'Family-sized double-door refrigerator with multi-flow cooling.',
      specs: [
        'Capacity: 205 Liters',
        'Enhanced cooling power designed for tropical heat',
        'Crisper box with humidity control slider for leafy greens',
        'Egg tray and bottle rack accessories included',
        'Low energy draw: A+ equivalent energy conservation'
      ],
      photo: 'assets/appliances/oscar-osc-32pp.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//r/_/r_frig_rateur_oscar_osc_32pp_205l.jpg',
      ref: 'https://glotelho.cm/',
      badge: '205L Family'
    },
    {
      brand: 'Oscar',
      category: 'Refrigerators',
      model: 'OSC-36PS-D Combi Dispenser 260L',
      summary: 'Executive bottom-freezer refrigerator with integrated front water dispenser.',
      specs: [
        'Capacity: 260 Liters',
        'Front-door external water dispenser (no opening needed)',
        'Bottom freezer with 3 transparent slide-out drawers',
        'Quiet operation (39 dB) with R600a eco gas',
        'Premium dark Inox titanium exterior finish'
      ],
      photo: 'assets/appliances/oscar-osc-36ps-d.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//r/_/r_frig_rateur_oscar_osc_36ps-d_distributeur_eau.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Water Dispenser'
    },

    // Oscar Microwaves
    {
      brand: 'Oscar',
      category: 'Microwaves',
      model: 'OSC-M155 Manual 20L',
      summary: '20-liter microwave oven with 6 power levels and 30-minute mechanical timer.',
      specs: [
        'Capacity: 20 Liters · 700 W magnetron',
        '6 heat settings for warming, defrosting and cooking',
        'Glass rotating turntable for uniform heat penetration',
        'Push-button door release mechanism',
        'Enamelled interior cavity for effortless cleaning'
      ],
      photo: 'assets/appliances/oscar-osc-m155.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//m/i/micro_onde_oscar_20l_osc_m155.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Manual 20L'
    },
    {
      brand: 'Oscar',
      category: 'Microwaves',
      model: 'OSC-M280D Digital Grill 28L',
      summary: '28-liter digital microwave with quartz grill and auto-cook menu presets.',
      specs: [
        'Capacity: 28 Liters · 900 W microwave + 1000 W grill',
        'Digital control panel with LED clock and countdown timer',
        'Grill function for browning poultry, fish and gratins',
        'Auto defrost by weight and time',
        'Mirror door finish with silver handle'
      ],
      photo: 'assets/appliances/oscar-osc-m280d.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//m/i/micro_ondes_oscar_28l_grill.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Digital Grill 28L'
    },

    // Oscar Washing Machines
    {
      brand: 'Oscar',
      category: 'Washing machines',
      model: 'OSC-8P022KV Semi-Automatic 8kg',
      summary: 'Twin-tub washing machine with 8kg wash capacity and high-rpm spin extractor.',
      specs: [
        'Capacity: 8 kg wash / 5.5 kg spin extractor',
        'Strong bidirectional pulsator dislodges dirt and stains',
        'Reinforced plastic body resistant to rust and dents',
        'Separate timers for washing (15 min) and spin drying (5 min)',
        'Compact profile suitable for balcony or outdoor veranda'
      ],
      photo: 'assets/appliances/oscar-osc-8p022kv.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//m/a/machine_a_laver_oscar_8kg_semi_automatique.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Twin-Tub 8kg'
    },
    {
      brand: 'Oscar',
      category: 'Washing machines',
      model: 'OSC-MACHINE-10KG Top Load 10kg',
      summary: 'Heavy-duty 10kg automatic top load washer with stainless drum and glass lid.',
      specs: [
        'Capacity: 10 kg high-volume capacity',
        'Fuzzy logic electronic control panel with water level selection',
        'Stainless steel honeycomb drum treats delicates gently',
        'Durable hydraulic damping glass lid',
        'Automatic power-cut resume memory'
      ],
      photo: 'assets/appliances/oscar-machine-10kg.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//m/a/machine_a_laver_oscar_10kg_automatique.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Auto Top 10kg'
    },
    {
      brand: 'Oscar',
      category: 'Washing machines',
      model: 'OSC-MACHINE-FL10 Front Load 10kg',
      summary: 'Executive 10kg front-load washing machine with Inverter motor and 1400 RPM spin.',
      specs: [
        'Capacity: 10 kg front load · 1400 RPM high-speed spin',
        'Direct drive Inverter motor for low vibration and high durability',
        'Hot water wash cycle up to 90°C for sterilization',
        '16 specialized wash programs including Wool, Sport and Quick 15',
        'Large chrome door rim with 180° opening angle'
      ],
      photo: 'assets/appliances/oscar-machine-fl10.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//m/a/machine_a_laver_frontale_oscar_10kg.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Inverter Front 10kg'
    },

    // Oscar Cookers
    {
      brand: 'Oscar',
      category: 'Cookers',
      model: 'OSC-CUISINIERE-50B 4-Burner 50×50',
      summary: 'Compact 50×50 cm gas cooker with double glass oven door and bottom storage shelf.',
      specs: [
        'Dimensions: 50 × 50 × 85 cm',
        '4 high-efficiency gas burners with brass burner rings',
        'Gas oven with temperature-rated thermostat',
        'Enamelled steel pan supports & metal protection lid',
        'Glossy brown enamel finish (anti-corrosion coated)'
      ],
      photo: 'assets/appliances/oscar-cuisiniere-50b.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//c/u/cuisiniere_oscar_50x50_marron.jpg',
      ref: 'https://glotelho.cm/',
      badge: '50×50 Brown'
    },
    {
      brand: 'Oscar',
      category: 'Cookers',
      model: 'OSC-CUISINIERE-61S 4-Burner 60×60',
      summary: '60×60 cm stainless steel cooker with automatic spark ignition, rotisserie and light.',
      specs: [
        'Dimensions: 60 × 60 × 85 cm',
        '4 spacious burners including 1 rapid high-heat burner',
        'Oven with motorized rotisserie spit & interior halogen light',
        'Push-button electric ignition for burners and oven',
        'Stainless steel hob and front panel with glass cover'
      ],
      photo: 'assets/appliances/oscar-cuisiniere-61s.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//c/u/cuisiniere_oscar_60x60_inox.jpg',
      ref: 'https://glotelho.cm/',
      badge: '60×60 Inox Rotisserie'
    },

    // Oscar Blenders & Juicers
    {
      brand: 'Oscar',
      category: 'Blenders',
      model: 'OSC-257R 2-in-1 Blender 1.5L',
      summary: '400W 2-in-1 blender with 1.5L jar and spice grinder for everyday kitchen prep.',
      specs: [
        'Power: 400 W motor with safety lock interlock',
        '1.5 Liters clear graduated plastic jug',
        'Stainless steel 4-prong blade for fruit juices and sauces',
        'Dry mill attachment for grinding egusi, crayfish and peppers',
        '3 speeds + pulse push button control'
      ],
      photo: 'assets/appliances/oscar-osc-257r.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//m/i/mixeur_oscar_osc_257r.jpg',
      ref: 'https://glotelho.cm/',
      badge: '2-in-1 400W'
    },
    {
      brand: 'Oscar',
      category: 'Blenders',
      model: 'OSC-DA1000 Heavy Duty 1000W',
      summary: 'Commercial-grade 1000W high-speed blender with 2L jar for crushing ice and beans.',
      specs: [
        'Power: 1000 W heavy-duty industrial-grade motor',
        '2 Liters high-impact BPA-free polycarbonate jug',
        'High-grade Japanese stainless steel blades crush whole ice cubes',
        'Stepless variable speed dial with instant pulse lever',
        'Thermal overload motor auto-cutoff protection'
      ],
      photo: 'assets/appliances/oscar-da1000.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//b/l/blender_oscar_commercial_1000w.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Commercial 1000W'
    },
    {
      brand: 'Oscar',
      category: 'Juicers',
      model: 'OSC-718T4 4-in-1 Food Processor Juicer',
      summary: 'Multifunctional food center with centrifugal juicer, blender, chopper and mill.',
      specs: [
        'Power: 500 W multi-drive motor block',
        'Centrifugal juicer attachment with stainless steel filter mesh',
        'Includes 1.5L blender, meat mincer/chopper & dry spice mill',
        'Wide feeding tube with tamper pusher',
        '2-speed rotary switch with safety interlocking assembly'
      ],
      photo: 'assets/appliances/oscar-osc-718t4.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//r/o/robot_multifonction_oscar_4en1.jpg',
      ref: 'https://glotelho.cm/',
      badge: '4-in-1 Juicer Center'
    },

    // Oscar Standing ACs & Fans
    {
      brand: 'Oscar',
      category: 'Standing ACs',
      model: 'OSC-09C Inverter Mobile Standing AC',
      summary: 'Energy-saving inverter portable standing air conditioner for rooms and offices.',
      specs: [
        'Cooling capacity: 9,000 BTU / 1.25 CV Inverter compressor',
        'Up to 40% energy conservation with smart compressor modulation',
        'Ultra-quiet acoustic insulation for bedroom and lounge comfort',
        'Self-diagnosis, auto-defrost & washable antibacterial mesh',
        'Compact vertical footprint with easy-glide mobility wheels'
      ],
      photo: 'assets/appliances/oscar-osc09c-ac.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//c/l/climatiseur_oscar_inverter_-_1_25_cv_.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Inverter Standing AC'
    },
    {
      brand: 'Oscar',
      category: 'Fans',
      model: 'OS8918 16" Ultrasonic Water Mist Stand Fan',
      summary: 'Standing misting fan combining ultra-fine humidification and high-velocity cooling.',
      specs: [
        '16-inch high-flow fan with ultrasonic mist generator',
        'Integrated 3.2-liter transparent water reservoir',
        'Lowers ambient temperature by 3°C to 6°C instantly in dry heat',
        '3 wind modes (Normal / Natural / Sleep) + timer function',
        'Infrared remote control and digital soft-touch console'
      ],
      photo: 'assets/appliances/oscar-os8918-fan.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//v/e/ventilateur_eau_oscar_16_pouces_-_a.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Ultrasonic Mist Fan'
    },
    {
      brand: 'Oscar',
      category: 'Fans',
      model: 'OSC-16 Black Pedestal Stand Fan',
      summary: 'Durable 16-inch all-black pedestal standing fan with whisper-quiet motor.',
      specs: [
        '16-inch (40 cm) blade sweep with spiral safety mesh grille',
        '3-speed manual push-button controls & wide 90° oscillation',
        'Heavy weighted stable pedestal round base prevents tipping',
        'Height adjustable from 105 cm to 135 cm',
        'Thermal fuse overload protection for continuous running'
      ],
      photo: 'assets/appliances/oscar-osc16-fan.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//v/e/ventilateur_oscar_noir_-_a.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Heavy-Duty Pedestal'
    }
  ];

  // =========================================================================
  // 2. LIVING ROOM & HOME SETUP COLLECTION (FURNITURE, DESKS, CARPETS, SEATING)
  // =========================================================================
  const livingRoomProducts = [
    // TV Stands
    {
      name: 'Meuble TV Moderne Kutis Marbré & Gris',
      category: 'TV Stands',
      dimensions: '160 × 30 × 29 cm',
      summary: 'Contemporary lowboard TV stand with drop-down doors and faux marble front.',
      specs: [
        'Dimensions (L × P × H): 160 × 30 × 29 cm',
        'Screen size support: TVs from 43" up to 65" flat and curved screens',
        'Storage: 4 drop-down flap compartments for consoles, decoders & router',
        'Material: High-density engineered wood with moisture-resistant finish',
        'Built-in rear cable management pass-through slots'
      ],
      photo: 'assets/living-room/tv-stand-kutis.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//m/e/meuble_tv_moderne_kutis.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Up to 65" TV'
    },
    {
      name: 'Meuble TV Scandinave Modèle 703',
      category: 'TV Stands',
      dimensions: '160 × 40 × 45 cm',
      summary: 'Scandinavian TV console with 2 doors, 2 drawers and open media console shelf.',
      specs: [
        'Dimensions (L × P × H): 160 × 40 × 45 cm',
        'Screen size support: Recommended for screens up to 65 inches',
        'Storage layout: 2 side doors, 2 central drawers & open AV shelf',
        'Aesthetics: Grey and natural woodgrain with splayed solid oak legs',
        'Reinforced top surface weight rating up to 70 kg'
      ],
      photo: 'assets/living-room/tv-stand-703.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//m/e/meuble_tv_703.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Scandinavian 160cm'
    },
    {
      name: 'Meuble TV Mural & Home Theater CRONOS 2.2',
      category: 'TV Stands',
      dimensions: '218 × 45 × 185 cm',
      summary: 'Full-wall executive entertainment unit with integrated lighting for up to 75" screens.',
      specs: [
        'Dimensions (L × P × H): 218 × 45 × 185 cm (Full wall unit)',
        'Screen size support: Heavy-duty wall panel holds screens up to 75 inches',
        'Lighting: Built-in LED overhead downlights & illuminated glass display shelves',
        'Storage: Lower credenza with 3 soft-close drawers & decorative niches',
        'Finish: Textured walnut with off-white lacquer accents'
      ],
      photo: 'assets/living-room/tv-stand-cronos.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//m/e/meuble_tv_cronos_2.2_-_jusqu_75_pouces_6_.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Up to 75" TV Wall Unit'
    },
    {
      name: 'Meuble TV Scandinave Blanc & Chêne Épuré',
      category: 'TV Stands',
      dimensions: '200 × 40 × 48 cm',
      summary: 'Extra-wide modern lowboard entertainment center accommodating large 85" displays.',
      specs: [
        'Dimensions (L × P × H): 200 × 40 × 48 cm',
        'Screen size support: Extra-long 2-meter top supports displays up to 85"',
        'Storage: 3 deep soft-close storage drawers and open central soundbar bay',
        'Material: Heavy-duty Melamine-faced MDF with solid wood bevel legs',
        'Load capacity: 90 kg centered load rating'
      ],
      photo: 'assets/living-room/tv-stand-scandi-white.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//m/e/meuble_tv_scandinave_blanc_pour_ecrans_85_pouces_6_.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Up to 85" TV'
    },

    // Center Tables (Coffee Tables)
    {
      name: 'Table Basse Centrale de Salon Modèle 704',
      category: 'Center Tables',
      dimensions: '120 × 60 × 45 cm',
      summary: 'Contemporary center coffee table with 2 drawers and open lower display space.',
      specs: [
        'Dimensions (L × P × H): 120 × 60 × 45 cm',
        'Configuration: 2 lateral pull-out drawers on smooth metal slide rails',
        'Storage: Central open storage niche for magazines, trays and remotes',
        'Surface: Scratch-resistant and water-resistant protective laminate coating',
        'Solid wood tapered feet with floor protective pads'
      ],
      photo: 'assets/living-room/center-table-704.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//t/a/table_basse_centrale_de_salon_mod_le_704_5.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Dual Drawer Storage'
    },
    {
      name: 'Table Basse 2-en-1 Duo HB2510099',
      category: 'Center Tables',
      dimensions: '120 × 60 × 46 cm',
      summary: 'Two-tier coffee table in contrasting espresso walnut and matte black finish.',
      specs: [
        'Dimensions (L × P × H): 120 × 60 × 46 cm',
        'Dual-tier structure offering split upper coffee deck and lower utility deck',
        'Modern geometric contrast: rich walnut grain with matte black accents',
        'Heat and spill-resistant Melamine surface easy to wipe clean',
        'Sturdy box frame construction rated for 60 kg capacity'
      ],
      photo: 'assets/living-room/center-table-hb2510099.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//t/a/table_basse_2_en_1_120_60_46_cm_marronnoir_hb2510099.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Two-Tier Coffee Table'
    },
    {
      name: 'Ensemble 2 Tables Basses Gigognes Rondes HB263072',
      category: 'Center Tables',
      dimensions: 'Grand: Ø70 × 45 cm · Petit: Ø50 × 38 cm',
      summary: 'Pair of nesting round coffee tables with faux marble top and golden steel hoops.',
      specs: [
        'Dimensions: Large table Ø70 × 45 cm · Small nesting table Ø50 × 38 cm',
        'Nesting utility: Small table slides smoothly underneath large table',
        'Top surface: White sintered stone with marble veining, scratch-proof',
        'Frame: Electroplated gold/black powder-coated steel geometric hoop legs',
        'Versatile living room arrangement for drinks, plant display or side use'
      ],
      photo: 'assets/living-room/center-table-gigognes.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//e/n/ensemble-de-2-tables-basses-gigognes-rondes-hb263072.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Nesting Pair'
    },

    // Living Room Carpets & Rugs
    {
      name: 'Tapis de Salon Turkey Shaggy Poils Longs',
      category: 'Carpets & Rugs',
      dimensions: '160 × 230 cm (Épaisseur: 35 mm)',
      summary: 'Ultra-plush Turkish shaggy area rug with 35mm thick microfiber pile.',
      specs: [
        'Dimensions: 160 × 230 cm (Ideal for 3-seater sofas and lounge seating)',
        'Pile height: 35 mm high-density ultra-soft shag microfiber',
        'Origin & Material: Imported Turkish yarn, 100% hypoallergenic polyester',
        'Backing: Anti-slip non-woven latex backing prevents slipping on tiles',
        'Stain-resistant fiber, shed-free and easy to vacuum'
      ],
      photo: 'assets/living-room/carpet-shaggy-turkey.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//t/a/tapis_salon_turkey_shaggy.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Turkey 35mm Shaggy'
    },
    {
      name: 'Tapis de Salon Contemporain Bleu, Marron & Blanc',
      category: 'Carpets & Rugs',
      dimensions: '140 × 200 cm (Épaisseur: 12 mm)',
      summary: 'Contemporary abstract geometric area rug with durable jacquard weave.',
      specs: [
        'Dimensions: 140 × 200 cm (Lounge, apartment & bedroom size)',
        'Weave: Precision Jacquard woven with modern abstract block pattern',
        'Material: Heat-set polypropylene fibers resistant to heavy foot traffic',
        'Pile height: 12 mm low-pile for effortless vacuuming & robot vacuums',
        'Colorfast dyes resistant to sunlight fading and tropical humidity'
      ],
      photo: 'assets/living-room/carpet-contemp-geo.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//t/a/tapis-bleu-marron-blanc.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Jacquard 140×200'
    },
    {
      name: 'Tapis de Salon Silky Coton Doux Grand Format',
      category: 'Carpets & Rugs',
      dimensions: '200 × 290 cm (Épaisseur: 15 mm)',
      summary: 'Grand-format silky cotton-blend area rug for expansive living rooms and salons.',
      specs: [
        'Dimensions: 200 × 290 cm (Executive grand format for spacious salons)',
        'Material: Ultra-soft silky cotton-poly blend providing supreme underfoot comfort',
        'Acoustic & Thermal: Dampens room echoes and insulates cold tile floors',
        'Edge binding: Reinforced stitched borders prevent fraying and curling',
        'OEKO-TEX certified non-toxic family-safe materials'
      ],
      photo: 'assets/living-room/carpet-silky-cotton.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//t/a/tapis_-_silky_-_en_cotton_moins_cher.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Grand 200×290'
    },

    // Imported Set Chairs & Sofas
    {
      name: 'Salon d\'Angle FEDEL 001 5-Places Importé',
      category: 'Imported Chairs & Sets',
      dimensions: '280 × 170 × 85 cm (Méridienne: 170 cm)',
      summary: 'Imported 5-seater corner sectional sofa upholstered in premium Norwegian velvet.',
      specs: [
        'Dimensions (L × P × H): 280 × 170 × 85 cm · Seat depth: 60 cm · Seat height: 44 cm',
        'Layout: 5-seater corner sectional with reversible chaise lounge',
        'Upholstery: Soft-touch Norwegian velvet fabric in ash grey / linen beige',
        'Cushioning: High-density D32 orthopedic foam with pocket spring support',
        'Frame: Kiln-dried solid hardwood frame with brushed metal footing'
      ],
      photo: 'assets/living-room/chair-set-imported-fedel.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//s/a/salon_d_angle_fedel001_5_places.jpg',
      ref: 'https://glotelho.cm/',
      badge: '5-Seater Sectional'
    },
    {
      name: 'Chaises de Salle à Manger & Salon HB2510129 (Set de 4)',
      category: 'Imported Chairs & Sets',
      dimensions: '88 × 45 × 45 cm · Assise: 46 cm',
      summary: 'Imported dining and living room accent chairs set with solid beechwood legs.',
      specs: [
        'Dimensions per chair (H × L × P): 88 × 45 × 45 cm · Seat height: 46 cm',
        'Package: Complete imported set of 4 padded ergonomic chairs',
        'Construction: Solid treated beechwood frame with reinforced cross braces',
        'Comfort: High-resilience padded seat cushion with durable woven fabric',
        'Maximum weight capacity: 130 kg per chair'
      ],
      photo: 'assets/living-room/chair-dining-hb2510129.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//c/h/chaise_de_salle_a_manger_hb2510129.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Set of 4 Chairs'
    },
    {
      name: 'Fauteuil de Salon Ergonomique Scandinave SP-413A',
      category: 'Imported Chairs & Sets',
      dimensions: '80 × 75 × 82 cm · Assise: 52 cm',
      summary: 'Modern high-back accent lounge armchair with ergonomic lumbar wrap and metal legs.',
      specs: [
        'Dimensions (L × P × H): 80 × 75 × 82 cm · Seat height: 45 cm · Seat depth: 52 cm',
        'Ergonomic contouring: High curved backrest with integrated armrests',
        'Fabric: Two-tone textured breathable woven linen with saddle accents',
        'Legs: Heavy-gauge matte black steel hairpin legs with floor levelers',
        'Tested weight rating up to 150 kg'
      ],
      photo: 'assets/living-room/chair-armchair-scandi.jpg',
      fallbackPhoto: 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//c/h/chaise-de-bureau-sp413a.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Accent Lounge'
    },

    // Gaming Electric Height-Adjustable Tables
    {
      name: 'Bureau Gamer Électrique Réglable en Hauteur 140cm RGB',
      category: 'Gaming Standing Desks',
      dimensions: '140 × 70 cm · Hauteur: 73.5 – 118 cm',
      summary: 'Motorized sit-stand gaming desk with dynamic RGB edge lighting and memory presets.',
      specs: [
        'Dimensions (L × P): 140 × 70 cm · Desktop thickness: 18 mm carbon-texture MDF',
        'Motorized elevation range: 73.5 cm to 118 cm (smooth quiet lift <50 dB)',
        'Digital LED touch control panel with 4 memory height presets',
        'Gaming lighting: Dynamic multi-color RGB LED light strips on side wings',
        'Accessories included: Headphone hanger hook, beverage cup holder & cable grommets',
        'Heavy-duty cold-rolled SPCC steel frame with 65 kg dynamic load rating'
      ],
      photo: 'assets/living-room/gaming-desk-electric-rgb.jpg',
      fallbackPhoto: 'https://ausdecor.com.au/cdn/shop/files/HASD-ET156E-GAME-BK-AB-202512231332-00_7f45fd85-ea04-4b91-9f26-d00bb8117f23.jpg',
      ref: 'https://glotelho.cm/',
      badge: 'Motorized Sit-Stand RGB'
    },
    {
      name: 'Bureau Assis-Debout Électrique Pro 140cm Blanc Ergonomique',
      category: 'Gaming Standing Desks',
      dimensions: '140 × 60 cm · Hauteur: 72 – 116 cm',
      summary: 'Ergonomic dual-stage electric height-adjustable desk with anti-collision safety.',
      specs: [
        'Dimensions (L × P): 140 × 60 cm · Desktop thickness: 18 mm solid seamless core',
        'Motorized elevation range: 72 cm to 116 cm with silent lift mechanism',
        'Anti-collision sensor: Automatically stops and retracts if obstacle is met',
        'Smart controller with 3 height presets, digital height readout & USB charging',
        'Under-desk cable management tray and dual monitor arm compatible',
        'Heavy-duty steel T-legs with 75 kg weight capacity'
      ],
      photo: 'assets/living-room/gaming-desk-pro-white.jpg',
      fallbackPhoto: 'https://artiss.com.au/cdn/shop/files/HASD-ET156E-GAME-WH-AB-01_1080x.jpg?v=1766643026',
      ref: 'https://glotelho.cm/',
      badge: 'Electric Memory Keypad'
    }
  ];

  window.GMAX_PRODUCT_DATA = window.GMAX_PRODUCT_DATA || {};
  window.GMAX_PRODUCT_DATA.appliance = { products };
  window.GMAX_PRODUCT_DATA.living = { products: livingRoomProducts };

  // Helper escape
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
  // 3. APPLIANCE SECTION CONTROLS & RENDERING (HISENSE, INNOVA, OSCAR)
  // =========================================================================
  const applianceCategories = [
    'All appliances',
    'Refrigerators',
    'Microwaves',
    'Washing machines',
    'Cookers',
    'Blenders',
    'Juicers',
    'Fans',
    'Standing ACs'
  ];
  const applianceBrands = ['All brands', 'Hisense', 'Innova', 'Oscar'];

  let selectedApplianceCategory = 'All appliances';
  let selectedApplianceBrand = 'All brands';

  const applianceSearch = document.getElementById('appliance-search');
  const applianceCategoryFilters = document.getElementById('appliance-category-filters');
  const applianceBrandFilters = document.getElementById('appliance-brand-filters');
  const applianceGrid = document.getElementById('appliance-grid');
  const applianceCount = document.getElementById('appliance-result-count');

  function renderFilterButtons(container, items, dataAttr, selected) {
    if (!container) return;
    container.innerHTML = items.map(item => {
      const active = item.toLowerCase() === selected.toLowerCase();
      return `<button type="button" class="appliance-filter${active ? ' active' : ''}" data-${dataAttr}="${safe(item)}">${safe(item)}</button>`;
    }).join('');
  }

  function renderAppliances() {
    if (!applianceGrid) return;
    const q = (applianceSearch ? applianceSearch.value : '').trim().toLowerCase();

    const visible = products.filter(item => {
      const matchCat = selectedApplianceCategory === 'All appliances' ||
        item.category.toLowerCase() === selectedApplianceCategory.toLowerCase();
      const matchBrand = selectedApplianceBrand === 'All brands' ||
        item.brand.toLowerCase() === selectedApplianceBrand.toLowerCase();
      const text = `${item.brand} ${item.category} ${item.model} ${item.summary} ${item.specs.join(' ')}`.toLowerCase();
      const matchSearch = !q || text.includes(q);
      return matchCat && matchBrand && matchSearch;
    });

    if (applianceCount) {
      applianceCount.textContent = `Showing ${visible.length} of ${products.length} Hisense, Innova & Oscar appliances`;
    }

    applianceGrid.innerHTML = visible.map(product => {
      const detailUrl = `product-specifications.html?kind=appliance&id=${products.indexOf(product)}`;
      return `
      <article class="appliance-card product-card">
        <figure class="appliance-photo">
          <a class="product-photo-link" href="${detailUrl}" target="_blank" rel="noopener" aria-label="Open full specifications for ${safe(product.brand + ' ' + product.model)}">
            <div class="appliance-image">
            <img src="${safe(product.photo)}" alt="${safe(product.brand + ' ' + product.model)}" loading="lazy" onerror="if(this.src!=='${safe(product.fallbackPhoto)}'){this.src='${safe(product.fallbackPhoto)}';}">
            </div>
          </a>
        </figure>
        <div class="appliance-card-content">
          <h3>${safe(product.brand + ' ' + product.model)}</h3>
          <p class="appliance-summary">${safe(product.summary)}</p>
          <a class="appliance-order-button product-spec-button" href="${detailUrl}" target="_blank" rel="noopener">ORDER NOW <span>↗</span></a>
        </div>
      </article>`;
    }).join('');

    applianceGrid.hidden = visible.length === 0;
    let empty = document.getElementById('no-appliance-results');
    if (!empty) {
      empty = document.createElement('p');
      empty.className = 'appliance-empty';
      empty.id = 'no-appliance-results';
      empty.textContent = 'No appliances match that search. Try another brand or category.';
      applianceGrid.after(empty);
    }
    empty.hidden = visible.length > 0;
  }

  if (applianceCategoryFilters && applianceBrandFilters) {
    renderFilterButtons(applianceCategoryFilters, applianceCategories, 'category', selectedApplianceCategory);
    renderFilterButtons(applianceBrandFilters, applianceBrands, 'brand', selectedApplianceBrand);

    applianceCategoryFilters.addEventListener('click', event => {
      const button = event.target.closest('[data-category]');
      if (!button) return;
      selectedApplianceCategory = button.dataset.category;
      renderFilterButtons(applianceCategoryFilters, applianceCategories, 'category', selectedApplianceCategory);
      renderAppliances();
    });

    applianceBrandFilters.addEventListener('click', event => {
      const button = event.target.closest('[data-brand]');
      if (!button) return;
      selectedApplianceBrand = button.dataset.brand;
      renderFilterButtons(applianceBrandFilters, applianceBrands, 'brand', selectedApplianceBrand);
      renderAppliances();
    });

    if (applianceSearch) {
      applianceSearch.addEventListener('input', renderAppliances);
    }
    renderAppliances();
  }

  // =========================================================================
  // 4. LIVING ROOM SECTION CONTROLS & RENDERING (FURNITURE & DESKS)
  // =========================================================================
  const livingCategories = [
    'All living room',
    'TV Stands',
    'Center Tables',
    'Carpets & Rugs',
    'Imported Chairs & Sets',
    'Gaming Standing Desks'
  ];

  let selectedLivingCategory = 'All living room';

  const livingSearch = document.getElementById('living-search');
  const livingCategoryFilters = document.getElementById('living-category-filters');
  const livingGrid = document.getElementById('living-grid');
  const livingCount = document.getElementById('living-result-count');

  function renderLiving() {
    if (!livingGrid) return;
    const q = (livingSearch ? livingSearch.value : '').trim().toLowerCase();

    const visible = livingRoomProducts.filter(item => {
      const matchCat = selectedLivingCategory === 'All living room' ||
        item.category.toLowerCase() === selectedLivingCategory.toLowerCase();
      const text = `${item.name} ${item.category} ${item.dimensions} ${item.summary} ${item.specs.join(' ')}`.toLowerCase();
      const matchSearch = !q || text.includes(q);
      return matchCat && matchSearch;
    });

    if (livingCount) {
      livingCount.textContent = `Showing ${visible.length} of ${livingRoomProducts.length} living room items & furniture`;
    }

    livingGrid.innerHTML = visible.map(item => {
      const detailUrl = `product-specifications.html?kind=living&id=${livingRoomProducts.indexOf(item)}`;
      return `
      <article class="appliance-card living-card product-card">
        <figure class="appliance-photo">
          <a class="product-photo-link" href="${detailUrl}" target="_blank" rel="noopener" aria-label="Open full specifications for ${safe(item.name)}">
            <div class="appliance-image">
            <img src="${safe(item.photo)}" alt="${safe(item.name)}" loading="lazy" onerror="if(this.src!=='${safe(item.fallbackPhoto)}'){this.src='${safe(item.fallbackPhoto)}';}">
            </div>
          </a>
        </figure>
        <div class="appliance-card-content">
          <h3>${safe(item.name)}</h3>
          <p class="appliance-summary">${safe(item.summary)}</p>
          <a class="appliance-order-button product-spec-button" href="${detailUrl}" target="_blank" rel="noopener">ORDER NOW <span>↗</span></a>
        </div>
      </article>`;
    }).join('');

    livingGrid.hidden = visible.length === 0;
    let empty = document.getElementById('no-living-results');
    if (!empty) {
      empty = document.createElement('p');
      empty.className = 'appliance-empty';
      empty.id = 'no-living-results';
      empty.textContent = 'No living room items match that search. Try another category or keyword.';
      livingGrid.after(empty);
    }
    empty.hidden = visible.length > 0;
  }

  if (livingCategoryFilters) {
    renderFilterButtons(livingCategoryFilters, livingCategories, 'livingcategory', selectedLivingCategory);

    livingCategoryFilters.addEventListener('click', event => {
      const button = event.target.closest('[data-livingcategory]');
      if (!button) return;
      selectedLivingCategory = button.dataset.livingcategory;
      renderFilterButtons(livingCategoryFilters, livingCategories, 'livingcategory', selectedLivingCategory);
      renderLiving();
    });

    if (livingSearch) {
      livingSearch.addEventListener('input', renderLiving);
    }
    renderLiving();
  }
})();
