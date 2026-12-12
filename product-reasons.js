(() => {
  const rules = [
    { test: /display|screen|panel|resolution|refresh rate|brightness|pixel|oled|qled/i, title: 'A screen suited to your viewing needs', body: (value, kind) => `The listed screen details are ${value}. For a TV, compare them with the room and the films, sports or games you watch; for a personal device, consider the balance of viewing area, clarity and portability.` },
    { test: /processor|chipset|cpu|gpu|graphics|platform|performance/i, title: 'Choose performance for your workload', body: (value, kind) => `This model lists ${value}. That gives you a concrete basis for checking its fit with the apps, games or everyday tasks you expect it to handle${kind === 'gaming' ? ', including the games and graphics settings you care about' : ''}.` },
    { test: /storage|memory|ram/i, title: 'Configuration options for your workload', body: value => `The listed configuration is ${value}. Choose the available option that leaves enough room for your apps, files, media and the way you expect to use the product.` },
    { test: /camera|megapixel|video call/i, title: 'Camera features to match your priorities', body: value => `The camera specification is ${value}. It helps you compare this model if photos, video calls or content capture are important in your day-to-day use.` },
    { test: /battery|charging|power|solar|watt|energy/i, title: 'Power details for daily use', body: (value, kind) => `The product lists ${value}. Check this against how long you need to run it and how you plan to recharge it${kind === 'accessories' || kind === 'networking' ? ', especially when using it away from a fixed power source' : ''}.` },
    { test: /wi-?fi|wireless|ethernet|lan|wan|port|poe|bluetooth|connectivity|network|coverage|band/i, title: 'Connectivity that fits your setup', body: (value, kind) => kind === 'networking' ? `Its listed network features include ${value}. Check whether this device's role and ports match the way you need to start, distribute or extend connectivity in your home or workplace.` : `Its listed connectivity includes ${value}. These details help confirm that it can work with your existing devices, cabling and setup.` },
    { test: /size|dimension|weight|build|form factor|screen size/i, title: 'Practical fit for your space', body: (value, kind) => `The product is specified as ${value}. Use that information to check the fit${kind === 'living' || kind === 'appliance' || kind === 'tv' ? ' in the room where it will be used' : ' for your desk, mounting space or portability needs'}.` },
    { test: /audio|speaker|sound/i, title: 'Sound features for your room', body: value => `The audio specification is ${value}. Consider how that matches your room and whether you plan to use built-in sound or connect separate speakers or a headset.` },
    { test: /material|finish|color|colour|design|keyboard|accessory|compatib/i, title: 'Details that affect everyday use', body: value => `The listing notes ${value}. These details help you decide whether the design and compatibility match your existing setup and preferences.` }
  ];

  function toFeatures(specs) {
    return (specs || []).map(item => {
      if (Array.isArray(item)) return { label: String(item[0] || '').trim(), value: String(item[1] || '').trim() };
      const text = String(item || '').trim();
      const split = text.indexOf(':');
      return split > 0 ? { label: text.slice(0, split).trim(), value: text.slice(split + 1).trim() } : { label: '', value: text };
    }).filter(item => item.value && !/^(brand|category|family|model note)$/i.test(item.label));
  }

  function render(anchor, { kind, title, summary, specs }) {
    if (!anchor) return;
    const features = toFeatures(specs);
    const used = new Set();
    const reasons = [];
    for (const rule of rules) {
      const feature = features.find(item => !used.has(item) && rule.test.test(`${item.label} ${item.value}`));
      if (!feature) continue;
      used.add(feature);
      reasons.push({ title: rule.title, body: rule.body(feature.value, kind) });
      if (reasons.length >= 5) break;
    }
    if (reasons.length < 3 && summary) {
      const role = {
        phone: 'calls, apps and photos on the go', tablet: 'reading, study, streaming and mobile work', tv: 'a main screen for shared viewing',
        networking: 'the way you need to start, distribute or extend a network', accessories: 'the devices or setup you want to connect, power or complement',
        appliance: 'the household task and space you need it to serve', living: 'the room layout and everyday comfort you want',
        macbook: 'the work or creative tasks you plan to do', gaming: 'the games and demanding tasks you plan to run', surface: 'portable work, study or creative tasks'
      }[kind] || 'the tasks you plan to do';
      reasons.push({ title: 'A clear fit for the way you plan to use it', body: `${summary} Consider it when that product role matches your plans for ${role}.` });
    }
    for (const feature of features) {
      if (reasons.length >= 5) break;
      if (used.has(feature)) continue;
      used.add(feature);
      reasons.push({ title: feature.label ? `Consider its ${feature.label.toLowerCase()}` : 'A useful product detail', body: `The listed detail is ${feature.value}. Check that it matches the requirements you have for ${title} and how you plan to use it.` });
    }
    if (kind === 'networking' && /^MikroTik\b/i.test(title)) {
      reasons.unshift({
        title: 'Voucher access and paid Wi-Fi options',
        body: 'RouterOS HotSpot supports voucher logins using local accounts or RADIUS. For paid access, connect a compatible external billing or payment portal; payment processing is handled by that service, not the router.'
      });
      reasons.splice(5);
    }

    const section = document.createElement('section');
    section.className = 'product-reasons';
    section.setAttribute('aria-labelledby', 'product-reasons-title');
    const heading = document.createElement('h2');
    heading.id = 'product-reasons-title';
    heading.textContent = `Why choose ${title}?`;
    const intro = document.createElement('p');
    intro.className = 'product-reasons-intro';
    intro.textContent = 'Here are the product qualities to weigh against your needs.';
    const list = document.createElement('div');
    list.className = 'product-reasons-list';
    reasons.forEach(reason => {
      const item = document.createElement('article');
      item.className = 'product-reason';
      const subheading = document.createElement('h3');
      subheading.textContent = reason.title;
      const paragraph = document.createElement('p');
      paragraph.textContent = reason.body;
      item.append(subheading, paragraph);
      list.append(item);
    });
    section.append(heading, intro, list);
    anchor.replaceWith(section);
    return section;
  }

  window.renderProductReasons = render;
})();
