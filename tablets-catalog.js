(() => {
  const tablets = [];
  const add = (brand, family, model, year, display, chipset, camera, storage) => {
    tablets.push({ brand, family, model, year, display, chipset, camera, storage });
  };
  const samsungS = (model, year, display, chipset, camera, storage) =>
    add('Samsung', 'Galaxy Tab S', `Samsung Galaxy Tab ${model}`, year, display, chipset, camera, storage);
  const samsungA = (model, year, display, chipset, camera, storage) =>
    add('Samsung', 'Galaxy Tab A', `Samsung Galaxy Tab ${model}`, year, display, chipset, camera, storage);
  const ipadAir = (model, year, display, chipset, camera, storage) =>
    add('Apple', 'iPad Air', `Apple iPad Air ${model}`, year, display, chipset, camera, storage);
  const ipadPro = (model, year, display, chipset, camera, storage) =>
    add('Apple', 'iPad Pro', `Apple iPad Pro ${model}`, year, display, chipset, camera, storage);

  // Samsung Galaxy Tab S: major generations and Lite/FE releases, without regional SKUs.
  samsungS('S5e', 2019, '10.5-inch Super AMOLED', 'Qualcomm Snapdragon 670', '13 MP', ['64 GB', '128 GB']);
  samsungS('S6', 2019, '10.5-inch Super AMOLED', 'Qualcomm Snapdragon 855', '13 MP + 5 MP', ['128 GB', '256 GB']);
  samsungS('S6 Lite (2020)', 2020, '10.4-inch LCD', 'Samsung Exynos 9611', '8 MP', ['64 GB', '128 GB']);
  samsungS('S7', 2020, '11-inch LTPS LCD, 120 Hz', 'Qualcomm Snapdragon 865+', '13 MP + 5 MP', ['128 GB', '256 GB']);
  samsungS('S7+', 2020, '12.4-inch Super AMOLED, 120 Hz', 'Qualcomm Snapdragon 865+', '13 MP + 5 MP', ['128 GB', '256 GB']);
  samsungS('S6 Lite (2022)', 2022, '10.4-inch LCD', 'Qualcomm Snapdragon 720G', '8 MP', ['64 GB', '128 GB']);
  samsungS('S7 FE', 2021, '12.4-inch LCD', 'Snapdragon 750G (5G) / 778G (Wi-Fi)', '8 MP', ['64 GB', '128 GB']);
  samsungS('S6 Lite (2024)', 2024, '10.4-inch LCD', 'Samsung Exynos 1280', '8 MP', ['64 GB', '128 GB']);
  samsungS('S8', 2022, '11-inch LCD, 120 Hz', 'Qualcomm Snapdragon 8 Gen 1', '13 MP + 6 MP', ['128 GB', '256 GB']);
  samsungS('S8+', 2022, '12.4-inch Super AMOLED, 120 Hz', 'Qualcomm Snapdragon 8 Gen 1', '13 MP + 6 MP', ['128 GB', '256 GB']);
  samsungS('S8 Ultra', 2022, '14.6-inch Super AMOLED, 120 Hz', 'Qualcomm Snapdragon 8 Gen 1', '13 MP + 6 MP', ['128 GB', '256 GB', '512 GB']);
  samsungS('S9', 2023, '11-inch Dynamic AMOLED 2X, 120 Hz', 'Snapdragon 8 Gen 2 for Galaxy', '13 MP', ['128 GB', '256 GB']);
  samsungS('S9+', 2023, '12.4-inch Dynamic AMOLED 2X, 120 Hz', 'Snapdragon 8 Gen 2 for Galaxy', '13 MP + 8 MP', ['256 GB', '512 GB']);
  samsungS('S9 Ultra', 2023, '14.6-inch Dynamic AMOLED 2X, 120 Hz', 'Snapdragon 8 Gen 2 for Galaxy', '13 MP + 8 MP', ['256 GB', '512 GB', '1 TB']);
  samsungS('S9 FE', 2023, '10.9-inch LCD, 90 Hz', 'Samsung Exynos 1380', '8 MP', ['128 GB', '256 GB']);
  samsungS('S9 FE+', 2023, '12.4-inch LCD, 90 Hz', 'Samsung Exynos 1380', '8 MP', ['128 GB', '256 GB']);
  samsungS('S10+', 2024, '12.4-inch Dynamic AMOLED 2X, 120 Hz', 'MediaTek Dimensity 9300+', '13 MP + 8 MP', ['256 GB', '512 GB', '1 TB']);
  samsungS('S10 Ultra', 2024, '14.6-inch Dynamic AMOLED 2X, 120 Hz', 'MediaTek Dimensity 9300+', '13 MP + 8 MP', ['256 GB', '512 GB', '1 TB']);
  samsungS('S10 Lite', 2025, '10.9-inch LCD, up to 90 Hz', 'Samsung Exynos 1380', '8 MP', ['128 GB', '256 GB']);
  samsungS('S10 FE', 2025, '10.9-inch LCD, 90 Hz', 'Samsung Exynos 1580', '13 MP', ['128 GB', '256 GB']);
  samsungS('S10 FE+', 2025, '13.1-inch LCD, 90 Hz', 'Samsung Exynos 1580', '13 MP', ['128 GB', '256 GB']);
  samsungS('S11', 2025, '11-inch Dynamic AMOLED 2X, 120 Hz', 'MediaTek Dimensity 9400+', '13 MP', ['128 GB', '256 GB']);
  samsungS('S11 Ultra', 2025, '14.6-inch Dynamic AMOLED 2X, 120 Hz', 'MediaTek Dimensity 9400+', '13 MP + 8 MP', ['256 GB', '512 GB', '1 TB']);
  samsungS('S12+', 2026, '12.6-inch Dynamic AMOLED 2X, up to 120 Hz', 'MediaTek Dimensity 9500', '13 MP + 8 MP', ['256 GB', '512 GB']);
  samsungS('S12 Ultra', 2026, '14.6-inch Dynamic AMOLED 2X, up to 120 Hz', 'MediaTek Dimensity 9500', '13 MP + 8 MP', ['256 GB', '512 GB', '1 TB']);

  // Current Galaxy Tab A models from A9 onward.
  samsungA('A9', 2023, '8.7-inch TFT LCD', 'MediaTek Helio G99', '8 MP', ['64 GB', '128 GB']);
  samsungA('A9+', 2023, '11-inch TFT LCD, up to 90 Hz', 'Qualcomm Snapdragon 695', '8 MP', ['64 GB', '128 GB']);
  samsungA('A11', 2025, '8.7-inch TFT LCD, up to 90 Hz', 'MediaTek Helio G99', '8 MP', ['64 GB', '128 GB']);
  samsungA('A11+', 2025, '11-inch TFT LCD, up to 90 Hz', 'MediaTek MT8775', '8 MP', ['128 GB', '256 GB']);

  // iPad Air generations; Apple did not release an iPad Air model in 2018.
  ipadAir('(3rd generation)', 2019, '10.5-inch Retina LCD', 'Apple A12 Bionic', '8 MP', ['64 GB', '256 GB']);
  ipadAir('(4th generation)', 2020, '10.9-inch Liquid Retina LCD', 'Apple A14 Bionic', '12 MP', ['64 GB', '256 GB']);
  ipadAir('(5th generation)', 2022, '10.9-inch Liquid Retina LCD', 'Apple M1', '12 MP', ['64 GB', '256 GB']);
  ipadAir('11-inch (M2)', 2024, '11-inch Liquid Retina LCD', 'Apple M2', '12 MP', ['128 GB', '256 GB', '512 GB', '1 TB']);
  ipadAir('13-inch (M2)', 2024, '13-inch Liquid Retina LCD', 'Apple M2', '12 MP', ['128 GB', '256 GB', '512 GB', '1 TB']);
  ipadAir('11-inch (M3)', 2025, '11-inch Liquid Retina LCD', 'Apple M3', '12 MP', ['128 GB', '256 GB', '512 GB', '1 TB']);
  ipadAir('13-inch (M3)', 2025, '13-inch Liquid Retina LCD', 'Apple M3', '12 MP', ['128 GB', '256 GB', '512 GB', '1 TB']);
  ipadAir('11-inch (M4)', 2026, '11-inch Liquid Retina LCD', 'Apple M4', '12 MP', ['128 GB', '256 GB', '512 GB', '1 TB']);
  ipadAir('13-inch (M4)', 2026, '13-inch Liquid Retina LCD', 'Apple M4', '12 MP', ['128 GB', '256 GB', '512 GB', '1 TB']);

  // iPad Pro sizes and generations released from 2018 through 2025.
  ipadPro('11-inch (1st generation)', 2018, '11-inch Liquid Retina LCD', 'Apple A12X Bionic', '12 MP', ['64 GB', '256 GB', '512 GB', '1 TB']);
  ipadPro('12.9-inch (3rd generation)', 2018, '12.9-inch Liquid Retina LCD', 'Apple A12X Bionic', '12 MP', ['64 GB', '256 GB', '512 GB', '1 TB']);
  ipadPro('11-inch (2nd generation)', 2020, '11-inch Liquid Retina LCD', 'Apple A12Z Bionic', '12 MP + 10 MP, LiDAR', ['128 GB', '256 GB', '512 GB', '1 TB']);
  ipadPro('12.9-inch (4th generation)', 2020, '12.9-inch Liquid Retina LCD', 'Apple A12Z Bionic', '12 MP + 10 MP, LiDAR', ['128 GB', '256 GB', '512 GB', '1 TB']);
  ipadPro('11-inch (3rd generation)', 2021, '11-inch Liquid Retina LCD', 'Apple M1', '12 MP + 10 MP, LiDAR', ['128 GB', '256 GB', '512 GB', '1 TB', '2 TB']);
  ipadPro('12.9-inch (5th generation)', 2021, '12.9-inch Liquid Retina XDR mini-LED', 'Apple M1', '12 MP + 10 MP, LiDAR', ['128 GB', '256 GB', '512 GB', '1 TB', '2 TB']);
  ipadPro('11-inch (4th generation)', 2022, '11-inch Liquid Retina LCD', 'Apple M2', '12 MP + 10 MP, LiDAR', ['128 GB', '256 GB', '512 GB', '1 TB', '2 TB']);
  ipadPro('12.9-inch (6th generation)', 2022, '12.9-inch Liquid Retina XDR mini-LED', 'Apple M2', '12 MP + 10 MP, LiDAR', ['128 GB', '256 GB', '512 GB', '1 TB', '2 TB']);
  ipadPro('11-inch (M4)', 2024, '11-inch Ultra Retina XDR OLED', 'Apple M4', '12 MP', ['256 GB', '512 GB', '1 TB', '2 TB']);
  ipadPro('13-inch (M4)', 2024, '13-inch Ultra Retina XDR OLED', 'Apple M4', '12 MP', ['256 GB', '512 GB', '1 TB', '2 TB']);
  ipadPro('11-inch (M5)', 2025, '11-inch Ultra Retina XDR OLED', 'Apple M5', '12 MP', ['256 GB', '512 GB', '1 TB', '2 TB']);
  ipadPro('13-inch (M5)', 2025, '13-inch Ultra Retina XDR OLED', 'Apple M5', '12 MP', ['256 GB', '512 GB', '1 TB', '2 TB']);

  const families = [
    { brand: 'Samsung', family: 'Galaxy Tab S', heading: 'Samsung Galaxy Tab S series', intro: 'Flagship Galaxy tablets, including Lite and Fan Edition generations.' },
    { brand: 'Samsung', family: 'Galaxy Tab A', heading: 'Samsung Galaxy Tab A series', intro: 'Current Galaxy Tab A models from A9 onward.' },
    { brand: 'Apple', family: 'iPad Air', heading: 'Apple iPad Air', intro: 'iPad Air generations from 2019 through the 2026 M4 models.' },
    { brand: 'Apple', family: 'iPad Pro', heading: 'Apple iPad Pro', intro: 'Released iPad Pro generations from 2018 through the 2025 M5 models.' }
  ];
  const appleSupportSource = 'https://support.apple.com/en-us/108043';
  const samsungSources = {
    s5e: 'https://www.samsungmobilepress.com/media-assets/galaxy_tabs5e',
    s6: 'https://www.samsungmobilepress.com/media-assets/galaxy_tabs6',
    s6Lite: 'https://www.samsungmobilepress.com/media-assets/galaxy_tabs6_lite',
    s7: 'https://www.samsungmobilepress.com/media-assets/galaxy_tabs7',
    s7Plus: 'https://www.samsungmobilepress.com/media-assets/galaxy_tabs7_plus',
    s7Fe: 'https://www.samsungmobilepress.com/media-assets/galaxy_tab_s7_fe',
    s8: 'https://img.us.news.samsung.com/us/wp-content/uploads/2022/02/09101705/Galaxy-Tab-S8_Silver_R30-scaled.jpg',
    s8Plus: 'https://www.samsungmobilepress.com/media-assets/galaxy-tab-s8-plus',
    s9: 'https://www.samsungmobilepress.com/media-assets/galaxy-tab-s9',
    s9Plus: 'https://www.samsungmobilepress.com/media-assets/galaxy-tab-s9plus',
    s9Ultra: 'https://www.samsungmobilepress.com/media-assets/galaxy-tab-s9-ultra',
    s9Fe: 'https://www.samsungmobilepress.com/media-assets/galaxy-tab-s9-fe',
    s9FePlus: 'https://www.samsungmobilepress.com/media-assets/galaxy-tab-s9-fe-plus',
    s10Lite: 'https://www.samsungmobilepress.com/media-assets/galaxy-tab-s10-lite',
    s10Fe: 'https://www.samsungmobilepress.com/media-assets/galaxy-tab-s10-fe',
    s10FePlus: 'https://www.samsung.com/us/tablets/galaxy-tab-s10-fe/buy/galaxy-tab-s10-fe-plus-blue-128gb-sku-sm-x620nlbaxar/',
    s10Plus: 'https://www.samsung.com/us/tablets/galaxy-tab-s10/buy/galaxy-tab-s10-plus-256gb-moonstone-gray-wi-fi-sm-x820nzaaxar/',
    s10Ultra: 'https://www.samsung.com/us/tablets/compare/',
    s11: 'https://www.samsungmobilepress.com/media-assets/galaxy-tab-s11',
    s11Ultra: 'https://www.samsungmobilepress.com/media-assets/galaxy-tab-s11-ultra',
    s12: 'https://www.samsung.com/us/tablets/galaxy-tab-s12/',
    a11Plus: 'https://www.samsung.com/us/tablets/galaxy-tab-a11-plus/'
  };
  const glotelhoSources = {
    galaxyTabA9: 'https://glotelho.cm/product/tablette-samsung-galaxy-tab-a9-2023-64-go-4go-ram-8-7-5100-mah-8mp-2mp-1nano-sim-garantie-24-mois-boitier-de-recharge-original-samsung-25w-65254',
    galaxyTabA9Plus: 'https://glotelho.cm/product/tablette-samsung-galaxy-tab-a9-2023-64-go-4go-ram-11-7040-mah-8mp-5mp-1nano-sim-garantie-24-mois-boitier-de-recharge-original-samsung-25w-65255',
    galaxyTabA11: 'https://glotelho.cm/product/samsung-galaxy-tab-a11-64-go-4go-ram-67583',
    galaxyTabA11Plus: 'https://glotelho.cm/product/tablette-samsung-galaxy-tab-a11-plus-5g-128go-6go-ram-garantie-24-mois-70430',
    ipadAir3: 'https://glotelho.cm/product/tablette-ipad-air-wifi-cellulaire-10-5-pouces-64-go-gris-sideral-2019-28091',
    ipadAirM2_11: 'https://glotelho.cm/product/apple-ipad-air-2024-apple-m2-1-to-8-go-ram-11-wifi-cellulaire-5e-generation-12-mp-12-mp-7606-mah-65504',
    ipadAirM2_13: 'https://glotelho.cm/product/apple-ipad-air-2024-13-wi-fi-apple-m2-512-go-8-go-ram-12-mp-12-mp-9705-mah-12-mois-de-garantie-65456',
    ipadAirM4_13: 'https://glotelho.cm/product/tablette-apple-ipad-air-13-m4-256go-wifi-cellular-5g-75230',
    ipadProM5_11: 'https://glotelho.cm/product/tablette-apple-ipad-pro-11-m5-cellular-wifi-256go-12go-ram-garantie-18-mois-74771',
    ipadProM5_13: 'https://glotelho.cm/product/apple-ipad-pro-13-2025-512-go-12-go-ram-70306'
  };
  const commonsSource = (file, source, credit, license = 'CC BY-SA 4.0') => ({
    src: `assets/tablets/samsung/commons/${file}`,
    source,
    credit,
    license,
    licenseUrl: license === 'CC0'
      ? 'https://creativecommons.org/publicdomain/zero/1.0/'
      : license === 'CC BY 4.0'
        ? 'https://creativecommons.org/licenses/by/4.0/'
        : 'https://creativecommons.org/licenses/by-sa/4.0/'
  });
  const applePhoto = file => ({
    src: `assets/tablets/apple/${file}`,
    source: appleSupportSource,
    credit: 'Apple Support product image'
  });
  const samsungPhoto = (file, source) => ({
    src: `assets/tablets/samsung/official/${file}`,
    source,
    credit: 'Samsung product image'
  });
  const glotelhoPhoto = (file, source) => ({
    src: `assets/tablets/glotelho/${file}`,
    source,
    credit: 'Glotelho product photo'
  });
  const tabletPhotos = {
    'Samsung Galaxy Tab S5e': samsungPhoto('galaxy-tab-s5e.jpg', samsungSources.s5e),
    'Samsung Galaxy Tab S6': samsungPhoto('galaxy-tab-s6.jpg', samsungSources.s6),
    'Samsung Galaxy Tab S6 Lite (2020)': samsungPhoto('galaxy-tab-s6-lite.jpg', samsungSources.s6Lite),
    'Samsung Galaxy Tab S6 Lite (2022)': samsungPhoto('galaxy-tab-s6-lite.jpg', samsungSources.s6Lite),
    'Samsung Galaxy Tab S6 Lite (2024)': samsungPhoto('galaxy-tab-s6-lite.jpg', samsungSources.s6Lite),
    'Samsung Galaxy Tab S7': samsungPhoto('galaxy-tab-s7.jpg', samsungSources.s7),
    'Samsung Galaxy Tab S7+': samsungPhoto('galaxy-tab-s7-plus.jpg', samsungSources.s7Plus),
    'Samsung Galaxy Tab S7 FE': samsungPhoto('galaxy-tab-s7-fe.jpg', samsungSources.s7Fe),
    'Samsung Galaxy Tab S8': samsungPhoto('galaxy-tab-s8.jpg', samsungSources.s8),
    'Samsung Galaxy Tab S8+': samsungPhoto('galaxy-tab-s8-plus.jpg', samsungSources.s8Plus),
    'Samsung Galaxy Tab S8 Ultra': commonsSource('galaxy-tab-s8-ultra.jpg', 'https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_Tab_S8_Ultra.jpg', 'Photo by Dylan240', 'CC0'),
    'Samsung Galaxy Tab A9': glotelhoPhoto('galaxy-tab-a9.jpg', glotelhoSources.galaxyTabA9),
    'Samsung Galaxy Tab A9+': glotelhoPhoto('galaxy-tab-a9-plus.jpg', glotelhoSources.galaxyTabA9Plus),
    'Samsung Galaxy Tab A11': glotelhoPhoto('galaxy-tab-a11.jpg', glotelhoSources.galaxyTabA11),
    'Samsung Galaxy Tab S9': samsungPhoto('galaxy-tab-s9.jpg', samsungSources.s9),
    'Samsung Galaxy Tab S9+': samsungPhoto('galaxy-tab-s9-plus.jpg', samsungSources.s9Plus),
    'Samsung Galaxy Tab S9 Ultra': samsungPhoto('galaxy-tab-s9-ultra.jpg', samsungSources.s9Ultra),
    'Samsung Galaxy Tab S9 FE': samsungPhoto('galaxy-tab-s9-fe.jpg', samsungSources.s9Fe),
    'Samsung Galaxy Tab S9 FE+': samsungPhoto('galaxy-tab-s9-fe-plus.jpg', samsungSources.s9FePlus),
    'Samsung Galaxy Tab S10 Lite': samsungPhoto('galaxy-tab-s10-lite.jpg', samsungSources.s10Lite),
    'Samsung Galaxy Tab S10 FE': samsungPhoto('galaxy-tab-s10-fe.jpg', samsungSources.s10Fe),
    'Samsung Galaxy Tab S10 FE+': samsungPhoto('galaxy-tab-s10-fe-plus.jpg', samsungSources.s10FePlus),
    'Samsung Galaxy Tab S10+': samsungPhoto('galaxy-tab-s10-plus.jpg', samsungSources.s10Plus),
    'Samsung Galaxy Tab S10 Ultra': samsungPhoto('galaxy-tab-s10-ultra.jpg', samsungSources.s10Ultra),
    'Samsung Galaxy Tab S11': samsungPhoto('galaxy-tab-s11.jpg', samsungSources.s11),
    'Samsung Galaxy Tab S11 Ultra': samsungPhoto('galaxy-tab-s11-ultra-official.jpg', samsungSources.s11Ultra),
    'Samsung Galaxy Tab S12+': samsungPhoto('galaxy-tab-s12-plus.jpg', samsungSources.s12),
    'Samsung Galaxy Tab S12 Ultra': samsungPhoto('galaxy-tab-s12-ultra.jpg', samsungSources.s12),
    'Samsung Galaxy Tab A11+': glotelhoPhoto('galaxy-tab-a11-plus.jpg', glotelhoSources.galaxyTabA11Plus),
    'Apple iPad Air (3rd generation)': glotelhoPhoto('ipad-air-3-2019.jpg', glotelhoSources.ipadAir3),
    'Apple iPad Air (4th generation)': applePhoto('ipad-air-4-2020.png'),
    'Apple iPad Air (5th generation)': applePhoto('ipad-air-5-2022.png'),
    'Apple iPad Air 11-inch (M2)': glotelhoPhoto('ipad-air-m2-2024-11.jpg', glotelhoSources.ipadAirM2_11),
    'Apple iPad Air 13-inch (M2)': glotelhoPhoto('ipad-air-m2-2024-13.jpg', glotelhoSources.ipadAirM2_13),
    'Apple iPad Air 11-inch (M3)': applePhoto('ipad-air-m3-2025-11.png'),
    'Apple iPad Air 13-inch (M3)': applePhoto('ipad-air-m3-2025-13.png'),
    'Apple iPad Air 11-inch (M4)': applePhoto('ipad-air-m4-2026-11.png'),
    'Apple iPad Air 13-inch (M4)': glotelhoPhoto('ipad-air-m4-2026-13.jpg', glotelhoSources.ipadAirM4_13),
    'Apple iPad Pro 11-inch (1st generation)': applePhoto('ipad-pro-2018-11.png'),
    'Apple iPad Pro 12.9-inch (3rd generation)': applePhoto('ipad-pro-2018-12-9.png'),
    'Apple iPad Pro 11-inch (2nd generation)': applePhoto('ipad-pro-2020-11.png'),
    'Apple iPad Pro 12.9-inch (4th generation)': applePhoto('ipad-pro-2020-12-9.png'),
    'Apple iPad Pro 11-inch (3rd generation)': applePhoto('ipad-pro-2021-11.png'),
    'Apple iPad Pro 12.9-inch (5th generation)': applePhoto('ipad-pro-2021-12-9.png'),
    'Apple iPad Pro 11-inch (4th generation)': applePhoto('ipad-pro-2022-11.png'),
    'Apple iPad Pro 12.9-inch (6th generation)': applePhoto('ipad-pro-2022-12-9.png'),
    'Apple iPad Pro 11-inch (M4)': applePhoto('ipad-pro-m4-2024-11.png'),
    'Apple iPad Pro 13-inch (M4)': applePhoto('ipad-pro-m4-2024-13.png'),
    'Apple iPad Pro 11-inch (M5)': glotelhoPhoto('ipad-pro-m5-2025-11.jpg', glotelhoSources.ipadProM5_11),
    'Apple iPad Pro 13-inch (M5)': glotelhoPhoto('ipad-pro-m5-2025-13.jpg', glotelhoSources.ipadProM5_13),
  };
  window.GMAX_PRODUCT_DATA = window.GMAX_PRODUCT_DATA || {};
  window.GMAX_PRODUCT_DATA.tablet = { products: tablets, photos: tabletPhotos };

  const groups = document.getElementById('tablet-groups');
  const count = document.getElementById('tablet-count');
  const empty = document.getElementById('no-tablet-results');
  const search = document.getElementById('tablet-search');
  let selectedBrand = 'all';
  let selectedFamily = 'all';
  const safe = value => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  if (!groups || !count || !empty || !search) return;

  function render() {
    const query = search.value.trim().toLowerCase();
    const visible = tablets.filter(tablet => {
      const brandMatch = selectedBrand === 'all' || tablet.brand === selectedBrand;
      const familyMatch = selectedFamily === 'all' || tablet.family === selectedFamily;
      const searchMatch = `${tablet.brand} ${tablet.family} ${tablet.model} ${tablet.year} ${tablet.display} ${tablet.chipset} ${tablet.camera} ${tablet.storage.join(' ')}`.toLowerCase().includes(query);
      return brandMatch && familyMatch && searchMatch;
    });

    count.textContent = `${visible.length} tablet ${visible.length === 1 ? 'model' : 'models'}`;
    empty.hidden = visible.length > 0;
    groups.innerHTML = families.map(family => {
      if ((selectedBrand !== 'all' && family.brand !== selectedBrand) ||
          (selectedFamily !== 'all' && family.family !== selectedFamily)) return '';
      const list = visible.filter(tablet => tablet.family === family.family);
      if (!list.length) return '';
      return `<section class="phone-family tablet-family"><div class="phone-family-heading"><div><span class="family-brand">${safe(family.brand)}</span><h3>${safe(family.heading)}</h3></div><p>${safe(family.intro)}</p></div><div class="phone-grid tablet-grid">${list.map(tablet => {
        const screenLabel = tablet.family.startsWith('iPad') ? tablet.family : tablet.family.replace('Galaxy Tab ', 'Tab ');
        const photo = tabletPhotos[tablet.model];
        const photoContent = photo
          ? `<img class="tablet-product-photo" data-model="${safe(tablet.model)}" src="${safe(photo.src)}" alt="${safe(tablet.model)} product photo" loading="lazy" decoding="async">`
          : `<div class="tablet-illustration ${tablet.brand === 'Apple' ? 'tablet-apple' : 'tablet-samsung'}"><div class="tablet-device"><span class="tablet-camera-dot"></span><div class="tablet-screen"><span>${safe(tablet.brand === 'Apple' ? 'APPLE' : 'SAMSUNG')}</span><b>${safe(screenLabel)}</b><small>${safe(tablet.year)}</small></div></div></div>`;
        const detailUrl = `product-specifications.html?kind=tablet&id=${tablets.indexOf(tablet)}`;
        const summary = `${tablet.display} · ${tablet.chipset} · ${tablet.camera} rear camera`;
        return `<article class="phone-card tablet-card product-card">
          <figure class="tablet-card-photo" aria-label="Product photo for ${safe(tablet.model)}">
            <a class="product-photo-link" href="${detailUrl}" target="_blank" rel="noopener" aria-label="Open full specifications for ${safe(tablet.model)}">${photoContent}</a>
          </figure>
          <div class="product-card-content"><h4>${safe(tablet.model)}</h4><p class="product-card-summary">${safe(summary)}</p>
            <a class="phone-order-button product-spec-button" href="${detailUrl}" target="_blank" rel="noopener">ORDER NOW <span>↗</span></a>
          </div>
        </article>`;
      }).join('')}</div></section>`;
    }).join('');
  }

  document.querySelectorAll('.tablet-brand-filter').forEach(button => button.addEventListener('click', () => {
    selectedBrand = button.dataset.brand;
    document.querySelectorAll('.tablet-brand-filter').forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    render();
  }));
  document.querySelectorAll('.tablet-family-filter').forEach(button => button.addEventListener('click', () => {
    selectedFamily = button.dataset.family;
    document.querySelectorAll('.tablet-family-filter').forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    render();
  }));
  search.addEventListener('input', render);
  render();
})();
