const fs = require('fs');
const path = require('path');

const tvAssets = [
  // Samsung
  {
    out: 'assets/smart-tvs/samsung-crystal-uhd.jpg',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//s/m/smart_tv_samsung_75_ua75u8000f_crystal_uhd_4k_2_.jpg',
      'https://images.samsung.com/is/image/samsung/p6pim/levant/ua55cu7000uxtw/gallery/levant-crystal-uhd-cu7000-ua55cu7000uxtw-536493774?$650_519_PNG$'
    ]
  },
  {
    out: 'assets/smart-tvs/samsung-oled-s90d.jpg',
    urls: [
      'https://images.samsung.com/is/image/samsung/p6pim/ca/qn98qn90dafxzc/gallery/ca-qled-tv-qn98qn90dafxzc-front-black-541058969?$1164_776_PNG$',
      'https://images.samsung.com/is/image/samsung/p6pim/uk/qe55s90daexxu/gallery/uk-oled-s90d-qe55s90daexxu-540608577?$650_519_PNG$'
    ]
  },
  {
    out: 'assets/smart-tvs/samsung-qled-q80d.jpg',
    urls: [
      'https://images.samsung.com/is/image/samsung/p6pim/au/qa98q80cawxxy/gallery/au-qled-q80c-qa98q80cawxxy-539296630?$1164_776_PNG$',
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//s/m/smart_tv_samsung_vision_ai_55_qa55q7f_qled_4k_2_.jpg'
    ]
  },
  {
    out: 'assets/smart-tvs/samsung-neo-qled-qn90d.jpg',
    urls: [
      'https://images.samsung.com/is/image/samsung/p6pim/ca/qn98qn90dafxzc/gallery/ca-qled-tv-qn98qn90dafxzc-front-black-541058969?$1164_776_PNG$',
      'https://images.samsung.com/is/image/samsung/p6pim/uk/qe65qn90datxxu/gallery/uk-neo-qled-4k-qn90d-qe65qn90datxxu-540608404?$650_519_PNG$'
    ]
  },
  {
    out: 'assets/smart-tvs/samsung-98-giant.jpg',
    urls: [
      'https://images.samsung.com/is/image/samsung/p6pim/au/qa98q80cawxxy/gallery/au-qled-q80c-qa98q80cawxxy-539296630?$1164_776_PNG$'
    ]
  },

  // LG
  {
    out: 'assets/smart-tvs/lg-uhd-thinq.jpg',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//s/m/smart_tv_samsung_75_ua75u8000f_crystal_uhd_4k_2_.jpg',
      'https://media.us.lg.com/transform/ecomm-PDPGallery-1100x730/c0376b62-b1cc-48a5-b74b-ba83d699cc54/Tv_98QNED89TUA_gallery-01_3000x3000?io=transform:fill,width:1536'
    ]
  },
  {
    out: 'assets/smart-tvs/lg-oled-c4.jpg',
    urls: [
      'https://www.lg.com/content/dam/channel/wcms/1-channel/uk/ms/lgcom/2026/tv-audio-video/tv/oled-evo/g6/gp1/gallery/97-g6/new/01_450x450.jpg',
      'https://www.lg.com/content/dam/channel/wcms/in/images/tv/features/2025/g5/oled-g5-2025-02-feature-kv-m.jpg'
    ]
  },
  {
    out: 'assets/smart-tvs/lg-qned-miniled.jpg',
    urls: [
      'https://www.lg.com/content/dam/channel/wcms/be/images/televisies/98qned89t6a_aeuq_eebn_nl_c/gallery/large02.jpg?w=800',
      'https://media.us.lg.com/transform/ecomm-PDPGallery-1100x730/c0376b62-b1cc-48a5-b74b-ba83d699cc54/Tv_98QNED89TUA_gallery-01_3000x3000?io=transform:fill,width:1536'
    ]
  },
  {
    out: 'assets/smart-tvs/lg-97-oled-giant.jpg',
    urls: [
      'https://www.lg.com/content/dam/channel/wcms/1-channel/uk/ms/lgcom/2026/tv-audio-video/tv/oled-evo/g6/gp1/gallery/97-g6/new/01_450x450.jpg'
    ]
  },

  // TCL
  {
    out: 'assets/smart-tvs/tcl-google-tv.jpg',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//t/v/tv_samsung_65_pouces.jpg',
      'https://us.tcl.com/cdn/shop/files/02115QM891G-UI_Front.png?v=1764039723&width=1500'
    ]
  },
  {
    out: 'assets/smart-tvs/tcl-qled-c655.jpg',
    urls: [
      'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7//t/v/tv_samsung_65_pouces.jpg',
      'https://us.tcl.com/cdn/shop/files/02115QM891G-UI_Front.png?v=1764039723&width=1500'
    ]
  },
  {
    out: 'assets/smart-tvs/tcl-115-x955-max.jpg',
    urls: [
      'https://us.tcl.com/cdn/shop/files/02115QM891G-UI_Front.png?v=1764039723&width=1500',
      'https://aws-obg-image-lb-1.tcl.com/content/dam/brandsite/product/tv/x/115x955/reddot-update/115-reddot.png?t=1721029099117&w=800'
    ]
  },

  // Hisense
  {
    out: 'assets/smart-tvs/hisense-vidaa-4k.jpg',
    urls: [
      'https://hisense.co.za/wp-content/uploads/2024/07/100U7K-front-with-feature.jpg',
      'https://www.hisense-usa.com/_media/991681_596f79ade689413390fcc45fd3f9c817~mv2.jpg/v1/fill/w_824,h_824,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/file.jpg'
    ]
  },
  {
    out: 'assets/smart-tvs/hisense-google-tv.jpg',
    urls: [
      'https://hisense.co.za/wp-content/uploads/2024/07/100U7K-front-with-feature.jpg'
    ]
  },
  {
    out: 'assets/smart-tvs/hisense-qled-144hz.jpg',
    urls: [
      'https://image.son-video.com/images/article/hisense/HISE100E7NQPRO/100e7nq-pro-66432ec7417d96.66499330.jpg?p=600',
      'https://hisense.co.za/wp-content/uploads/2024/07/100U7K-front-with-feature.jpg'
    ]
  },
  {
    out: 'assets/smart-tvs/hisense-uled-4k.jpg',
    urls: [
      'https://hisense.co.za/wp-content/uploads/2024/07/100U7K-front-with-feature.jpg'
    ]
  },
  {
    out: 'assets/smart-tvs/hisense-mini-led.jpg',
    urls: [
      'https://www.hisense-usa.com/_media/991681_596f79ade689413390fcc45fd3f9c817~mv2.jpg/v1/fill/w_824,h_824,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/file.jpg'
    ]
  },
  {
    out: 'assets/smart-tvs/hisense-100-giant.jpg',
    urls: [
      'https://image.son-video.com/images/article/hisense/HISE100E7NQPRO/100e7nq-pro-66432ec7417d96.66499330.jpg?p=600',
      'https://hisense.co.za/wp-content/uploads/2024/07/100U7K-front-with-feature.jpg'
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
  console.log(`Starting download of ${tvAssets.length} Smart TV assets...`);
  let success = 0;
  for (const item of tvAssets) {
    const ok = await downloadOne(item);
    if (ok) success++;
  }
  console.log(`Finished: ${success}/${tvAssets.length} downloaded successfully.`);
}

main();
