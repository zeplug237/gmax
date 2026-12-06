const fs = require('fs');
const path = require('path');

const items = [
  // Brand appliances (Fans & Mini Standing ACs)
  {
    out: 'assets/appliances/hisense-ap09-ac.jpg',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//c/l/climatiseur_portable_hisense_9_000_btu.jpg',
      'https://hisense.co.uk/wp-content/uploads/2021/04/AP-09CR4SEJS00-1.jpg'
    ]
  },
  {
    out: 'assets/appliances/hisense-ap12-ac.jpg',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//c/l/climatiseurs-portatifs-hisense-_-12-000-btu-_1_5-cv_-_-ap12nxg.jpg'
    ]
  },
  {
    out: 'assets/appliances/hisense-hsf16-fan.webp',
    urls: [
      'https://luxcom.co.ke/wp-content/uploads/2026/07/Hisense-HSF35WE73M-Stand-Fan.jpg',
      'https://hisense.com.gh/wp-content/uploads/2020/09/Hisense-16-Stand-Fan.jpg'
    ]
  },
  {
    out: 'assets/appliances/innova-in8xacp-ac.jpg',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//c/l/climatiseur_portable_innova_-_9_000_btu_1_25_cv_1_.jpg'
    ]
  },
  {
    out: 'assets/appliances/innova-in30ac-cooler.jpg',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//v/e/ventilateur_brumisateur_innova_in30ac_30l_3_.jpg'
    ]
  },
  {
    out: 'assets/appliances/innova-in16sf-fan.jpg',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//v/e/ventilateur_sur_pied_rechargeable_2.jpg'
    ]
  },
  {
    out: 'assets/appliances/oscar-osc09c-ac.jpg',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//c/l/climatiseur_oscar_inverter_-_1_25_cv_.jpg'
    ]
  },
  {
    out: 'assets/appliances/oscar-os8918-fan.jpg',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//v/e/ventilateur_eau_oscar_16_pouces_-_a.jpg'
    ]
  },
  {
    out: 'assets/appliances/oscar-osc16-fan.jpg',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//v/e/ventilateur_oscar_noir_-_a.jpg'
    ]
  },

  // Living Room items
  {
    out: 'assets/living-room/tv-stand-kutis.png',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//m/e/meuble_tv_moderne_kutis.jpg'
    ]
  },
  {
    out: 'assets/living-room/tv-stand-703.png',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//m/e/meuble_tv_703.jpg'
    ]
  },
  {
    out: 'assets/living-room/tv-stand-cronos.jpg',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//m/e/meuble_tv_cronos_2.2_-_jusqu_75_pouces_6_.jpg'
    ]
  },
  {
    out: 'assets/living-room/tv-stand-scandi-white.jpg',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//m/e/meuble_tv_scandinave_blanc_pour_ecrans_85_pouces_6_.jpg'
    ]
  },
  {
    out: 'assets/living-room/center-table-704.jpg',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//t/a/table_basse_centrale_de_salon_mod_le_704_5.jpg'
    ]
  },
  {
    out: 'assets/living-room/center-table-hb2510099.jpg',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//t/a/table_basse_2_en_1_120_60_46_cm_marronnoir_hb2510099.jpg'
    ]
  },
  {
    out: 'assets/living-room/center-table-gigognes.jpg',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//e/n/ensemble-de-2-tables-basses-gigognes-rondes-hb263072.jpg'
    ]
  },
  {
    out: 'assets/living-room/carpet-shaggy-turkey.png',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//t/a/tapis_salon_turkey_shaggy.jpg'
    ]
  },
  {
    out: 'assets/living-room/carpet-contemp-geo.jpg',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//t/a/tapis-bleu-marron-blanc.jpg'
    ]
  },
  {
    out: 'assets/living-room/carpet-silky-cotton.jpg',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//t/a/tapis_-_silky_-_en_cotton_moins_cher.jpg'
    ]
  },
  {
    out: 'assets/living-room/chair-set-imported-fedel.jpg',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//s/a/salon_d_angle_fedel001_5_places.jpg'
    ]
  },
  {
    out: 'assets/living-room/chair-dining-hb2510129.png',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//c/h/chaise_de_salle_a_manger_hb2510129.jpg'
    ]
  },
  {
    out: 'assets/living-room/chair-armchair-scandi.png',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//c/h/chaise-de-bureau-sp413a.jpg',
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//c/h/chaise_de_salle_a_manger_en_cuir_et_m_tal_csm-dc147m_1_.jpg'
    ]
  },
  {
    out: 'assets/living-room/gaming-desk-electric-rgb.webp',
    urls: [
      'https://ausdecor.com.au/cdn/shop/files/HASD-ET156E-GAME-BK-AB-202512231332-00_7f45fd85-ea04-4b91-9f26-d00bb8117f23.jpg'
    ]
  },
  {
    out: 'assets/living-room/gaming-desk-pro-white.webp',
    urls: [
      'https://artiss.com.au/cdn/shop/files/HASD-ET156E-GAME-WH-AB-01_1080x.jpg?v=1766643026'
    ]
  }
];

async function downloadOne(item) {
  const dest = path.resolve(__dirname, '..', item.out);
  fs.mkdirSync(path.dirname(dest), { recursive: true });

  for (const url of item.urls) {
    try {
      console.log(`Fetching ${item.out} from ${url}...`);
      const resp = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8'
        },
        signal: AbortSignal.timeout(20000)
      });
      if (!resp.ok) {
        console.warn(`HTTP ${resp.status} for ${url}`);
        continue;
      }
      const arrayBuffer = await resp.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      if (buffer.length < 1000) {
        console.warn(`File too small (${buffer.length} bytes), skipping`);
        continue;
      }
      fs.writeFileSync(dest, buffer);
      console.log(`Saved ${item.out} (${buffer.length} bytes)`);
      return true;
    } catch (e) {
      console.warn(`Error downloading ${url}:`, e.message);
    }
  }
  return false;
}

async function main() {
  console.log(`Starting download of ${items.length} assets...`);
  let success = 0;
  for (const item of items) {
    const ok = await downloadOne(item);
    if (ok) success++;
  }
  console.log(`Finished: ${success}/${items.length} downloaded successfully.`);
}

main();
