const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.join(__dirname,'..');
const context={window:{},document:{getElementById:()=>null,querySelectorAll:()=>[]},URLSearchParams,console};vm.createContext(context);vm.runInContext(fs.readFileSync(path.join(root,'computers-catalog.js'),'utf8'),context);
const products=context.window.macbookProducts;
assert(Array.isArray(products)&&products.length>0,'MacBook catalog data must be available');
assert.strictEqual(new Set(products.map(p=>p.model)).size,products.length,'MacBook model names must be unique');
for(const product of products){assert(product.photo,`Missing photo path for ${product.model}`);assert(fs.existsSync(path.join(root,product.photo)),`Missing MacBook photo: ${product.photo}`);assert(Array.isArray(product.specs)&&product.specs.length>0,`Missing specifications for ${product.model}`)}
for(const expected of ['MacBook Neo','MacBook Air','MacBook Pro'])assert(products.some(p=>p.line===expected),`Missing ${expected} models`);
const html=fs.readFileSync(path.join(root,'computers.html'),'utf8');
const detailHtml=fs.readFileSync(path.join(root,'macbook-specifications.html'),'utf8');
const detailJs=fs.readFileSync(path.join(root,'macbook-specifications.js'),'utf8');
const orderUrl=context.window.buildMacbookOrderUrl(products[0]);
assert(html.includes('computers-catalog.js'),'Computers page must load catalog data');
assert(html.includes('computer-grid'),'Computers page must contain MacBook catalog mount');
assert(detailHtml.includes('computers-catalog.js')&&detailHtml.includes('macbook-specifications.js'),'MacBook details page must load catalog and detail scripts');
assert(detailJs.includes('buildMacbookOrderUrl'),'MacBook details must link to the order form');
assert(orderUrl.startsWith('order.html?kind=macbook&'),'MacBook order action must open the MacBook order flow');
console.log(`PASS: ${products.length} MacBook models have unique names, local photos, specifications, and working order/detail wiring.`);
