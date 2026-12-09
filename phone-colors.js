(() => {
  const colors = {};
  const set = (names, list) => names.forEach(name => { colors[name] = list; });

  const samsung = {
    20: { base: ['Cosmic Gray', 'Cloud Blue', 'Cloud Pink'], plus: ['Cosmic Gray', 'Cloud Blue', 'Cosmic Black'], ultra: ['Cosmic Gray', 'Cosmic Black'] },
    21: { base: ['Phantom Gray', 'Phantom Pink', 'Phantom Violet', 'Phantom White'], plus: ['Phantom Black', 'Phantom Silver', 'Phantom Violet', 'Phantom Gold', 'Phantom Red'], ultra: ['Phantom Black', 'Phantom Silver', 'Phantom Titanium', 'Phantom Navy', 'Phantom Brown'] },
    22: { base: ['Phantom Black', 'Phantom White', 'Green', 'Pink Gold', 'Violet', 'Sky Blue', 'Graphite', 'Cream'], plus: ['Phantom Black', 'Phantom White', 'Green', 'Pink Gold', 'Violet', 'Sky Blue', 'Graphite', 'Cream'], ultra: ['Phantom Black', 'Phantom White', 'Green', 'Burgundy', 'Red', 'Sky Blue', 'Graphite'] },
    23: { base: ['Phantom Black', 'Green', 'Cream', 'Lavender', 'Lime', 'Sky Blue', 'Red', 'Graphite'], plus: ['Phantom Black', 'Green', 'Cream', 'Lavender', 'Lime', 'Sky Blue', 'Red', 'Graphite'], ultra: ['Phantom Black', 'Green', 'Cream', 'Lavender', 'Lime', 'Sky Blue', 'Red', 'Graphite'] },
    24: { base: ['Onyx Black', 'Marble Gray', 'Cobalt Violet', 'Amber Yellow', 'Jade Green', 'Sapphire Blue', 'Sandstone Orange'], plus: ['Onyx Black', 'Marble Gray', 'Cobalt Violet', 'Amber Yellow', 'Jade Green', 'Sapphire Blue', 'Sandstone Orange'], ultra: ['Titanium Gray', 'Titanium Black', 'Titanium Violet', 'Titanium Yellow', 'Titanium Green', 'Titanium Orange', 'Titanium Blue'] },
    25: { base: ['Navy', 'Silver Shadow', 'Icyblue', 'Mint', 'Blueblack', 'Coralred', 'Pinkgold'], plus: ['Navy', 'Silver Shadow', 'Icyblue', 'Mint', 'Blueblack', 'Coralred', 'Pinkgold'], ultra: ['Titanium Silverblue', 'Titanium Black', 'Titanium Whitesilver', 'Titanium Gray', 'Titanium Pinkgold', 'Titanium Jetblack', 'Titanium Jadegreen'] },
    26: { base: ['Cobalt Violet', 'Sky Blue', 'Black', 'White', 'Silver Shadow', 'Pink Gold'], plus: ['Cobalt Violet', 'Sky Blue', 'Black', 'White', 'Silver Shadow', 'Pink Gold'], ultra: ['Cobalt Violet', 'Sky Blue', 'Black', 'White', 'Silver Shadow', 'Pink Gold'] }
  };
  Object.entries(samsung).forEach(([year, variants]) => {
    set([`Samsung Galaxy S${year}`], variants.base);
    set([`Samsung Galaxy S${year} Plus`], variants.plus);
    set([`Samsung Galaxy S${year} Ultra`], variants.ultra);
  });

  const iphones = {
    11: { standard: ['Black', 'Green', 'Yellow', 'Purple', '(PRODUCT)RED', 'White'], pro: ['Gold', 'Space Gray', 'Silver', 'Midnight Green'] },
    12: { standard: ['Black', 'White', '(PRODUCT)RED', 'Green', 'Blue', 'Purple'], pro: ['Silver', 'Graphite', 'Gold', 'Pacific Blue'] },
    13: { standard: ['(PRODUCT)RED', 'Starlight', 'Midnight', 'Blue', 'Pink', 'Green'], pro: ['Graphite', 'Gold', 'Silver', 'Sierra Blue', 'Alpine Green'] },
    14: { standard: ['Midnight', 'Purple', 'Starlight', '(PRODUCT)RED', 'Blue', 'Yellow'], pro: ['Space Black', 'Silver', 'Gold', 'Deep Purple'] },
    15: { standard: ['Black', 'Blue', 'Green', 'Yellow', 'Pink'], pro: ['Black Titanium', 'White Titanium', 'Blue Titanium', 'Natural Titanium'] },
    16: { standard: ['Black', 'White', 'Pink', 'Teal', 'Ultramarine'], pro: ['Black Titanium', 'White Titanium', 'Natural Titanium', 'Desert Titanium'] },
    17: { standard: ['Black', 'White', 'Mist Blue', 'Sage', 'Lavender'], pro: ['Silver', 'Cosmic Orange', 'Deep Blue'] },
    18: { pro: ['Black', 'Silver', 'Glacier', 'Burgundy'] }
  };
  Object.entries(iphones).forEach(([year, variants]) => {
    const regular = variants.standard;
    if (year === '12') set(['iPhone 12', 'iPhone 12 mini'], regular);
    else if (year === '13') set(['iPhone 13', 'iPhone 13 mini'], regular);
    else if (regular) set([`iPhone ${year}`, `iPhone ${year} Plus`], regular);
    const proName = variants.pro;
    if (proName) set([`iPhone ${year} Pro`, `iPhone ${year} Pro Max`], proName);
  });
  set(['iPhone 17 Air'], ['Space Black', 'Cloud White', 'Light Gold', 'Sky Blue']);
  set(['iPhone Duo'], ['Night Sky', 'Star White']);

  const pixels = {
    'Google Pixel 6': ['Stormy Black', 'Kinda Coral', 'Sorta Seafoam'],
    'Google Pixel 6 Pro': ['Stormy Black', 'Cloudy White', 'Sorta Sunny'],
    'Google Pixel 6a': ['Charcoal', 'Chalk', 'Sage'],
    'Google Pixel 7': ['Obsidian', 'Snow', 'Lemongrass'],
    'Google Pixel 7 Pro': ['Obsidian', 'Snow', 'Hazel'],
    'Google Pixel 7a': ['Charcoal', 'Snow', 'Sea'],
    'Google Pixel Fold': ['Obsidian', 'Porcelain'],
    'Google Pixel 8': ['Obsidian', 'Hazel', 'Rose'],
    'Google Pixel 8 Pro': ['Obsidian', 'Porcelain', 'Bay'],
    'Google Pixel 8a': ['Obsidian', 'Porcelain', 'Bay', 'Aloe'],
    'Google Pixel 9': ['Obsidian', 'Porcelain', 'Wintergreen', 'Peony'],
    'Google Pixel 9 Pro': ['Obsidian', 'Porcelain', 'Rose Quartz', 'Hazel'],
    'Google Pixel 9 Pro XL': ['Obsidian', 'Porcelain', 'Rose Quartz', 'Hazel'],
    'Google Pixel 9 Pro Fold': ['Obsidian', 'Porcelain'],
    'Google Pixel 9a': ['Obsidian', 'Porcelain', 'Iris', 'Peony'],
    'Google Pixel 10': ['Indigo', 'Frost', 'Lemongrass', 'Obsidian'],
    'Google Pixel 10 Pro': ['Moonstone', 'Jade', 'Porcelain', 'Obsidian'],
    'Google Pixel 10 Pro XL': ['Moonstone', 'Jade', 'Porcelain', 'Obsidian'],
    'Google Pixel 10 Pro Fold': ['Moonstone', 'Jade'],
    'Google Pixel 10a': ['Obsidian', 'Fog', 'Berry', 'Lavender'],
    'Google Pixel 11': ['Frost', 'Pistachio', 'Hibiscus', 'Obsidian'],
    'Google Pixel 11 Pro': ['Canyon', 'Olive', 'Fog', 'Obsidian'],
    'Google Pixel 11 Pro XL': ['Canyon', 'Olive', 'Fog', 'Obsidian'],
    'Google Pixel 11 Pro Fold': ['Olive', 'Obsidian']
  };
  Object.assign(colors, pixels);
  window.GMAX_PHONE_COLORS = colors;
})();
