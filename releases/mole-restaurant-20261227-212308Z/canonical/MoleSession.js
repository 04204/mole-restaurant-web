// One protected item is the atomic session/revision/economy boundary in each environment.
const { DataApi } = require('@unity-services/cloud-save-1.4');
const PROJECT = 'b05b695d-9793-47a6-9cbc-e8714e63db7e';
const KEY = 'mole_first_release_qa_v1';
const ENVIRONMENTS = {
  'cab92d79-301e-498b-94b7-4fbf82889e63': { name: 'development', grants: {
    development_test_001: [{ kind: 'coins', amount: 100 }],
    development_item_test_001: [{ kind: 'item', itemId: 'potato', amount: 2 }]
  } },

};
// Owner-approved private QA interior catalog, 2026-10-28. No recipe/payment balance changes.
const ORIGINAL_INTERIORS=Object.freeze({
  "1330004": {
    "level": 1,
    "price": 500,
    "seatCapacity": 3,
    "plateCount": 2,
    "stoveIds": [
      "1330004:stove:1",
      "1330004:stove:2",
      "1330004:stove:3"
    ]
  },
  "1330006": {
    "level": 5,
    "price": 700,
    "seatCapacity": 4,
    "plateCount": 2,
    "stoveIds": [
      "1330006:stove:1",
      "1330006:stove:2",
      "1330006:stove:3"
    ]
  },
  "1330010": {
    "level": 8,
    "price": 1200,
    "seatCapacity": 4,
    "plateCount": 3,
    "stoveIds": [
      "1330010:stove:1",
      "1330010:stove:2",
      "1330010:stove:3"
    ]
  },
  "1330012": {
    "level": 16,
    "price": 2400,
    "seatCapacity": 5,
    "plateCount": 3,
    "stoveIds": [
      "1330012:stove:1",
      "1330012:stove:2",
      "1330012:stove:3",
      "1330012:stove:4"
    ]
  },
  "1330017": {
    "level": 20,
    "price": 3000,
    "seatCapacity": 5,
    "plateCount": 4,
    "stoveIds": [
      "1330017:stove:1",
      "1330017:stove:2",
      "1330017:stove:3",
      "1330017:stove:4"
    ]
  },
  "1330009": {
    "level": 5,
    "price": 700,
    "seatCapacity": 4,
    "plateCount": 2,
    "stoveIds": [
      "1330009:stove:1",
      "1330009:stove:2",
      "1330009:stove:3"
    ]
  },
  "1330011": {
    "level": 8,
    "price": 1200,
    "seatCapacity": 4,
    "plateCount": 3,
    "stoveIds": [
      "1330011:stove:1",
      "1330011:stove:2",
      "1330011:stove:3"
    ]
  },
  "1330013": {
    "level": 16,
    "price": 2400,
    "seatCapacity": 5,
    "plateCount": 3,
    "stoveIds": [
      "1330013:stove:1",
      "1330013:stove:2",
      "1330013:stove:3",
      "1330013:stove:4"
    ]
  },
  "1330018": {
    "level": 20,
    "price": 3000,
    "seatCapacity": 5,
    "plateCount": 4,
    "stoveIds": [
      "1330018:stove:1",
      "1330018:stove:2",
      "1330018:stove:3",
      "1330018:stove:4"
    ]
  },
  "1330014": {
    "level": 1,
    "price": 1000,
    "seatCapacity": 4,
    "plateCount": 3,
    "stoveIds": [
      "1330014:stove:1",
      "1330014:stove:2",
      "1330014:stove:3",
      "1330014:stove:4"
    ]
  },
  "1330015": {
    "level": 1,
    "price": 5000,
    "seatCapacity": 6,
    "plateCount": 4,
    "stoveIds": [
      "1330015:stove:1",
      "1330015:stove:2",
      "1330015:stove:3",
      "1330015:stove:4",
      "1330015:stove:5",
      "1330015:stove:6"
    ]
  },
  "1330019": {
    "level": 1,
    "price": 1500,
    "seatCapacity": 5,
    "plateCount": 4,
    "stoveIds": [
      "1330019:stove:1",
      "1330019:stove:2",
      "1330019:stove:3",
      "1330019:stove:4"
    ]
  },
  "1330020": {
    "level": 1,
    "price": 50000,
    "seatCapacity": 7,
    "plateCount": 4,
    "stoveIds": [
      "1330020:stove:1",
      "1330020:stove:2",
      "1330020:stove:3",
      "1330020:stove:4",
      "1330020:stove:5",
      "1330020:stove:6",
      "1330020:stove:7"
    ]
  },
  "1330023": {
    "level": 1,
    "price": 100000,
    "seatCapacity": 8,
    "plateCount": 6,
    "stoveIds": [
      "1330023:stove:1",
      "1330023:stove:2",
      "1330023:stove:3",
      "1330023:stove:4",
      "1330023:stove:5",
      "1330023:stove:6",
      "1330023:stove:7"
    ]
  },
  "1330024": {
    "level": 1,
    "price": 20000,
    "seatCapacity": 6,
    "plateCount": 6,
    "stoveIds": [
      "1330024:stove:1",
      "1330024:stove:2",
      "1330024:stove:3",
      "1330024:stove:4",
      "1330024:stove:5"
    ]
  }
});
const LEGACY_INTERIORS=['starting-restaurant','classic-garden'];
const INTERIOR_LAYOUTS=Object.freeze({
 'starting-restaurant':{seatCapacity:3,plateCount:2,stoveIds:['Stove 01','Stove 02','Stove 03']},
 'classic-garden':{seatCapacity:4,plateCount:3,stoveIds:['Stove 01','Stove 02','Stove 03']},
 ...ORIGINAL_INTERIORS
});
const INTERIOR_RULES_VERSION='restaurant-interiors-v1-2026-10-28';
function interiorStateValid(s) {return Array.isArray(s.ownedInteriorIds)&&
 s.ownedInteriorIds.every(id=>!!INTERIOR_LAYOUTS[id])&&new Set(s.ownedInteriorIds).size===s.ownedInteriorIds.length&&
 s.ownedInteriorIds.includes(s.layoutId)&&
 Array.isArray(s.interiorPurchaseReceipts)&&s.interiorPurchaseReceipts.length<=128&&
 s.interiorPurchaseReceipts.every(id=>typeof id==='string'&&id.length>=16&&id.length<=80);}
const clone = value => JSON.parse(JSON.stringify(value));
const ITEM_IDS = new Set(['momo-bean','potato','cucumber','qq-sesame','flour','duck-egg','cherry-tomato','apple','strawberry','pumpkin',
  'seven-color-flower','fresh-egg','cabbage','corn','carrot','crayfish','wave-vegetable','grape','pomegranate',
  'eggplant','watermelon','peach','coconut','banana','morning-glory','pulan-flower','kalan-flower','cotton-candy','magic-candy-bean',
  'firefly-grass','chicken-feed','raw-milk',
  // What the oven's last five recipes of the book want and nothing else gives yet (Owner, 2026-12-25: gathered in the
  // original; sold with the ingredients for the time being): 野生蘑菇 190026, 糯米 190119, 紅棗 190120, 食用漿果 190023.
  'wild-mushroom','glutinous-rice','red-date','edible-berry',
  // 貴客券 (Owner F6, 2026-12-27): bought with the festivals' points, used to call a gourmet in.
  'gourmet-pass']);
// The festivals' points (Owner F6, 2026-12-27): one for each festive serving sold, in any festival, kept with the record (like the
// merchant's contracts, not in the save a game sends) and never lost. 300 buy a 貴客券; the gourmet it calls eats the dearest dish
// on the counter, 20 servings or what there is, pays three times their price, and the restaurant's good name rises by 0.5.
const GOURMET=Object.freeze({item:'gourmet-pass',price:300,servings:20,times:3,reputation:5});
// The festivals' pre-orders (Owner F6, 2026-12-27): on each day of a festival one guest orders a festive dish the restaurant can
// cook, three pots' servings, to be delivered within three days, and pays twice the dish's own price; the servings delivered
// count as festive servings sold. Kept with the record, as the merchant's contracts are.
const PREORDER=Object.freeze({pots:3,days:3,times:2,kept:30,
  customers:Object.freeze(['王阿姨','陳伯伯','林老師','小美','阿明','張奶奶','李叔叔','小芳'])});
function taiwanDay(at){return Math.floor((at+8*3600)/86400);}
function preordersOf(record){const p=record.preorders;return {orders:Array.isArray(p?.orders)?p.orders:[],issued:Array.isArray(p?.issued)?p.issued:[]};}
function refreshPreorders(record,now){
  const state=preordersOf(record),orders=state.orders.filter(o=>o.expiresAt>now),issued=[...state.issued];
  let changed=orders.length!==state.orders.length;
  // A day of a festival the game was not opened still has its order, while its three days last.
  const today=taiwanDay(now);
  for(const event of SEASONAL_EVENTS)for(let day=Math.max(taiwanDay(event.start),today-PREORDER.days+1);day<=today;day++){
    // id: the day, a whole number as the game sends an event's; issued: which festival's day had its order.
    const key=event.id+'-'+day,id=day,from=day*86400-8*3600;
    if(from>=event.end||issued.includes(key))continue;
    issued.push(key);if(issued.length>PREORDER.kept)issued.shift();changed=true;
    const level=record.snapshot.profile.restaurantLevel;
    const dishes=event.recipes.filter(r=>MASTERY_BASE_REWARDS[r]&&(RECIPE_LEVELS[r]??Infinity)<=level);
    if(dishes.length>0){
      const hash=[...key].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),0x01000193)>>>0,0x811c9dc5),recipeId=dishes[hash%dishes.length];
      orders.push({id,recipeId,servings:MASTERY_BASE_REWARDS[recipeId].servings*PREORDER.pots,
        customer:PREORDER.customers[(hash>>>8)%PREORDER.customers.length],expiresAt:(day+PREORDER.days)*86400-8*3600});
    }
  }
  if(changed)record.preorders={orders,issued};
}
let eventServingsSold=0;
// Immutable v1 cultivation rules. Accepted jobs snapshot their result and deadline.
const FARM_RULES_VERSION='farming-v1-2026-09-23';
const FARM_CROPS=Object.freeze(Object.fromEntries([
  ['seven-color-flower',1,2,10],['pumpkin',1,1,15],['cucumber',1,2,20],['carrot',1,3,25],
  ['potato',1,5,25],['apple',2,2,30],['cabbage',2,3,40],
  ['pomegranate',2,2,40],['qq-sesame',2,5,50],['cherry-tomato',4,4,60],
  ['momo-bean',4,4,80],['grape',8,3,105],['corn',8,2,115],['strawberry',8,4,140],
  // Added 2026-12-23: grown only, not sold as ingredients. Times and prices are ours; the original sold only some of these seeds.
  ['eggplant',1,2,15],['watermelon',2,2,45],['peach',2,2,40],['coconut',4,3,70],['banana',4,3,90],['morning-glory',4,2,75],['pulan-flower',4,2,75],['kalan-flower',4,2,75],['cotton-candy',4,2,80],['magic-candy-bean',8,3,120],
  ['firefly-grass',2,3,40] // the cow's feed
].map(([itemId,hours,quantity,seedlingPrice])=>['seedling-'+itemId,
  Object.freeze({itemId,seedlingItemId:'seedling-'+itemId,growthSeconds:hours*3600,quantity,seedlingPrice})])));
const FARM_UNLOCK_PRICES=Object.freeze([500,1000,2000,4000,8000,16000]);
// The ranch (2026-12-23), kept in farm.animals. The animals, what they eat and what they give are the original's
// (goods table 1270002, 1270012, 1270044); how it is played is ours, since the original kept that on its server:
// an animal is fed one of its feed and is busy for a cycle; a young one is a stage older after it (1 chick, 2 young,
// 3 grown), a grown one has its produce to be collected. Raw milk from the cow is ours too: the original's cow gave calves.
// Feed is given to one animal, or poured into the trough for every hungry animal that eats it (the original's way in).
// The pond holds the water kinds (water:true): they eat nothing in the original's table, grow by themselves over one
// cycle from the moment they are put in, and are then netted out as what they are, which takes them from the pond.
const RANCH_RULES_VERSION='ranch-v1-2026-12-23',RANCH_CAPACITY=6,RANCH_POND=4;
const RANCH_ANIMALS=Object.freeze({
  duck:Object.freeze({price:300,feed:'carrot',product:'duck-egg',quantity:2,cycleSeconds:7200}),
  hen:Object.freeze({price:500,feed:'chicken-feed',product:'fresh-egg',quantity:2,cycleSeconds:7200}),
  cow:Object.freeze({price:2000,feed:'firefly-grass',product:'raw-milk',quantity:1,cycleSeconds:14400}),
  crayfish:Object.freeze({price:150,feed:null,product:'crayfish',quantity:1,cycleSeconds:28800,water:true})});
const ranchCount=(animals,water)=>animals.filter(a=>!!RANCH_ANIMALS[a.kind]?.water===water).length;
// The feed rack (Owner, 2026-12-24: feed is put there beforehand and the animals eat by themselves when they are hungry, as
// with the original's feedMC). farm.rack holds up to RANCH_RACK of each feed and the time it was last settled. It is there
// only once something was put in; a save without it has an empty rack.
const RANCH_RACK=20,RANCH_RACK_FIELDS=Object.freeze({'carrot':'carrot','chicken-feed':'chickenFeed','firefly-grass':'fireflyGrass'});
function rackValid(rack){return rack===undefined||(!!rack&&Object.keys(rack).sort().join('|')==='at|carrot|chickenFeed|fireflyGrass'&&Number.isFinite(rack.at)&&rack.at>=0&&
  Object.values(RANCH_RACK_FIELDS).every(k=>integer(rack[k])&&rack[k]<=RANCH_RACK));}
function rackEqual(a,b){return a===undefined||b===undefined?a===b:!!a&&!!b&&['at','carrot','chickenFeed','fireflyGrass'].every(k=>a[k]===b[k]);}
// What the animals ate from the rack up to now. One that finished a cycle while feed stood there ate at that moment (not
// before the rack was last settled, which is when the feed was known to be there); one that has nothing behind it (just
// bought, just collected from, or left hungry) eats now. Each eats again as often as its cycles have run out since.
function ranchSettle(farm,now){
  const rack=farm.rack;if(!rack)return;const since=rack.at;
  for(let moved=true;moved;){moved=false;
    for(const a of farm.animals??[]){
      const rule=RANCH_ANIMALS[a.kind],field=RANCH_RACK_FIELDS[rule.feed];if(rule.water||!field||!(rack[field]>0))continue;
      const due=a.readyAt===0?now:a.readyAt<=now&&a.stage<3?Math.max(a.readyAt,since):-1;if(due<0)continue;
      rack[field]--;if(a.readyAt>0)a.stage++;a.fedAt=due;a.readyAt=due+rule.cycleSeconds;moved=true;
    }}
  rack.at=now;
}
function ranchValid(animals){return animals===undefined||(Array.isArray(animals)&&animals.length<=RANCH_CAPACITY+RANCH_POND&&animals.every(a=>
  a&&Object.keys(a).sort().join('|')==='fedAt|kind|readyAt|rulesVersion|stage'&&!!RANCH_ANIMALS[a.kind]&&integer(a.stage,1)&&a.stage<=3&&
  Number.isFinite(a.fedAt)&&a.fedAt>=0&&Number.isFinite(a.readyAt)&&(a.readyAt===0||a.readyAt>a.fedAt)&&
  typeof a.rulesVersion==='string'&&a.rulesVersion.length<=80)&&ranchCount(animals,false)<=RANCH_CAPACITY&&ranchCount(animals,true)<=RANCH_POND);}
for(const crop of Object.values(FARM_CROPS))ITEM_IDS.add(crop.seedlingItemId);
// Never grown in the original, so only sold as an ingredient (Owner, 2026-12-16). Seedlings bought before stay a known item, or their saves would be refused.
ITEM_IDS.add('seedling-wave-vegetable');
const initialFarm=()=>({unlockedPlots:4,plots:Array.from({length:10},()=>null),transactionIds:[]});
const FARM_RECEIPT_LIMIT=128;
function farmReceipt(farm,id){farm.transactionIds.push(id);if(farm.transactionIds.length>FARM_RECEIPT_LIMIT)farm.transactionIds.shift();}
function sameKeys(a,b){return !!a&&!!b&&Object.keys(a).sort().join('|')===Object.keys(b).sort().join('|');}
// A save from before the ranch has no animals, which is the same as none.
const farmKeys=f=>Object.keys(f).filter(k=>k!=='animals'&&k!=='rack').sort().join('|');
// Field by field: a client writes an animal's fields in its own order, so the two texts differ while the animals are the same.
function ranchEqual(a,b){a=a??[];b=b??[];return Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((x,i)=>{const y=b[i];
  return !!x&&!!y&&sameKeys(x,y)&&['kind','stage','fedAt','readyAt','rulesVersion'].every(key=>x[key]===y[key]);});}
function farmEqual(a,b){return !!a&&!!b&&farmKeys(a)===farmKeys(b)&&ranchEqual(a.animals,b.animals)&&rackEqual(a.rack,b.rack)&&Array.isArray(a.transactionIds)&&Array.isArray(b.transactionIds)&&
  Array.isArray(a.plots)&&Array.isArray(b.plots)&&a.unlockedPlots===b.unlockedPlots&&a.transactionIds.length===b.transactionIds.length&&
  a.transactionIds.every((id,i)=>id===b.transactionIds[i])&&a.plots.length===b.plots.length&&a.plots.every((job,i)=>{
    const prior=b.plots[i];return job===null?prior===null:prior!==null&&sameKeys(job,prior)&&
      ['seedlingItemId','itemId','quantity','plantedAt','readyAt','rulesVersion'].every(key=>job[key]===prior[key]);
  });}
function farmValid(farm){
  return farm&&ranchValid(farm.animals)&&rackValid(farm.rack)&&integer(farm.unlockedPlots,4)&&farm.unlockedPlots<=10&&Array.isArray(farm.plots)&&farm.plots.length===10&&
    Array.isArray(farm.transactionIds)&&farm.transactionIds.length<=FARM_RECEIPT_LIMIT&&
    farm.transactionIds.every(id=>typeof id==='string'&&id.length>=16&&id.length<=80)&&
    new Set(farm.transactionIds).size===farm.transactionIds.length&&
    farm.plots.every((job,index)=>index>=farm.unlockedPlots?job===null:job===null||
      (job&&typeof job.seedlingItemId==='string'&&ITEM_IDS.has(job.seedlingItemId)&&
      ITEM_IDS.has(job.itemId)&&integer(job.quantity,1)&&job.quantity<=1000&&
      typeof job.rulesVersion==='string'&&job.rulesVersion.length<=80&&
      Number.isFinite(job.plantedAt)&&job.plantedAt>0&&Number.isFinite(job.readyAt)&&job.readyAt>job.plantedAt));
}
// Cloud Code, not the player snapshot, resolves every purchasable item, quantity and price.
const SHOP_OFFERS = Object.fromEntries([
  ['momo-bean',40],['potato',10],['cucumber',20],['qq-sesame',20],['flour',10],['duck-egg',15],
  ['cherry-tomato',30],['apple',30],['strawberry',70],['pumpkin',30],['seven-color-flower',10],
  ['fresh-egg',10],['cabbage',25],['corn',115],['carrot',15],['crayfish',400],
  ['wave-vegetable',50],['grape',70],['pomegranate',40],['wild-mushroom',30],['glutinous-rice',20],['red-date',30]
].map(([itemId,coinPrice])=>['shop-'+itemId+'-1',{itemId,quantity:1,coinPrice,available:true}]));
for(const crop of Object.values(FARM_CROPS))SHOP_OFFERS['shop-'+crop.seedlingItemId+'-1']={
  itemId:crop.seedlingItemId,quantity:1,coinPrice:crop.seedlingPrice,available:true,requiresFarm:true};
// Sold with the seedlings at the home; the original's price was zero, a thing given out.
SHOP_OFFERS['shop-chicken-feed-1']={itemId:'chicken-feed',quantity:1,coinPrice:10,available:true,requiresFarm:true};
const INVENTORY_RECEIPT_LIMIT = 128;
const RECONCILIATION_RECEIPT_LIMIT = 16;
const MASTERY_ALLOCATION_RECEIPT_LIMIT = 128;
const MASTERY_RULES_VERSION = 'mastery-v1-2026-09-25';
const MASTERY_LEGACY_ORDER_VERSION = 'mastery-legacy-order-v1';
// BEGIN GENERATED MASTERY THRESHOLDS
const MASTERY_THRESHOLDS = Object.freeze({
  "placeholder-01": Object.freeze([6,14,30,51,82,121,171,232,307,400]),
  "placeholder-02": Object.freeze([6,14,30,51,82,121,171,232,307,400]),
  "placeholder-03": Object.freeze([3,8,17,30,47,70,99,133,177,230]),
  "placeholder-04": Object.freeze([1,2,3,4,5,7,10,14,18,24]),
  "placeholder-05": Object.freeze([1,2,3,4,7,10,15,20,26,34]),
  "placeholder-06": Object.freeze([4,10,20,34,55,81,115,156,206,268]),
  "placeholder-07": Object.freeze([2,6,13,22,35,51,72,98,130,169]),
  "placeholder-08": Object.freeze([1,3,7,11,18,27,38,52,68,89]),
  "placeholder-09": Object.freeze([3,8,17,30,47,70,99,133,177,230]),
  "placeholder-10": Object.freeze([5,12,25,43,68,101,142,193,255,332]),
  "placeholder-11": Object.freeze([3,8,17,30,47,70,99,133,177,230]),
  "placeholder-12": Object.freeze([1,2,3,4,5,6,7,10,13,17]),
  "cadence-bridge-a": Object.freeze([2,6,12,20,33,48,68,92,122,159]),
  "cadence-bridge-b": Object.freeze([1,2,3,4,5,7,10,14,18,24]),
  "classic-l06-lemon-cake": Object.freeze([2,5,10,17,26,39,55,75,99,129]),
  "classic-l13-four-seasons-flower-soup": Object.freeze([4,10,20,34,55,81,115,156,206,268]),
  "classic-l15-rainbow-berry-fish": Object.freeze([4,10,20,34,55,81,115,156,206,268]),
  "classic-l17-mystic-lake-crab-puff": Object.freeze([1,2,3,4,5,6,7,9,12,15]),
  "classic-l18-tuna-mushroom-pizza": Object.freeze([1,2,3,4,5,7,10,14,18,24]),
  "classic-l21-rose-steamed-tart": Object.freeze([4,10,20,34,55,81,115,156,206,268]),
  "classic-l22-snow-dingding": Object.freeze([1,2,3,4,7,10,15,20,26,34]),
  "classic-l23-lotus-drink": Object.freeze([5,12,25,43,68,101,142,193,255,332]),
  "classic-l25-grape-slush": Object.freeze([5,12,25,43,68,101,142,193,255,332]),
  "classic-l27-zodiac-cookies": Object.freeze([3,8,17,30,47,70,99,133,177,230]),
  "classic-l28-sweet-sour-ice": Object.freeze([5,12,25,43,68,101,142,193,255,332]),
  "classic-l29-cloud-sponge-cake": Object.freeze([1,2,3,4,5,6,9,12,16,21]),
  "classic-l32-honey-fruit-drink": Object.freeze([3,7,15,26,42,62,88,119,157,205]),
  "classic-l36-rainbow-salad": Object.freeze([3,7,14,24,38,56,80,108,143,186]),
  "classic-l38-black-pepper-sirloin": Object.freeze([1,2,3,4,5,6,7,10,13,17]),
  "classic-l42-seven-treasure-rice": Object.freeze([1,2,3,4,5,7,10,14,18,24]),
  "classic-l46-little-devil-pizza": Object.freeze([1,2,3,4,5,7,10,14,18,24]),
  "classic-l47-orange-pudding-drink": Object.freeze([2,5,10,17,26,39,55,75,99,129]),
  "classic-l50-ram-cookie": Object.freeze([3,8,17,30,47,70,99,133,177,230]),
  "classic-l52-musical-chocolate": Object.freeze([3,8,17,30,47,70,99,133,177,230]),
  "classic-l56-double-chocolate-cake": Object.freeze([1,2,3,4,5,6,8,11,15,19]),
  "classic-l58-moon-boat-yogurt-ice": Object.freeze([4,10,20,34,55,81,115,156,206,268]),
  "classic-l06-happy-vegetable-cake": Object.freeze([4,10,20,34,55,81,115,156,206,268]),
  "classic-l09-black-sesame-porridge": Object.freeze([1,4,8,13,21,32,45,60,80,104]),
  "classic-l16-ram-buns": Object.freeze([5,12,25,43,68,101,142,193,255,332]),
  "classic-l20-mason-fruit-soup": Object.freeze([3,7,14,24,38,56,80,108,143,186]),
  "classic-l21-strawberry-crushed-ice": Object.freeze([2,5,10,17,26,39,55,75,99,129]),
  "classic-l24-pumpkin-bean-rice": Object.freeze([1,2,3,4,5,7,10,14,18,24]),
  "classic-l26-seven-color-strawberry-ice": Object.freeze([3,7,14,24,38,56,80,108,143,186]),
  "classic-l30-heart-egg-burger": Object.freeze([1,2,3,4,5,6,7,10,13,17]),
  "classic-l33-rainbow-cooler": Object.freeze([2,5,10,17,26,39,55,75,99,129]),
  "classic-l34-carrot-rice": Object.freeze([1,2,3,4,5,7,10,14,18,24]),
  "classic-l40-spicy-crayfish": Object.freeze([2,5,10,17,26,39,55,75,99,129]),
  "classic-l43-mashed-potatoes": Object.freeze([1,2,3,6,9,13,18,25,33,43]),
  "classic-l44-ram-duck-egg-noodles": Object.freeze([3,7,14,24,38,56,80,108,143,186]),
  "classic-l48-caramel-ram-pudding": Object.freeze([1,2,4,6,10,15,21,29,38,50]),
  "classic-l54-vegetable-egg-roll": Object.freeze([1,2,3,4,5,6,7,10,13,17]),
  "classic-l60-grape-pomegranate-pie": Object.freeze([3,7,14,24,38,56,80,108,143,186]),
  "classic-l01-summer-cold-noodles": Object.freeze([5,12,25,43,68,101,142,193,255,332]),
  "classic-l01-fruit-ice-zongzi": Object.freeze([5,12,25,43,68,101,142,193,255,332]),
  "classic-l01-fruit-rice-balls": Object.freeze([5,12,25,43,68,101,142,193,255,332]),
  "classic-l01-colorful-tata-crisp": Object.freeze([3,8,17,30,47,70,99,133,177,230]),
  "classic-l01-mooncake": Object.freeze([3,8,17,30,47,70,99,133,177,230]),
  "classic-l01-colorful-zongzi": Object.freeze([3,7,14,24,38,56,80,108,143,186]),
  "classic-l01-pumpkin-bowl": Object.freeze([2,5,10,17,26,39,55,75,99,129]),
  "classic-l07-jack-pumpkin-crisp": Object.freeze([1,2,3,4,5,6,7,10,13,17]),
  "classic-l10-omelette-rice": Object.freeze([1,2,3,4,7,10,15,20,26,34]),
  "classic-l19-hawaii-ice-drink": Object.freeze([4,10,20,34,55,81,115,156,206,268]),
  "classic-l22-fruit-harvest-cake": Object.freeze([1,2,3,4,7,10,15,20,26,34]),
  "classic-l25-water-egg-burger": Object.freeze([3,7,14,24,38,56,80,108,143,186]),
  "classic-l28-secret-pancake": Object.freeze([1,4,8,13,21,32,45,60,80,104]),
  "classic-l31-pumpkin-pudding": Object.freeze([2,5,10,17,26,39,55,75,99,129]),
  "classic-l35-grilled-lahm-mushroom": Object.freeze([3,7,14,24,38,56,80,108,143,186]),
  "classic-l37-five-color-salad": Object.freeze([1,3,7,11,18,27,38,52,68,89]),
  "classic-l04-candied-fruit": Object.freeze([3,7,14,24,38,56,80,108,143,186]),
  "classic-l40-potato-chips": Object.freeze([3,8,17,30,47,70,99,133,177,230]),
  "classic-l45-sakura-ice-cake": Object.freeze([2,5,10,17,26,39,55,75,99,129]),
  "classic-l55-berry-mochi": Object.freeze([1,3,5,9,15,22,31,42,55,72]),
  "classic-l57-shrimp-platter": Object.freeze([2,5,10,17,26,39,55,75,99,129]),
});
const MASTERY_BASE_REWARDS = Object.freeze({
  "placeholder-01": Object.freeze({servings:15,experience:5,coinCost:0}),
  "placeholder-02": Object.freeze({servings:10,experience:2,coinCost:20}),
  "placeholder-03": Object.freeze({servings:35,experience:10,coinCost:100}),
  "placeholder-04": Object.freeze({servings:680,experience:90,coinCost:1200}),
  "placeholder-05": Object.freeze({servings:1000,experience:10,coinCost:1400}),
  "placeholder-06": Object.freeze({servings:80,experience:3,coinCost:140}),
  "placeholder-07": Object.freeze({servings:300,experience:5,coinCost:260}),
  "placeholder-08": Object.freeze({servings:1400,experience:50,coinCost:1800}),
  "placeholder-09": Object.freeze({servings:300,experience:5,coinCost:230}),
  "placeholder-10": Object.freeze({servings:150,experience:3,coinCost:260}),
  "placeholder-11": Object.freeze({servings:90,experience:8,coinCost:150}),
  "placeholder-12": Object.freeze({servings:700,experience:40,coinCost:1400}),
  "cadence-bridge-a": Object.freeze({servings:160,experience:15,coinCost:1400}),
  "cadence-bridge-b": Object.freeze({servings:1000,experience:180,coinCost:0}),
  "classic-l06-lemon-cake": Object.freeze({servings:300,experience:20,coinCost:300}),
  "classic-l13-four-seasons-flower-soup": Object.freeze({servings:320,experience:5,coinCost:260}),
  "classic-l15-rainbow-berry-fish": Object.freeze({servings:300,experience:5,coinCost:500}),
  "classic-l17-mystic-lake-crab-puff": Object.freeze({servings:1000,experience:100,coinCost:3400}),
  "classic-l18-tuna-mushroom-pizza": Object.freeze({servings:720,experience:50,coinCost:2800}),
  "classic-l21-rose-steamed-tart": Object.freeze({servings:30,experience:15,coinCost:140}),
  "classic-l22-snow-dingding": Object.freeze({servings:600,experience:60,coinCost:3000}),
  "classic-l23-lotus-drink": Object.freeze({servings:10,experience:6,coinCost:100}),
  "classic-l25-grape-slush": Object.freeze({servings:20,experience:6,coinCost:100}),
  "classic-l27-zodiac-cookies": Object.freeze({servings:120,experience:15,coinCost:600}),
  "classic-l28-sweet-sour-ice": Object.freeze({servings:200,experience:7,coinCost:400}),
  "classic-l29-cloud-sponge-cake": Object.freeze({servings:1000,experience:200,coinCost:4000}),
  "classic-l32-honey-fruit-drink": Object.freeze({servings:45,experience:30,coinCost:500}),
  "classic-l36-rainbow-salad": Object.freeze({servings:500,experience:20,coinCost:1200}),
  "classic-l38-black-pepper-sirloin": Object.freeze({servings:800,experience:350,coinCost:4200}),
  "classic-l42-seven-treasure-rice": Object.freeze({servings:400,experience:200,coinCost:3500}),
  "classic-l46-little-devil-pizza": Object.freeze({servings:600,experience:300,coinCost:4000}),
  "classic-l47-orange-pudding-drink": Object.freeze({servings:300,experience:60,coinCost:3000}),
  "classic-l50-ram-cookie": Object.freeze({servings:100,experience:15,coinCost:1000}),
  "classic-l52-musical-chocolate": Object.freeze({servings:100,experience:12,coinCost:1000}),
  "classic-l56-double-chocolate-cake": Object.freeze({servings:600,experience:500,coinCost:5500}),
  "classic-l58-moon-boat-yogurt-ice": Object.freeze({servings:100,experience:20,coinCost:1000}),
  "classic-l06-happy-vegetable-cake": Object.freeze({servings:90,experience:35,coinCost:0}),
  "classic-l09-black-sesame-porridge": Object.freeze({servings:100,experience:75,coinCost:0}),
  "classic-l16-ram-buns": Object.freeze({servings:40,experience:10,coinCost:0}),
  "classic-l20-mason-fruit-soup": Object.freeze({servings:900,experience:30,coinCost:0}),
  "classic-l21-strawberry-crushed-ice": Object.freeze({servings:300,experience:90,coinCost:0}),
  "classic-l24-pumpkin-bean-rice": Object.freeze({servings:700,experience:150,coinCost:0}),
  "classic-l26-seven-color-strawberry-ice": Object.freeze({servings:30,experience:90,coinCost:0}),
  "classic-l30-heart-egg-burger": Object.freeze({servings:1200,experience:340,coinCost:0}),
  "classic-l33-rainbow-cooler": Object.freeze({servings:300,experience:110,coinCost:0}),
  "classic-l34-carrot-rice": Object.freeze({servings:500,experience:180,coinCost:0}),
  "classic-l40-spicy-crayfish": Object.freeze({servings:500,experience:150,coinCost:0}),
  "classic-l43-mashed-potatoes": Object.freeze({servings:1200,experience:300,coinCost:0}),
  "classic-l44-ram-duck-egg-noodles": Object.freeze({servings:100,experience:20,coinCost:0}),
  "classic-l48-caramel-ram-pudding": Object.freeze({servings:500,experience:500,coinCost:0}),
  "classic-l54-vegetable-egg-roll": Object.freeze({servings:1000,experience:700,coinCost:0}),
  "classic-l60-grape-pomegranate-pie": Object.freeze({servings:60,experience:20,coinCost:0}),
  "classic-l01-summer-cold-noodles": Object.freeze({servings:20,experience:5,coinCost:0}),
  "classic-l01-fruit-ice-zongzi": Object.freeze({servings:30,experience:5,coinCost:0}),
  "classic-l01-fruit-rice-balls": Object.freeze({servings:40,experience:5,coinCost:100}),
  "classic-l01-colorful-tata-crisp": Object.freeze({servings:25,experience:10,coinCost:200}),
  "classic-l01-mooncake": Object.freeze({servings:30,experience:8,coinCost:200}),
  "classic-l01-colorful-zongzi": Object.freeze({servings:30,experience:10,coinCost:300}),
  "classic-l01-pumpkin-bowl": Object.freeze({servings:300,experience:15,coinCost:500}),
  "classic-l07-jack-pumpkin-crisp": Object.freeze({servings:1440,experience:240,coinCost:0}),
  "classic-l10-omelette-rice": Object.freeze({servings:350,experience:90,coinCost:1500}),
  "classic-l19-hawaii-ice-drink": Object.freeze({servings:500,experience:10,coinCost:500}),
  "classic-l22-fruit-harvest-cake": Object.freeze({servings:300,experience:80,coinCost:3000}),
  "classic-l25-water-egg-burger": Object.freeze({servings:30,experience:40,coinCost:0}),
  "classic-l28-secret-pancake": Object.freeze({servings:100,experience:110,coinCost:0}),
  "classic-l31-pumpkin-pudding": Object.freeze({servings:200,experience:110,coinCost:0}),
  "classic-l35-grilled-lahm-mushroom": Object.freeze({servings:20,experience:60,coinCost:0}),
  "classic-l37-five-color-salad": Object.freeze({servings:300,experience:60,coinCost:1200}),
  "classic-l04-candied-fruit": Object.freeze({servings:50,experience:20,coinCost:100}),
  "classic-l40-potato-chips": Object.freeze({servings:60,experience:60,coinCost:0}),
  "classic-l45-sakura-ice-cake": Object.freeze({servings:150,experience:40,coinCost:1000}),
  "classic-l55-berry-mochi": Object.freeze({servings:500,experience:250,coinCost:0}),
  "classic-l57-shrimp-platter": Object.freeze({servings:300,experience:120,coinCost:0}),
});
// Each pot of a dish at 5 stars and more gives this much more (Owner F6; the original's ExtraExp and ExtraCount).
const MASTERY_FIVE_STAR = Object.freeze({
  "placeholder-01": Object.freeze({"exp":1}),
  "placeholder-02": Object.freeze({"exp":1}),
  "placeholder-03": Object.freeze({"exp":5}),
  "placeholder-04": Object.freeze({"exp":90}),
  "placeholder-05": Object.freeze({"exp":30}),
  "placeholder-06": Object.freeze({"servings":20}),
  "placeholder-07": Object.freeze({"servings":700}),
  "placeholder-08": Object.freeze({"exp":30}),
  "placeholder-09": Object.freeze({"exp":3}),
  "placeholder-10": Object.freeze({"servings":38}),
  "placeholder-11": Object.freeze({"exp":4}),
  "placeholder-12": Object.freeze({"exp":40}),
  "cadence-bridge-a": Object.freeze({"servings":373}),
  "cadence-bridge-b": Object.freeze({"exp":180}),
  "classic-l06-lemon-cake": Object.freeze({"exp":12}),
  "classic-l13-four-seasons-flower-soup": Object.freeze({"servings":80}),
  "classic-l15-rainbow-berry-fish": Object.freeze({"servings":75}),
  "classic-l17-mystic-lake-crab-puff": Object.freeze({"exp":400}),
  "classic-l18-tuna-mushroom-pizza": Object.freeze({"exp":50}),
  "classic-l21-rose-steamed-tart": Object.freeze({"servings":8}),
  "classic-l22-snow-dingding": Object.freeze({"exp":180}),
  "classic-l23-lotus-drink": Object.freeze({"servings":3}),
  "classic-l25-grape-slush": Object.freeze({"servings":5}),
  "classic-l27-zodiac-cookies": Object.freeze({"servings":45}),
  "classic-l28-sweet-sour-ice": Object.freeze({"servings":50}),
  "classic-l29-cloud-sponge-cake": Object.freeze({"exp":200}),
  "classic-l32-honey-fruit-drink": Object.freeze({"servings":105}),
  "classic-l36-rainbow-salad": Object.freeze({"servings":1167}),
  "classic-l38-black-pepper-sirloin": Object.freeze({"exp":350}),
  "classic-l42-seven-treasure-rice": Object.freeze({"servings":850}),
  "classic-l46-little-devil-pizza": Object.freeze({"exp":300}),
  "classic-l47-orange-pudding-drink": Object.freeze({"exp":36}),
  "classic-l50-ram-cookie": Object.freeze({"exp":8}),
  "classic-l52-musical-chocolate": Object.freeze({"exp":6}),
  "classic-l56-double-chocolate-cake": Object.freeze({"exp":500}),
  "classic-l58-moon-boat-yogurt-ice": Object.freeze({"exp":15}),
  "classic-l06-happy-vegetable-cake": Object.freeze({"servings":23}),
  "classic-l09-black-sesame-porridge": Object.freeze({"exp":45}),
  "classic-l16-ram-buns": Object.freeze({"servings":10}),
  "classic-l20-mason-fruit-soup": Object.freeze({"servings":2100}),
  "classic-l21-strawberry-crushed-ice": Object.freeze({"exp":54}),
  "classic-l24-pumpkin-bean-rice": Object.freeze({"exp":150}),
  "classic-l26-seven-color-strawberry-ice": Object.freeze({"servings":70}),
  "classic-l30-heart-egg-burger": Object.freeze({"exp":340}),
  "classic-l33-rainbow-cooler": Object.freeze({"exp":66}),
  "classic-l34-carrot-rice": Object.freeze({"servings":2500}),
  "classic-l40-spicy-crayfish": Object.freeze({"exp":90}),
  "classic-l43-mashed-potatoes": Object.freeze({"exp":900}),
  "classic-l44-ram-duck-egg-noodles": Object.freeze({"servings":233}),
  "classic-l48-caramel-ram-pudding": Object.freeze({"exp":850}),
  "classic-l54-vegetable-egg-roll": Object.freeze({"exp":700}),
  "classic-l60-grape-pomegranate-pie": Object.freeze({"servings":15}),
  "classic-l01-summer-cold-noodles": Object.freeze({"servings":5}),
  "classic-l01-fruit-ice-zongzi": Object.freeze({"servings":8}),
  "classic-l01-fruit-rice-balls": Object.freeze({"servings":10}),
  "classic-l01-colorful-tata-crisp": Object.freeze({"exp":5}),
  "classic-l01-mooncake": Object.freeze({"exp":4}),
  "classic-l01-colorful-zongzi": Object.freeze({"servings":70}),
  "classic-l01-pumpkin-bowl": Object.freeze({"exp":9}),
  "classic-l07-jack-pumpkin-crisp": Object.freeze({"exp":240}),
  "classic-l10-omelette-rice": Object.freeze({"exp":270}),
  "classic-l19-hawaii-ice-drink": Object.freeze({"servings":125}),
  "classic-l22-fruit-harvest-cake": Object.freeze({"exp":240}),
  "classic-l25-water-egg-burger": Object.freeze({"servings":70}),
  "classic-l28-secret-pancake": Object.freeze({"exp":66}),
  "classic-l31-pumpkin-pudding": Object.freeze({"servings":200}),
  "classic-l35-grilled-lahm-mushroom": Object.freeze({"servings":80}),
  "classic-l37-five-color-salad": Object.freeze({"exp":36}),
  "classic-l04-candied-fruit": Object.freeze({"servings":117}),
  "classic-l40-potato-chips": Object.freeze({"exp":30}),
  "classic-l45-sakura-ice-cake": Object.freeze({"exp":24}),
  "classic-l55-berry-mochi": Object.freeze({"exp":425}),
  "classic-l57-shrimp-platter": Object.freeze({"exp":72}),
});
// The restaurant level each dish opens at; a festival's pre-order asks only for one the restaurant can cook (Owner F6).
const RECIPE_LEVELS = Object.freeze({
  "placeholder-01": 1,
  "placeholder-02": 1,
  "placeholder-03": 1,
  "placeholder-04": 1,
  "placeholder-05": 2,
  "placeholder-06": 3,
  "placeholder-07": 4,
  "placeholder-08": 5,
  "placeholder-09": 8,
  "placeholder-10": 10,
  "placeholder-11": 11,
  "placeholder-12": 12,
  "cadence-bridge-a": 10,
  "cadence-bridge-b": 14,
  "classic-l06-lemon-cake": 6,
  "classic-l13-four-seasons-flower-soup": 13,
  "classic-l15-rainbow-berry-fish": 15,
  "classic-l17-mystic-lake-crab-puff": 17,
  "classic-l18-tuna-mushroom-pizza": 18,
  "classic-l21-rose-steamed-tart": 21,
  "classic-l22-snow-dingding": 22,
  "classic-l23-lotus-drink": 23,
  "classic-l25-grape-slush": 25,
  "classic-l27-zodiac-cookies": 27,
  "classic-l28-sweet-sour-ice": 28,
  "classic-l29-cloud-sponge-cake": 29,
  "classic-l32-honey-fruit-drink": 32,
  "classic-l36-rainbow-salad": 36,
  "classic-l38-black-pepper-sirloin": 38,
  "classic-l42-seven-treasure-rice": 42,
  "classic-l46-little-devil-pizza": 46,
  "classic-l47-orange-pudding-drink": 47,
  "classic-l50-ram-cookie": 50,
  "classic-l52-musical-chocolate": 52,
  "classic-l56-double-chocolate-cake": 56,
  "classic-l58-moon-boat-yogurt-ice": 58,
  "classic-l06-happy-vegetable-cake": 6,
  "classic-l09-black-sesame-porridge": 9,
  "classic-l16-ram-buns": 16,
  "classic-l20-mason-fruit-soup": 20,
  "classic-l21-strawberry-crushed-ice": 21,
  "classic-l24-pumpkin-bean-rice": 24,
  "classic-l26-seven-color-strawberry-ice": 26,
  "classic-l30-heart-egg-burger": 30,
  "classic-l33-rainbow-cooler": 33,
  "classic-l34-carrot-rice": 34,
  "classic-l40-spicy-crayfish": 40,
  "classic-l43-mashed-potatoes": 43,
  "classic-l44-ram-duck-egg-noodles": 44,
  "classic-l48-caramel-ram-pudding": 48,
  "classic-l54-vegetable-egg-roll": 54,
  "classic-l60-grape-pomegranate-pie": 60,
  "classic-l01-summer-cold-noodles": 1,
  "classic-l01-fruit-ice-zongzi": 1,
  "classic-l01-fruit-rice-balls": 1,
  "classic-l01-colorful-tata-crisp": 1,
  "classic-l01-mooncake": 1,
  "classic-l01-colorful-zongzi": 1,
  "classic-l01-pumpkin-bowl": 1,
  "classic-l07-jack-pumpkin-crisp": 7,
  "classic-l10-omelette-rice": 10,
  "classic-l19-hawaii-ice-drink": 19,
  "classic-l22-fruit-harvest-cake": 22,
  "classic-l25-water-egg-burger": 25,
  "classic-l28-secret-pancake": 28,
  "classic-l31-pumpkin-pudding": 31,
  "classic-l35-grilled-lahm-mushroom": 35,
  "classic-l37-five-color-salad": 37,
  "classic-l04-candied-fruit": 4,
  "classic-l40-potato-chips": 40,
  "classic-l45-sakura-ice-cake": 45,
  "classic-l55-berry-mochi": 55,
  "classic-l57-shrimp-platter": 57,
});
// What a dish takes besides coins; the wandering magician gives it back.
const RECIPE_INGREDIENTS = Object.freeze({
  "placeholder-01": Object.freeze({"momo-bean":1}),
  "cadence-bridge-b": Object.freeze({"potato":2}),
  "classic-l06-happy-vegetable-cake": Object.freeze({"potato":2,"cucumber":2}),
  "classic-l09-black-sesame-porridge": Object.freeze({"qq-sesame":5}),
  "classic-l16-ram-buns": Object.freeze({"flour":2,"duck-egg":1}),
  "classic-l20-mason-fruit-soup": Object.freeze({"cherry-tomato":3,"apple":2}),
  "classic-l21-strawberry-crushed-ice": Object.freeze({"strawberry":4}),
  "classic-l24-pumpkin-bean-rice": Object.freeze({"pumpkin":1,"momo-bean":4}),
  "classic-l26-seven-color-strawberry-ice": Object.freeze({"strawberry":2,"seven-color-flower":2}),
  "classic-l30-heart-egg-burger": Object.freeze({"fresh-egg":2,"cabbage":3}),
  "classic-l33-rainbow-cooler": Object.freeze({"corn":2,"strawberry":2}),
  "classic-l34-carrot-rice": Object.freeze({"carrot":3,"cabbage":2}),
  "classic-l40-spicy-crayfish": Object.freeze({"crayfish":2}),
  "classic-l43-mashed-potatoes": Object.freeze({"potato":5}),
  "classic-l44-ram-duck-egg-noodles": Object.freeze({"duck-egg":2,"flour":2}),
  "classic-l48-caramel-ram-pudding": Object.freeze({"fresh-egg":2,"wave-vegetable":1}),
  "classic-l54-vegetable-egg-roll": Object.freeze({"cherry-tomato":4,"cabbage":1}),
  "classic-l60-grape-pomegranate-pie": Object.freeze({"grape":3,"pomegranate":2}),
  "classic-l01-summer-cold-noodles": Object.freeze({"cucumber":2,"flour":1,"cherry-tomato":1}),
  "classic-l01-fruit-ice-zongzi": Object.freeze({"apple":2,"strawberry":1}),
  "classic-l07-jack-pumpkin-crisp": Object.freeze({"flour":2,"pumpkin":1}),
  "classic-l25-water-egg-burger": Object.freeze({"fresh-egg":2}),
  "classic-l28-secret-pancake": Object.freeze({"flour":2,"potato":3}),
  "classic-l31-pumpkin-pudding": Object.freeze({"pumpkin":2,"fresh-egg":1}),
  "classic-l35-grilled-lahm-mushroom": Object.freeze({"cabbage":2}),
  "classic-l40-potato-chips": Object.freeze({"potato":5}),
  "classic-l55-berry-mochi": Object.freeze({"strawberry":2,"grape":2,"flour":1}),
  "classic-l57-shrimp-platter": Object.freeze({"crayfish":2,"corn":1}),
});
// END GENERATED MASTERY THRESHOLDS
const ECONOMIC_RULES_VERSION = 'restaurant-economy-v1-2026-09-22';
const RECIPE_ECONOMICS = Object.fromEntries([
  ['placeholder-01',10],['placeholder-02',3],['placeholder-03',5],['placeholder-04',2],['placeholder-05',2],['placeholder-06',3],
  ['placeholder-07',3],['placeholder-08',2],['placeholder-09',1],['placeholder-10',2],['placeholder-11',2],['placeholder-12',7],
  ['cadence-bridge-a',10],['cadence-bridge-b',2],['classic-l06-lemon-cake',2],['classic-l13-four-seasons-flower-soup',1],
  ['classic-l15-rainbow-berry-fish',2],['classic-l17-mystic-lake-crab-puff',5],['classic-l18-tuna-mushroom-pizza',9],
  ['classic-l21-rose-steamed-tart',6],['classic-l22-snow-dingding',10],['classic-l23-lotus-drink',17],
  ['classic-l25-grape-slush',7],['classic-l27-zodiac-cookies',7],['classic-l28-sweet-sour-ice',3],
  ['classic-l29-cloud-sponge-cake',10],['classic-l32-honey-fruit-drink',20],['classic-l36-rainbow-salad',4],
  ['classic-l38-black-pepper-sirloin',22],['classic-l42-seven-treasure-rice',35],['classic-l46-little-devil-pizza',30],
  ['classic-l47-orange-pudding-drink',12],['classic-l50-ram-cookie',12],['classic-l52-musical-chocolate',13],
  ['classic-l56-double-chocolate-cake',48],['classic-l58-moon-boat-yogurt-ice',11],['classic-l06-happy-vegetable-cake',2],
  ['classic-l09-black-sesame-porridge',15],['classic-l16-ram-buns',13],['classic-l20-mason-fruit-soup',2],
  ['classic-l21-strawberry-crushed-ice',5],['classic-l24-pumpkin-bean-rice',10],['classic-l26-seven-color-strawberry-ice',10],
  ['classic-l30-heart-egg-burger',10],['classic-l33-rainbow-cooler',6],['classic-l34-carrot-rice',15],
  ['classic-l40-spicy-crayfish',5],['classic-l43-mashed-potatoes',5],['classic-l44-ram-duck-egg-noodles',15],
  ['classic-l48-caramel-ram-pudding',50],['classic-l54-vegetable-egg-roll',12],['classic-l60-grape-pomegranate-pie',30],
  // The 21 originals added on 2026-12-17 (Tools/Author-MissingDishes.py).
  ['classic-l01-summer-cold-noodles',5],['classic-l01-fruit-ice-zongzi',15],['classic-l01-fruit-rice-balls',15],
  ['classic-l01-colorful-tata-crisp',30],['classic-l01-mooncake',15],['classic-l01-colorful-zongzi',25],
  ['classic-l01-pumpkin-bowl',4],['classic-l07-jack-pumpkin-crisp',3],['classic-l10-omelette-rice',10],
  ['classic-l19-hawaii-ice-drink',2],['classic-l22-fruit-harvest-cake',25],['classic-l25-water-egg-burger',25],
  ['classic-l28-secret-pancake',7],['classic-l31-pumpkin-pudding',5],['classic-l35-grilled-lahm-mushroom',20],
  ['classic-l37-five-color-salad',8],['classic-l04-candied-fruit',20],['classic-l40-potato-chips',12],
  ['classic-l45-sakura-ice-cake',10],['classic-l55-berry-mochi',6],['classic-l57-shrimp-platter',7]
].map(([id,sellPricePerServing])=>[id,{sellPricePerServing,eatingDurationSeconds:10}]));
const ECONOMIC_RULES = Object.freeze({
  version: ECONOMIC_RULES_VERSION,
  baselinePerHour: 450,
  mealWindows: Object.freeze([
    Object.freeze({startMinute:360,endMinute:540,bonusPerHour:250}),
    Object.freeze({startMinute:660,endMinute:840,bonusPerHour:425}),
    Object.freeze({startMinute:1020,endMinute:1200,bonusPerHour:550})
  ]),
  layouts: Object.freeze({
    'starting-restaurant': Object.freeze({seatCapacity:3}),
    'classic-garden': Object.freeze({seatCapacity:4})
  }),
  staffCount: 2,
  seatTransitionSeconds: 3,
  deliverySeconds: 5,
  exitTransitionSeconds: 2,
  recipes: Object.freeze(RECIPE_ECONOMICS)
});
// Rules are immutable once published. A future economic revision must add a new entry and
// retain old entries until their watermarks have been reconciled and explicitly migrated.
const INTERIOR_RULES=Object.freeze({...ECONOMIC_RULES,version:INTERIOR_RULES_VERSION,
 layouts:Object.freeze(Object.fromEntries(Object.entries(INTERIOR_LAYOUTS).map(([id,row])=>[id,Object.freeze({seatCapacity:row.seatCapacity})])))});
const EMPLOYEE_RULES_VERSION='restaurant-employees-b-2026-10-28';
const EMPLOYEE_RULES=Object.freeze({...INTERIOR_RULES,version:EMPLOYEE_RULES_VERSION,staffCount:0});
const CHRISTMAS_EVENT=Object.freeze({id:'christmas-desserts-2026',preview:Date.parse('2026-12-16T16:00:00Z')/1000,
  start:Date.parse('2026-12-23T16:00:00Z')/1000,end:Date.parse('2026-12-26T16:00:00Z')/1000,
  recipes:Object.freeze(['placeholder-03','classic-l06-lemon-cake','classic-l50-ram-cookie'])});
// The same days as SeasonalEvents.cs: the week around each festival, Taiwan time. Dishes are sold all year; on these days
// half the price comes on top and more guests come (Owner, 2026-12-17).
const festivalWeek=(id,recipes)=>day=>{const at=Date.parse(day+'T00:00:00+08:00')/1000;
  return Object.freeze({id:id+'-'+day.slice(0,4),preview:at-10*86400,start:at-3*86400,end:at+4*86400,recipes:Object.freeze(recipes)});};
const SEASONAL_EVENTS=Object.freeze([CHRISTMAS_EVENT,
  ...['2027-02-06','2028-01-26','2029-02-13','2030-02-03','2031-01-23'].map(festivalWeek('lunar-new-year',['classic-l01-fruit-rice-balls','classic-l04-candied-fruit','placeholder-10','classic-l13-four-seasons-flower-soup','classic-l16-ram-buns','classic-l24-pumpkin-bean-rice','classic-l42-seven-treasure-rice','classic-l44-ram-duck-egg-noodles','classic-l55-berry-mochi'])),
  ...['2027-06-09','2028-05-28','2029-06-16','2030-06-05','2031-06-24'].map(festivalWeek('dragon-boat',['classic-l01-colorful-zongzi','classic-l01-fruit-ice-zongzi','classic-l01-summer-cold-noodles','classic-l20-mason-fruit-soup','classic-l23-lotus-drink','classic-l25-grape-slush','classic-l40-spicy-crayfish','classic-l47-orange-pudding-drink','classic-l57-shrimp-platter'])),
  ...['2027-09-15','2028-10-03','2029-09-22','2030-09-12','2031-10-01'].map(festivalWeek('mid-autumn',['classic-l01-mooncake','classic-l01-pumpkin-bowl','placeholder-09','classic-l29-cloud-sponge-cake','classic-l31-pumpkin-pudding','classic-l35-grilled-lahm-mushroom','classic-l38-black-pepper-sirloin','classic-l58-moon-boat-yogurt-ice','classic-l60-grape-pomegranate-pie'])),
  // Christmas every year from 2027, the week around the 25th (Owner F5, 2026-12-27), nine dishes from low to high levels.
  ...['2027-12-25','2028-12-25','2029-12-25','2030-12-25','2031-12-25'].map(festivalWeek('christmas',['placeholder-03','classic-l06-lemon-cake','cadence-bridge-a','classic-l22-snow-dingding','classic-l27-zodiac-cookies','classic-l32-honey-fruit-drink','classic-l48-caramel-ram-pudding','classic-l50-ram-cookie','classic-l56-double-chocolate-cake']))].sort((a,b)=>a.start-b.start));
const CHRISTMAS_INTERIOR_VERSION='restaurant-interiors-christmas-2026-v1';
const CHRISTMAS_EMPLOYEE_VERSION='restaurant-employees-christmas-2026-v1';
const CHRISTMAS_INTERIOR_RULES=Object.freeze({...INTERIOR_RULES,version:CHRISTMAS_INTERIOR_VERSION,christmas:true});
const CHRISTMAS_EMPLOYEE_RULES=Object.freeze({...EMPLOYEE_RULES,version:CHRISTMAS_EMPLOYEE_VERSION,christmas:true});
const CARE_VERSION='restaurant-lahm-care-2026-v1';
// Owner, 2026-12-16: guests follow the original formula (addLamuByRestaurant.guestTimerFun), then the
// meal period and the holiday scale it. At most one guest every two seconds, as in the original.
// The version string stays: a page and its rules ship together, and an earlier release must still be
// able to open the save. The client half is ServiceSettings.Rate.
// Owner, 2026-12-22: the hours that are no meal count 0.8 and the small hours 0.5, so that a full house at dinner is not a
// full house all day; supper (21-23) is ours. The three meals are the original's. ServiceSettings.cs carries the same numbers.
const GUEST_FLOW=Object.freeze({perReputation:17/95,basePerMinute:40/19,maximumPerMinute:30,holidayMultiplier:1.2,
  mealMultipliers:Object.freeze([1.2,1.4,1.5]),offPeakMultiplier:.8,
  slots:Object.freeze([[0,360,.5],[360,540,1.2],[660,840,1.4],[1020,1200,1.5],[1260,1380,1.2]].map(([startMinute,endMinute,multiplier])=>Object.freeze({startMinute,endMinute,multiplier})))});
const CARE_RULES=Object.freeze({...CHRISTMAS_EMPLOYEE_RULES,version:CARE_VERSION,guestFlow:GUEST_FLOW});
const ECONOMIC_RULES_BY_VERSION = Object.freeze({[ECONOMIC_RULES_VERSION]:ECONOMIC_RULES,[INTERIOR_RULES_VERSION]:INTERIOR_RULES,[EMPLOYEE_RULES_VERSION]:EMPLOYEE_RULES,
  [CHRISTMAS_INTERIOR_VERSION]:CHRISTMAS_INTERIOR_RULES,[CHRISTMAS_EMPLOYEE_VERSION]:CHRISTMAS_EMPLOYEE_RULES,[CARE_VERSION]:CARE_RULES});
// Count actual completion instants in [start,end), without per-meal replay or changing supply order.
function christmasCount(recipeId,count,firstCompletion,interval,rules) {
  if(!rules.christmas||count===0)return 0;
  return SEASONAL_EVENTS.filter(event=>event.recipes.includes(recipeId)).reduce((sum,event)=>sum+countWithin(event,count,firstCompletion,interval),0);
}
function countWithin(event,count,firstCompletion,interval) {
  if(!Number.isFinite(firstCompletion)||!Number.isFinite(interval)||interval<0)throw new Error('Invalid completion time');
  if(interval===0)return firstCompletion>=event.start&&firstCompletion<event.end?count:0;
  const firstAtOrAfter=boundary=>{
    let index=Math.max(0,Math.min(count,Math.ceil((boundary-firstCompletion)/interval)));
    // Fractional cadence at epoch-sized timestamps can round the inverse quotient across an
    // integer. Check adjacent actual completion instants; do not widen the approved time window.
    if(index>0&&firstCompletion+(index-1)*interval>=boundary)index--;
    if(index<count&&firstCompletion+index*interval<boundary)index++;
    return index;
  };
  const from=firstAtOrAfter(event.start),until=firstAtOrAfter(event.end);
  return Math.max(0,until-from);
}
function recordInventoryReceipt(profile,operationId) {
  profile.inventoryTransactionIds.push(operationId);
  if(profile.inventoryTransactionIds.length>INVENTORY_RECEIPT_LIMIT)
    profile.inventoryTransactionIds.splice(0,profile.inventoryTransactionIds.length-INVENTORY_RECEIPT_LIMIT);
}
function compactLegacyReceipts(profile) {
  if(Array.isArray(profile.inventoryTransactionIds)&&profile.inventoryTransactionIds.length>INVENTORY_RECEIPT_LIMIT)
    profile.inventoryTransactionIds=profile.inventoryTransactionIds.slice(-INVENTORY_RECEIPT_LIMIT);
}
function inventoryCannotIncrease(before,after) {
  const owned=new Map(before.map(row=>[row.itemId,row.quantity]));
  return after.every(row=>row.quantity<=(owned.get(row.itemId)??0));
}
const ZONE_FORMATTERS = new Map();
function zoneFormatter(timeZone) {
  if(!ZONE_FORMATTERS.has(timeZone))ZONE_FORMATTERS.set(timeZone,new Intl.DateTimeFormat('en-CA',{
    timeZone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'
  }));
  return ZONE_FORMATTERS.get(timeZone);
}
function validTimeZone(timeZone) {
  if(typeof timeZone!=='string'||timeZone.length<3||timeZone.length>100)return false;
  try { zoneFormatter(timeZone).format(new Date(0)); return true; } catch { return false; }
}
function zonedParts(epochSeconds,timeZone) {
  const values={};
  for(const part of zoneFormatter(timeZone).formatToParts(new Date(epochSeconds*1000)))
    if(part.type!=='literal')values[part.type]=Number(part.value);
  return {year:values.year,month:values.month,day:values.day,hour:values.hour,minute:values.minute,second:values.second};
}
function addLocalDays(date,days) {
  const value=new Date(Date.UTC(date.year,date.month-1,date.day+days,12));
  return {year:value.getUTCFullYear(),month:value.getUTCMonth()+1,day:value.getUTCDate()};
}
function localEpoch(date,minute,timeZone) {
  const target=Date.UTC(date.year,date.month-1,date.day,Math.floor(minute/60),minute%60,0);
  let guess=target;
  for(let attempt=0;attempt<4;attempt++) {
    const p=zonedParts(guess/1000,timeZone);
    const represented=Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second);
    const correction=target-represented;
    guess+=correction;
    if(correction===0)break;
  }
  return guess/1000;
}
function trafficRateAt(epochSeconds,timeZone,rules=ECONOMIC_RULES,reputationTenths=50) {
  const local=zonedParts(epochSeconds,timeZone),minute=local.hour*60+local.minute;
  const open=rules.mealWindows.map(window=>window.startMinute<=window.endMinute
    ? minute>=window.startMinute&&minute<window.endMinute
    : minute>=window.startMinute||minute<window.endMinute);
  const flow=rules.guestFlow;
  if(!flow)return rules.mealWindows.reduce((rate,window,i)=>rate+(open[i]?window.bonusPerHour:0),rules.baselinePerHour);
  let perMinute=flow.perReputation*reputationTenths/10+flow.basePerMinute;
  const slot=flow.slots.find(s=>minute>=s.startMinute&&minute<s.endMinute);perMinute*=slot?slot.multiplier:flow.offPeakMultiplier;
  if(SEASONAL_EVENTS.some(event=>epochSeconds>=event.start&&epochSeconds<event.end))perMinute*=flow.holidayMultiplier;
  return 60*Math.min(flow.maximumPerMinute,perMinute);
}
function nextTrafficBoundary(after,timeZone,rules=ECONOMIC_RULES) {
  const daily=nextDailyTrafficBoundary(after,timeZone,rules);
  if(!rules.guestFlow)return daily;
  // The holiday runs on Taiwan time, whatever the restaurant's own time zone is.
  return Math.min(daily,...SEASONAL_EVENTS.flatMap(event=>[event.start,event.end]).filter(at=>at>after+1e-6));
}
function nextDailyTrafficBoundary(after,timeZone,rules) {
  const p=zonedParts(after,timeZone),base={year:p.year,month:p.month,day:p.day};
  const minutes=[...new Set([0,...(rules.guestFlow?.slots??rules.mealWindows).flatMap(w=>[w.startMinute,w.endMinute])])].sort((a,b)=>a-b);
  for(let day=0;day<3;day++) {
    const date=addLocalDays(base,day);
    for(const minute of minutes) {
      const candidate=localEpoch(date,minute,timeZone);
      if(candidate>after+1e-6)return candidate;
    }
  }
  throw new Error('Unable to resolve canonical traffic boundary');
}
function assignedRecipeIds(snapshot) {
  const stock=snapshot.stock;
  return stock.assignmentVersion===1&&Array.isArray(stock.servingSlots)
    ? stock.servingSlots.filter(Boolean) : stock.servingRecipeIds;
}
function stockEntry(snapshot,recipeId) { return snapshot.stock.food.find(row=>row.recipeId===recipeId); }
function consumeServingBatch(snapshot,recipeId,count) {
  const entry=stockEntry(snapshot,recipeId);
  if(!entry||!integer(count,1)||entry.servings<count)throw new Error('Invalid serving reservation');
  entry.servings-=count;
  if(entry.servings===0) {
    snapshot.stock.food=snapshot.stock.food.filter(row=>row!==entry);
    snapshot.stock.servingRecipeIds=snapshot.stock.servingRecipeIds.filter(id=>id!==recipeId);
    if(snapshot.stock.assignmentVersion===1)snapshot.stock.servingSlots=snapshot.stock.servingSlots.map(id=>id===recipeId?'':id);
  }
}
function eligibleRecipe(snapshot,rules=ECONOMIC_RULES) {
  for(const recipeId of assignedRecipeIds(snapshot))
    if((stockEntry(snapshot,recipeId)?.servings??0)>0&&rules.recipes[recipeId])return recipeId;
  return null;
}
function masteryProgress(snapshot,recipeId) {
  return snapshot.profile.recipeProgress?.find(row=>row.recipeId===recipeId);
}
function masteryStar(recipeId,completed) {
  return (MASTERY_THRESHOLDS[recipeId]??[]).filter(threshold=>completed>=threshold).length;
}
// A star's point (Owner F6, 2026-12-27): price +5%, servings +10% or experience +5%, or all three at 2%, 4% and 2%. Servings
// count for more, for a dish's price is earned on every one sold and its servings only when made and then sold.
const MASTERY_PERCENT=Object.freeze({coin:[5,2],serving:[10,4],exp:[5,2]});
function masteryPercent(progress,kind) { return progress ? MASTERY_PERCENT[kind][0]*progress[`${kind}Focus`]+MASTERY_PERCENT[kind][1]*progress.balanced : 0; }
// At 10 stars a dish is the house's signature dish: its price is 10% more besides (Owner F6, 2026-12-27).
const SIGNATURE_STAR=10,SIGNATURE_PERCENT=10;
function coinPercent(progress) { return masteryPercent(progress,'coin')+(progress&&progress.currentMasteryLevel>=SIGNATURE_STAR?SIGNATURE_PERCENT:0); }
function addCompletedMeals(snapshot,recipeId,count,summary,rules=ECONOMIC_RULES,firstCompletion=NaN,interval=0) {
  if(count===0)return;
  const recipe=rules.recipes[recipeId];
  if(!recipe||!integer(count,1))throw new Error('Unknown canonical meal');
  // The immutable versioned catalog is the payment authority, including for migrated meals.
  const base=recipe.sellPricePerServing;
  const progress=masteryProgress(snapshot,recipeId);
  const hundredths=count*base*coinPercent(progress)+(progress?.coinCarry??0);
  if(!Number.isSafeInteger(hundredths))throw new Error('Economic overflow');
  const festive=christmasCount(recipeId,count,firstCompletion,interval,rules),eventCoins=festive*Math.floor(base/2);eventServingsSold+=festive;
  const coins=count*base+Math.floor(hundredths/100)+eventCoins;
  if(!Number.isSafeInteger(coins)||!Number.isSafeInteger(snapshot.profile.coins+coins)||
      !Number.isSafeInteger(snapshot.revenue+coins)||!Number.isSafeInteger(snapshot.mealsCompleted+count))throw new Error('Economic overflow');
  snapshot.profile.coins+=coins;snapshot.revenue+=coins;snapshot.mealsCompleted+=count;
  if(progress)progress.coinCarry=hundredths%100;
  summary.completedMeals+=count;summary.coinsEarned+=coins;summary.eventCoinsEarned=(summary.eventCoinsEarned??0)+eventCoins;
  if(!Number.isSafeInteger(summary.completedMeals)||!Number.isSafeInteger(summary.coinsEarned))throw new Error('Summary overflow');
}
function appendReconciliationReceipt(snapshot,operationId,summary) {
  snapshot.reconciliationReceipts.push({operationId,summary:clone(summary)});
  if(snapshot.reconciliationReceipts.length>RECONCILIATION_RECEIPT_LIMIT)
    snapshot.reconciliationReceipts.splice(0,snapshot.reconciliationReceipts.length-RECONCILIATION_RECEIPT_LIMIT);
}
function reconciliationReceipt(snapshot,operationId) {
  return snapshot.reconciliationReceipts?.find(receipt=>receipt.operationId===operationId)?.summary??null;
}

// Employee B policy is source-bound; unresolved original server tables never default to free.
const EMPLOYEE_POLICY = {"version":"employee-b-2026-10-28","approved":true,"clock":"calendar","capacity":[2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5],"workSeconds":{"2":86400,"3":172800,"4":259200,"5":345600,"101":432000,"101skill":604800},"adoptionPrice":1000,"seedSeconds":86400,"initialStage":1,"firstWorkingStage":2,"npcOffers":[{"id":"remake-npc-01","name":"圓圓","level":1,"price":1000,"seconds":86400,"stage":3,"color":4,"note":"看起來很可愛，不過體力不太好。"},{"id":"remake-npc-02","name":"跑跑","level":1,"price":1000,"seconds":86400,"stage":3,"color":5,"note":"調皮的小傢伙，總是喜歡亂跑。"},{"id":"remake-npc-03","name":"乖乖","level":9,"price":2000,"seconds":172800,"stage":3,"color":3,"note":"很乖巧，客人一定很喜歡牠。"},{"id":"remake-npc-04","name":"壯壯","level":19,"price":4000,"seconds":259200,"stage":3,"color":10,"note":"體格健壯，走路也很快。"},{"id":"remake-npc-05","name":"阿勤","level":40,"price":7000,"seconds":345600,"stage":3,"color":8,"note":"受過專業訓練，做事井井有條。"}],"authority":"Owner explicit reply 2026-10-28: accepted proposed remake rules; five named helpers and renewal 2026-12-16; wages and days from the Owner's memory of the original 2026-12-19","maximumSeconds":604800};

const CARE_ITEMS=[{"sourceId":"180001","id":"lahm-care-180001","name":"巧克力豆","price":10,"maximum":99999,"reusable":false,"available":true,"hungry":20,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"food","reason":"","original":"{\"ID\":\"180001\",\"Name\":\"巧克力豆\",\"Grade\":\"0\",\"Price\":\"10\",\"Hungry\":\"20\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180002","id":"lahm-care-180002","name":"麥香牛奶","price":10,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":20,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"drenk","reason":"","original":"{\"ID\":\"180002\",\"Name\":\"麦香牛奶\",\"Grade\":\"0\",\"Price\":\"10\",\"Hungry\":\"0\",\"Thirsty\":\"20\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"1\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180003","id":"lahm-care-180003","name":"泡泡浴","price":10,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":20,"spirit":0,"stages":[2,3,4,101],"action":"wash","reason":"","original":"{\"ID\":\"180003\",\"Name\":\"泡泡浴\",\"Grade\":\"0\",\"Price\":\"10\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"20\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"2\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180004","id":"lahm-care-180004","name":"運動足球","price":800,"maximum":1,"reusable":true,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":15,"stages":[2,3,4,101],"action":"football","reason":"","original":"{\"ID\":\"180004\",\"Name\":\"运动足球\",\"Grade\":\"0\",\"Price\":\"800\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"15\",\"Type\":\"2\",\"Max\":\"1\",\"Attr\":\"3\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180005","id":"lahm-care-180005","name":"萬能藥水","price":400,"maximum":99999,"reusable":false,"available":false,"hungry":20,"thirsty":20,"sanitary":20,"spirit":20,"stages":[2,3,4,101],"action":"","reason":"特殊效果尚未實作","original":"{\"ID\":\"180005\",\"Name\":\"万能药水\",\"Grade\":\"0\",\"Price\":\"400\",\"Hungry\":\"20\",\"Thirsty\":\"20\",\"Sanitary\":\"20\",\"Spirit\":\"20\",\"Type\":\"1\",\"Curability\":\"1\",\"Attr\":\"5\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180006","id":"lahm-care-180006","name":"復活十字架","price":0,"maximum":99999,"reusable":false,"available":false,"hungry":60,"thirsty":60,"sanitary":60,"spirit":60,"stages":[2,3,4,101],"action":"","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180006\",\"Name\":\"复活十字架\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"60\",\"Thirsty\":\"60\",\"Sanitary\":\"60\",\"Spirit\":\"60\",\"Type\":\"1\",\"Rebirth\":\"1\",\"Attr\":\"6\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180007","id":"lahm-care-180007","name":"青葉粽子","price":25,"maximum":99999,"reusable":false,"available":true,"hungry":20,"thirsty":0,"sanitary":0,"spirit":10,"stages":[2,3,4,101],"action":"food","reason":"","original":"{\"ID\":\"180007\",\"Name\":\"青叶粽子\",\"Grade\":\"0\",\"Price\":\"25\",\"Hungry\":\"20\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"10\",\"Type\":\"1\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180008","id":"lahm-care-180008","name":"漿果果汁","price":20,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":50,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"drenk","reason":"","original":"{\"ID\":\"180008\",\"Name\":\"浆果果汁\",\"Grade\":\"0\",\"Price\":\"20\",\"Hungry\":\"0\",\"Thirsty\":\"50\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"1\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180009","id":"lahm-care-180009","name":"青蘋果洗面奶","price":20,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":50,"spirit":0,"stages":[2,3,4,101],"action":"wash","reason":"","original":"{\"ID\":\"180009\",\"Name\":\"青苹果洗面奶\",\"Grade\":\"0\",\"Price\":\"20\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"50\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"2\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180010","id":"lahm-care-180010","name":"冰鎮西瓜","price":20,"maximum":99999,"reusable":false,"available":true,"hungry":20,"thirsty":20,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"food","reason":"","original":"{\"ID\":\"180010\",\"Name\":\"冰镇西瓜\",\"Grade\":\"0\",\"Price\":\"20\",\"Hungry\":\"20\",\"Thirsty\":\"20\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180011","id":"lahm-care-180011","name":"逗寵物1","price":0,"maximum":99999,"reusable":false,"available":false,"hungry":0,"thirsty":0,"sanitary":0,"spirit":10,"stages":[],"action":"","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180011\",\"Name\":\"逗宠物1\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"10\",\"Type\":\"1\",\"Tradability\":\"2\"}"},{"sourceId":"180012","id":"lahm-care-180012","name":"逗寵物2","price":0,"maximum":99999,"reusable":false,"available":false,"hungry":0,"thirsty":0,"sanitary":0,"spirit":10,"stages":[],"action":"","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180012\",\"Name\":\"逗宠物2\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"10\",\"Type\":\"1\",\"Tradability\":\"2\"}"},{"sourceId":"180013","id":"lahm-care-180013","name":"逗寵物3","price":0,"maximum":99999,"reusable":false,"available":false,"hungry":0,"thirsty":0,"sanitary":0,"spirit":10,"stages":[],"action":"","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180013\",\"Name\":\"逗宠物3\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"10\",\"Type\":\"1\",\"Tradability\":\"2\"}"},{"sourceId":"180014","id":"lahm-care-180014","name":"運動可樂","price":15,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":30,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"drenk","reason":"","original":"{\"ID\":\"180014\",\"Name\":\"运动可乐\",\"Grade\":\"0\",\"Price\":\"15\",\"Hungry\":\"0\",\"Thirsty\":\"30\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"1\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180015","id":"lahm-care-180015","name":"蔬菜濃湯","price":0,"maximum":99999,"reusable":false,"available":false,"hungry":50,"thirsty":50,"sanitary":0,"spirit":50,"stages":[2,3,4,101],"action":"food","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180015\",\"Name\":\"蔬菜浓汤\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"50\",\"Thirsty\":\"50\",\"Sanitary\":\"0\",\"Spirit\":\"50\",\"Type\":\"1\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180016","id":"lahm-care-180016","name":"中秋月餅","price":0,"maximum":99999,"reusable":false,"available":false,"hungry":30,"thirsty":30,"sanitary":0,"spirit":30,"stages":[2,3,4,101],"action":"food","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180016\",\"Name\":\"中秋月饼\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"30\",\"Thirsty\":\"30\",\"Sanitary\":\"0\",\"Spirit\":\"30\",\"Type\":\"1\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180017","id":"lahm-care-180017","name":"熊熊餅乾","price":15,"maximum":99999,"reusable":false,"available":true,"hungry":30,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"food","reason":"","original":"{\"ID\":\"180017\",\"Name\":\"熊熊饼干\",\"Grade\":\"0\",\"Price\":\"15\",\"Hungry\":\"30\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180018","id":"lahm-care-180018","name":"摩香漢堡","price":20,"maximum":99999,"reusable":false,"available":true,"hungry":40,"thirsty":0,"sanitary":0,"spirit":0,"stages":[3,4,101],"action":"food","reason":"","original":"{\"ID\":\"180018\",\"Name\":\"摩香汉堡\",\"Grade\":\"0\",\"Price\":\"20\",\"Hungry\":\"40\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"0\",\"Eat\":\"3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180019","id":"lahm-care-180019","name":"水晶蛋糕","price":40,"maximum":99999,"reusable":false,"available":true,"hungry":80,"thirsty":0,"sanitary":0,"spirit":0,"stages":[4,101],"action":"food","reason":"","original":"{\"ID\":\"180019\",\"Name\":\"水晶蛋糕\",\"Grade\":\"0\",\"Price\":\"40\",\"Hungry\":\"80\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"0\",\"Eat\":\"4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180020","id":"lahm-care-180020","name":"火腿三明治","price":30,"maximum":99999,"reusable":false,"available":true,"hungry":60,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"food","reason":"","original":"{\"ID\":\"180020\",\"Name\":\"火腿三明治\",\"Grade\":\"0\",\"Price\":\"30\",\"Hungry\":\"60\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180021","id":"lahm-care-180021","name":"兔兔胡蘿蔔汁","price":30,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":60,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"drenk","reason":"","original":"{\"ID\":\"180021\",\"Name\":\"兔兔胡萝卜汁\",\"Grade\":\"0\",\"Price\":\"30\",\"Hungry\":\"0\",\"Thirsty\":\"60\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"1\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180022","id":"lahm-care-180022","name":"清爽沐浴露","price":30,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":60,"spirit":0,"stages":[2,3,4,101],"action":"wash","reason":"","original":"{\"ID\":\"180022\",\"Name\":\"清爽沐浴露\",\"Grade\":\"0\",\"Price\":\"30\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"60\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"2\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180023","id":"lahm-care-180023","name":"魔法彈簧","price":1200,"maximum":1,"reusable":true,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":30,"stages":[2,3,4,101],"action":"spring","reason":"","original":"{\"ID\":\"180023\",\"Name\":\"魔法弹簧\",\"Grade\":\"0\",\"Price\":\"1200\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"30\",\"Type\":\"2\",\"Max\":\"1\",\"Attr\":\"3\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180024","id":"lahm-care-180024","name":"喜刷刷牙膏","price":15,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":30,"spirit":0,"stages":[2,3,4,101],"action":"wash","reason":"","original":"{\"ID\":\"180024\",\"Name\":\"喜刷刷牙膏\",\"Grade\":\"0\",\"Price\":\"15\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"30\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"2\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180025","id":"lahm-care-180025","name":"跳跳布丁","price":0,"maximum":99999,"reusable":false,"available":false,"hungry":20,"thirsty":20,"sanitary":0,"spirit":20,"stages":[2,3,4,101],"action":"food","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180025\",\"Name\":\"跳跳布丁\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"20\",\"Thirsty\":\"20\",\"Sanitary\":\"0\",\"Spirit\":\"20\",\"Type\":\"1\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180026","id":"lahm-care-180026","name":"樂刷刷","price":0,"maximum":1,"reusable":false,"available":false,"hungry":-30,"thirsty":-30,"sanitary":-40,"spirit":0,"stages":[2,3,4,101],"action":"","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180026\",\"Name\":\"乐刷刷\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"-30\",\"Thirsty\":\"-30\",\"Sanitary\":\"-40\",\"Spirit\":\"0\",\"Type\":\"2\",\"Max\":\"1\",\"Attr\":\"3\",\"Eat\":\"2,3,4,101\",\"Tool\":\"1\",\"Tradability\":\"2\"}"},{"sourceId":"180027","id":"lahm-care-180027","name":"可可果","price":25,"maximum":99999,"reusable":false,"available":true,"hungry":50,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"food","reason":"","original":"{\"ID\":\"180027\",\"Name\":\"可可果\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"50\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180028","id":"lahm-care-180028","name":"咕咕果","price":25,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":50,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"drenk","reason":"","original":"{\"ID\":\"180028\",\"Name\":\"咕咕果\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"0\",\"Thirsty\":\"50\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"1\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180029","id":"lahm-care-180029","name":"爽爽果","price":25,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":50,"spirit":0,"stages":[2,3,4,101],"action":"wash","reason":"","original":"{\"ID\":\"180029\",\"Name\":\"爽爽果\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"50\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"2\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180030","id":"lahm-care-180030","name":"開心果","price":40,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":50,"stages":[2,3,4,101],"action":"food","reason":"","original":"{\"ID\":\"180030\",\"Name\":\"开心果\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"50\",\"Type\":\"1\",\"Attr\":\"3\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180031","id":"lahm-care-180031","name":"綠色變色丸","price":500,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"food","reason":"重製定價（Owner 2026-12-24 交給 Claude 訂）：原版零價、只給超級拉姆；這裡 500 摩爾豆，長大的拉姆都能吃","original":"{\"ID\":\"180031\",\"Name\":\"绿色变色丸\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"3\",\"Eat\":\"101\",\"Tool\":\"2\",\"ColorType\":\"10\",\"Tradability\":\"2\"}","color":10},{"sourceId":"180032","id":"lahm-care-180032","name":"橙色變色丸","price":500,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"food","reason":"重製定價（Owner 2026-12-24 交給 Claude 訂）：原版零價、只給超級拉姆；這裡 500 摩爾豆，長大的拉姆都能吃","original":"{\"ID\":\"180032\",\"Name\":\"橙色变色丸\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"3\",\"Eat\":\"101\",\"Tool\":\"2\",\"ColorType\":\"5\",\"Tradability\":\"2\"}","color":5},{"sourceId":"180033","id":"lahm-care-180033","name":"藍色變色丸","price":500,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"food","reason":"重製定價（Owner 2026-12-24 交給 Claude 訂）：原版零價、只給超級拉姆；這裡 500 摩爾豆，長大的拉姆都能吃","original":"{\"ID\":\"180033\",\"Name\":\"蓝色变色丸\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"3\",\"Eat\":\"101\",\"Tool\":\"2\",\"ColorType\":\"3\",\"Tradability\":\"2\"}","color":3},{"sourceId":"180034","id":"lahm-care-180034","name":"紫色變色丸","price":500,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"food","reason":"重製定價（Owner 2026-12-24 交給 Claude 訂）：原版零價、只給超級拉姆；這裡 500 摩爾豆，長大的拉姆都能吃","original":"{\"ID\":\"180034\",\"Name\":\"紫色变色丸\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"3\",\"Eat\":\"101\",\"Tool\":\"2\",\"ColorType\":\"8\",\"Tradability\":\"2\"}","color":8},{"sourceId":"180035","id":"lahm-care-180035","name":"紅色變色丸","price":500,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"food","reason":"重製定價（Owner 2026-12-24 交給 Claude 訂）：原版零價、只給超級拉姆；這裡 500 摩爾豆，長大的拉姆都能吃","original":"{\"ID\":\"180035\",\"Name\":\"红色变色丸\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"3\",\"Eat\":\"101\",\"Tool\":\"2\",\"ColorType\":\"1\",\"Tradability\":\"2\"}","color":1},{"sourceId":"180036","id":"lahm-care-180036","name":"土色變色丸","price":500,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"food","reason":"重製定價（Owner 2026-12-24 交給 Claude 訂）：原版零價、只給超級拉姆；這裡 500 摩爾豆，長大的拉姆都能吃","original":"{\"ID\":\"180036\",\"Name\":\"土色变色丸\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"3\",\"Eat\":\"101\",\"Tool\":\"2\",\"ColorType\":\"9\",\"Tradability\":\"2\"}","color":9},{"sourceId":"180037","id":"lahm-care-180037","name":"粉色變色丸","price":500,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"food","reason":"重製定價（Owner 2026-12-24 交給 Claude 訂）：原版零價、只給超級拉姆；這裡 500 摩爾豆，長大的拉姆都能吃","original":"{\"ID\":\"180037\",\"Name\":\"粉色变色丸\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"3\",\"Eat\":\"101\",\"Tool\":\"2\",\"ColorType\":\"4\",\"Tradability\":\"2\"}","color":4},{"sourceId":"180038","id":"lahm-care-180038","name":"灰色變色丸","price":500,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"food","reason":"重製定價（Owner 2026-12-24 交給 Claude 訂）：原版零價、只給超級拉姆；這裡 500 摩爾豆，長大的拉姆都能吃","original":"{\"ID\":\"180038\",\"Name\":\"灰色变色丸\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"3\",\"Eat\":\"101\",\"Tool\":\"2\",\"ColorType\":\"6\",\"Tradability\":\"2\"}","color":6},{"sourceId":"180039","id":"lahm-care-180039","name":"黃色變色丸","price":500,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"food","reason":"重製定價（Owner 2026-12-24 交給 Claude 訂）：原版零價、只給超級拉姆；這裡 500 摩爾豆，長大的拉姆都能吃","original":"{\"ID\":\"180039\",\"Name\":\"黄色变色丸\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"3\",\"Eat\":\"101\",\"Tool\":\"2\",\"ColorType\":\"2\",\"Tradability\":\"2\"}","color":2},{"sourceId":"180040","id":"lahm-care-180040","name":"黑色變色丸","price":500,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"food","reason":"重製定價（Owner 2026-12-24 交給 Claude 訂）：原版零價、只給超級拉姆；這裡 500 摩爾豆，長大的拉姆都能吃","original":"{\"ID\":\"180040\",\"Name\":\"黑色变色丸\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"3\",\"Eat\":\"101\",\"Tool\":\"2\",\"ColorType\":\"7\",\"Tradability\":\"2\"}","color":7},{"sourceId":"180041","id":"lahm-care-180041","name":"珍味八寶飯","price":0,"maximum":99999,"reusable":false,"available":false,"hungry":40,"thirsty":40,"sanitary":0,"spirit":40,"stages":[2,3,4,101],"action":"food","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180041\",\"Name\":\"珍味八宝饭\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"40\",\"Thirsty\":\"40\",\"Sanitary\":\"0\",\"Spirit\":\"40\",\"Type\":\"1\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180042","id":"lahm-care-180042","name":"餃子","price":0,"maximum":99999,"reusable":false,"available":false,"hungry":25,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"food","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180042\",\"Name\":\"饺子\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"25\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180043","id":"lahm-care-180043","name":"蘋果派","price":0,"maximum":99999,"reusable":false,"available":false,"hungry":35,"thirsty":35,"sanitary":0,"spirit":35,"stages":[2,3,4,101],"action":"food","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180043\",\"Name\":\"苹果派\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"35\",\"Thirsty\":\"35\",\"Sanitary\":\"0\",\"Spirit\":\"35\",\"Type\":\"1\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180044","id":"lahm-care-180044","name":"草莓派","price":0,"maximum":99999,"reusable":false,"available":false,"hungry":45,"thirsty":45,"sanitary":0,"spirit":45,"stages":[2,3,4,101],"action":"food","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180044\",\"Name\":\"草莓派\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"45\",\"Thirsty\":\"45\",\"Sanitary\":\"0\",\"Spirit\":\"45\",\"Type\":\"1\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180045","id":"lahm-care-180045","name":"拉姆小饅頭","price":0,"maximum":99999,"reusable":false,"available":false,"hungry":25,"thirsty":25,"sanitary":0,"spirit":25,"stages":[2,3,4,101],"action":"food","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180045\",\"Name\":\"拉姆小馒头\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"25\",\"Thirsty\":\"25\",\"Sanitary\":\"0\",\"Spirit\":\"25\",\"Type\":\"1\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180046","id":"lahm-care-180046","name":"黑森林怪味圈","price":0,"maximum":99999,"reusable":false,"available":false,"hungry":30,"thirsty":30,"sanitary":0,"spirit":30,"stages":[2,3,4,101],"action":"food","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180046\",\"Name\":\"黑森林怪味圈\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"30\",\"Thirsty\":\"30\",\"Sanitary\":\"0\",\"Spirit\":\"30\",\"Type\":\"1\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180047","id":"lahm-care-180047","name":"熱狗","price":40,"maximum":99999,"reusable":false,"available":true,"hungry":50,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"food","reason":"","original":"{\"ID\":\"180047\",\"Name\":\"热狗\",\"Grade\":\"0\",\"Price\":\"40\",\"Hungry\":\"50\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180048","id":"lahm-care-180048","name":"西瓜解暑沖飲","price":0,"maximum":99999,"reusable":false,"available":false,"hungry":45,"thirsty":45,"sanitary":0,"spirit":45,"stages":[2,3,4,101],"action":"drenk","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180048\",\"Name\":\"西瓜解暑冲饮\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"45\",\"Thirsty\":\"45\",\"Sanitary\":\"0\",\"Spirit\":\"45\",\"Type\":\"1\",\"Attr\":\"1\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180049","id":"lahm-care-180049","name":"清涼草莓浴液","price":50,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":50,"spirit":0,"stages":[2,3,4,101],"action":"wash","reason":"","original":"{\"ID\":\"180049\",\"Name\":\"清凉草莓浴液\",\"Grade\":\"0\",\"Price\":\"50\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"50\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"2\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180050","id":"lahm-care-180050","name":"水螢救治藥水","price":50,"maximum":99999,"reusable":false,"available":false,"hungry":0,"thirsty":0,"sanitary":50,"spirit":0,"stages":[2,3,4,101],"action":"wash","reason":"特殊效果尚未實作","original":"{\"ID\":\"180050\",\"Name\":\"水萤救治药水\",\"Grade\":\"0\",\"Price\":\"50\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"50\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"2\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180051","id":"lahm-care-180051","name":"炎火救治藥水","price":50,"maximum":99999,"reusable":false,"available":false,"hungry":0,"thirsty":0,"sanitary":50,"spirit":0,"stages":[2,3,4,101],"action":"wash","reason":"特殊效果尚未實作","original":"{\"ID\":\"180051\",\"Name\":\"炎火救治药水\",\"Grade\":\"0\",\"Price\":\"50\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"50\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"2\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180052","id":"lahm-care-180052","name":"金沙救治藥水","price":50,"maximum":99999,"reusable":false,"available":false,"hungry":0,"thirsty":0,"sanitary":50,"spirit":0,"stages":[2,3,4,101],"action":"wash","reason":"特殊效果尚未實作","original":"{\"ID\":\"180052\",\"Name\":\"金沙救治药水\",\"Grade\":\"0\",\"Price\":\"50\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"50\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"2\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180053","id":"lahm-care-180053","name":"酸甜蘋果汁","price":20,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":20,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"drenk","reason":"","original":"{\"ID\":\"180053\",\"Name\":\"酸甜苹果汁\",\"Grade\":\"0\",\"Price\":\"20\",\"Hungry\":\"0\",\"Thirsty\":\"20\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"1\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180054","id":"lahm-care-180054","name":"美味花香豆","price":0,"maximum":99999,"reusable":false,"available":false,"hungry":30,"thirsty":30,"sanitary":0,"spirit":30,"stages":[2,3,4,101],"action":"drenk","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180054\",\"Name\":\"美味花香豆\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"30\",\"Thirsty\":\"30\",\"Sanitary\":\"0\",\"Spirit\":\"30\",\"Type\":\"1\",\"Attr\":\"1\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180055","id":"lahm-care-180055","name":"牽牛花洗面啫喱","price":30,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":30,"spirit":0,"stages":[2,3,4,101],"action":"wash","reason":"","original":"{\"ID\":\"180055\",\"Name\":\"牵牛花洗面啫喱\",\"Grade\":\"0\",\"Price\":\"30\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"30\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"2\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180056","id":"lahm-care-180056","name":"冰酷可樂","price":90,"maximum":99999,"reusable":false,"available":true,"hungry":40,"thirsty":40,"sanitary":40,"spirit":40,"stages":[2,3,4,101],"action":"drenk","reason":"","original":"{\"ID\":\"180056\",\"Name\":\"冰酷可乐\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"40\",\"Thirsty\":\"40\",\"Sanitary\":\"40\",\"Spirit\":\"40\",\"Type\":\"1\",\"Attr\":\"1\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180057","id":"lahm-care-180057","name":"雪頂椰汁","price":20,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":20,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"drenk","reason":"","original":"{\"ID\":\"180057\",\"Name\":\"雪顶椰汁\",\"Grade\":\"0\",\"Price\":\"20\",\"Hungry\":\"0\",\"Thirsty\":\"20\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"1\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"3\"}"},{"sourceId":"180058","id":"lahm-care-180058","name":"愛心魔魔球","price":70,"maximum":99999,"reusable":false,"available":true,"hungry":40,"thirsty":40,"sanitary":0,"spirit":40,"stages":[2,3,4,101],"action":"food","reason":"","original":"{\"ID\":\"180058\",\"Name\":\"爱心魔魔球\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"40\",\"Thirsty\":\"40\",\"Sanitary\":\"0\",\"Spirit\":\"40\",\"Type\":\"1\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"2\"}"},{"sourceId":"180059","id":"lahm-care-180059","name":"椰香烤餅","price":0,"maximum":99999,"reusable":false,"available":false,"hungry":20,"thirsty":20,"sanitary":0,"spirit":20,"stages":[2,3,4,101],"action":"food","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180059\",\"Name\":\"椰香烤饼\",\"Grade\":\"0\",\"Price\":\"0\",\"Hungry\":\"20\",\"Thirsty\":\"20\",\"Sanitary\":\"0\",\"Spirit\":\"20\",\"Type\":\"1\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"3\"}"},{"sourceId":"180060","id":"lahm-care-180060","name":"拉姆魔法洗面奶","price":40,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":40,"spirit":0,"stages":[2,3,4,101],"action":"wash","reason":"","original":"{\"ID\":\"180060\",\"Name\":\"拉姆魔法洗面奶\",\"Grade\":\"0\",\"Price\":\"40\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"40\",\"Spirit\":\"0\",\"Type\":\"1\",\"Attr\":\"2\",\"Eat\":\"2,3,4,101\",\"Tradability\":\"3\"}"},{"sourceId":"180061","id":"lahm-care-180061","name":"石榴多多","price":20,"maximum":99,"reusable":false,"available":true,"hungry":0,"thirsty":30,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"drenk","reason":"","original":"{\"ID\":\"180061\",\"Name\":\"石榴多多\",\"Grade\":\"0\",\"Price\":\"20\",\"Tradability\":\"2\",\"Max\":\"99\",\"Type\":\"1\",\"Hungry\":\"0\",\"Thirsty\":\"30\",\"Sanitary\":\"0\",\"Spirit\":\"0\",\"Attr\":\"1\",\"Eat\":\"2,3,4,101\"}"},{"sourceId":"180062","id":"lahm-care-180062","name":"仙桃玉米酥","price":0,"maximum":99,"reusable":false,"available":false,"hungry":30,"thirsty":30,"sanitary":0,"spirit":30,"stages":[2,3,4,101],"action":"food","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180062\",\"Name\":\"仙桃玉米酥\",\"Grade\":\"0\",\"Price\":\"0\",\"Tradability\":\"2\",\"Max\":\"99\",\"Type\":\"1\",\"Hungry\":\"30\",\"Thirsty\":\"30\",\"Sanitary\":\"0\",\"Spirit\":\"30\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\"}"},{"sourceId":"180063","id":"lahm-care-180063","name":"石榴甜旋風","price":0,"maximum":99,"reusable":false,"available":false,"hungry":40,"thirsty":40,"sanitary":0,"spirit":40,"stages":[2,3,4,101],"action":"food","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180063\",\"Name\":\"石榴甜旋风\",\"Grade\":\"0\",\"Price\":\"0\",\"Tradability\":\"2\",\"Max\":\"99\",\"Type\":\"1\",\"Hungry\":\"40\",\"Thirsty\":\"40\",\"Sanitary\":\"0\",\"Spirit\":\"40\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\"}"},{"sourceId":"180064","id":"lahm-care-180064","name":"泡泡桃汁浴","price":30,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":30,"spirit":0,"stages":[2,3,4,101],"action":"wash","reason":"","original":"{\"ID\":\"180064\",\"Name\":\"泡泡桃汁浴\",\"Grade\":\"0\",\"Price\":\"30\",\"Tradability\":\"2\",\"Type\":\"1\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"30\",\"Spirit\":\"0\",\"Attr\":\"2\",\"Eat\":\"2,3,4,101\"}"},{"sourceId":"180065","id":"lahm-care-180065","name":"杰克南瓜酥","price":0,"maximum":99,"reusable":false,"available":false,"hungry":40,"thirsty":40,"sanitary":0,"spirit":40,"stages":[2,3,4,101],"action":"food","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180065\",\"Name\":\"杰克南瓜酥\",\"Grade\":\"0\",\"Price\":\"0\",\"Tradability\":\"2\",\"Max\":\"99\",\"Type\":\"1\",\"Hungry\":\"40\",\"Thirsty\":\"40\",\"Sanitary\":\"0\",\"Spirit\":\"40\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\"}"},{"sourceId":"180066","id":"lahm-care-180066","name":"南瓜巫浴液","price":20,"maximum":99,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":40,"spirit":0,"stages":[2,3,4,101],"action":"wash","reason":"","original":"{\"ID\":\"180066\",\"Name\":\"南瓜巫浴液\",\"Grade\":\"0\",\"Price\":\"0\",\"Tradability\":\"2\",\"Max\":\"99\",\"Type\":\"1\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"40\",\"Spirit\":\"0\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\"}"},{"sourceId":"180067","id":"lahm-care-180067","name":"奶油鬼臉匹薩","price":50,"maximum":99,"reusable":false,"available":true,"hungry":30,"thirsty":30,"sanitary":0,"spirit":30,"stages":[2,3,4,101],"action":"food","reason":"","original":"{\"ID\":\"180067\",\"Name\":\"奶油鬼脸匹萨\",\"Grade\":\"0\",\"Price\":\"0\",\"Tradability\":\"2\",\"Max\":\"99\",\"Type\":\"1\",\"Hungry\":\"30\",\"Thirsty\":\"30\",\"Sanitary\":\"0\",\"Spirit\":\"30\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\"}"},{"sourceId":"180068","id":"lahm-care-180068","name":"怪味南瓜汁","price":35,"maximum":99,"reusable":false,"available":true,"hungry":20,"thirsty":20,"sanitary":0,"spirit":20,"stages":[2,3,4,101],"action":"food","reason":"","original":"{\"ID\":\"180068\",\"Name\":\"怪味南瓜汁\",\"Grade\":\"0\",\"Price\":\"0\",\"Tradability\":\"2\",\"Max\":\"99\",\"Type\":\"1\",\"Hungry\":\"20\",\"Thirsty\":\"20\",\"Sanitary\":\"0\",\"Spirit\":\"20\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\"}"},{"sourceId":"180069","id":"lahm-care-180069","name":"百合花浴液","price":15,"maximum":99,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":30,"spirit":0,"stages":[2,3,4,101],"action":"wash","reason":"","original":"{\"ID\":\"180069\",\"Name\":\"百合花浴液\",\"Grade\":\"0\",\"Price\":\"0\",\"Tradability\":\"1\",\"Max\":\"99\",\"Type\":\"1\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"30\",\"Spirit\":\"0\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\"}"},{"sourceId":"180070","id":"lahm-care-180070","name":"雲朵麵包","price":50,"maximum":99,"reusable":false,"available":true,"hungry":30,"thirsty":30,"sanitary":0,"spirit":30,"stages":[2,3,4,101],"action":"food","reason":"","original":"{\"ID\":\"180070\",\"Name\":\"云朵面包\",\"Grade\":\"0\",\"Price\":\"0\",\"Tradability\":\"1\",\"Max\":\"99\",\"Type\":\"1\",\"Hungry\":\"30\",\"Thirsty\":\"30\",\"Sanitary\":\"0\",\"Spirit\":\"30\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\"}"},{"sourceId":"180071","id":"lahm-care-180071","name":"拉姆能量星","price":70,"maximum":99,"reusable":false,"available":true,"hungry":30,"thirsty":30,"sanitary":30,"spirit":30,"stages":[2,3,4,5,101,102],"action":"food","reason":"","original":"{\"ID\":\"180071\",\"Name\":\"拉姆能量星\",\"Grade\":\"0\",\"Price\":\"0\",\"Tradability\":\"3\",\"Type\":\"1\",\"Hungry\":\"30\",\"Thirsty\":\"30\",\"Sanitary\":\"30\",\"Spirit\":\"30\",\"Attr\":\"0\",\"Eat\":\"2,3,4,5,101,102\",\"Max\":\"99\",\"EatType\":\"food\"}"},{"sourceId":"180072","id":"lahm-care-180072","name":"蟲蟲谷特色布丁","price":0,"maximum":99,"reusable":false,"available":false,"hungry":1,"thirsty":1,"sanitary":1,"spirit":1,"stages":[],"action":"drenk","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180072\",\"Name\":\"虫虫谷特色布丁\",\"Grade\":\"0\",\"Price\":\"0\",\"Tradability\":\"3\",\"Type\":\"1\",\"Hungry\":\"1\",\"Thirsty\":\"1\",\"Sanitary\":\"1\",\"Spirit\":\"1\",\"Attr\":\"1\",\"Max\":\"99\",\"EatType\":\"food\"}"},{"sourceId":"180073","id":"lahm-care-180073","name":"優質牛奶","price":0,"maximum":99,"reusable":false,"available":false,"hungry":50,"thirsty":50,"sanitary":0,"spirit":50,"stages":[2,3,4,5,101,102],"action":"drenk","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180073\",\"Name\":\"优质牛奶\",\"Grade\":\"0\",\"Price\":\"0\",\"Tradability\":\"3\",\"Type\":\"1\",\"Hungry\":\"50\",\"Thirsty\":\"50\",\"Sanitary\":\"0\",\"Spirit\":\"50\",\"Attr\":\"1\",\"Eat\":\"2,3,4,5,101,102\",\"Max\":\"99\",\"EatType\":\"drenk\"}"},{"sourceId":"180097","id":"lahm-care-180097","name":"比巴卜泡泡糖","price":50,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":80,"stages":[2,3,4,5,101,102],"action":"food","reason":"","original":"{\"ID\":\"180097\",\"Name\":\"比巴卜泡泡糖\",\"Grade\":\"0\",\"Price\":\"50\",\"Tradability\":\"3\",\"Type\":\"1\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"80\",\"Attr\":\"0\",\"Eat\":\"2,3,4,5,101,102\",\"Max\":\"99999\",\"EatType\":\"gum\"}"},{"sourceId":"180098","id":"lahm-care-180098","name":"熊博士口嚼糖","price":50,"maximum":99999,"reusable":false,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":80,"stages":[2,3,4,5,101,102],"action":"food","reason":"","original":"{\"ID\":\"180098\",\"Name\":\"熊博士口嚼糖\",\"Grade\":\"0\",\"Price\":\"50\",\"Tradability\":\"3\",\"Type\":\"1\",\"Hungry\":\"0\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"80\",\"Attr\":\"0\",\"Eat\":\"2,3,4,5,101,102\",\"Max\":\"99999\",\"EatType\":\"food\"}"},{"sourceId":"180115","id":"lahm-care-180115","name":"健達奇趣蛋","price":100,"maximum":99999,"reusable":false,"available":true,"hungry":40,"thirsty":0,"sanitary":0,"spirit":60,"stages":[2,3,4,5,101,102],"action":"food","reason":"","original":"{\"ID\":\"180115\",\"Name\":\"健达奇趣蛋\",\"Grade\":\"0\",\"Price\":\"100\",\"Tradability\":\"2\",\"Type\":\"1\",\"Hungry\":\"40\",\"Thirsty\":\"0\",\"Sanitary\":\"0\",\"Spirit\":\"60\",\"Attr\":\"0\",\"Eat\":\"2,3,4,5,101,102\",\"Max\":\"99999\",\"EatType\":\"food\"}"},{"sourceId":"180087","id":"lahm-care-180087","name":"奶油棉花糖","price":0,"maximum":99,"reusable":false,"available":false,"hungry":10,"thirsty":10,"sanitary":10,"spirit":10,"stages":[2,3,4,101],"action":"food","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180087\",\"Name\":\"奶油棉花糖\",\"Grade\":\"0\",\"Price\":\"0\",\"Tradability\":\"2\",\"Max\":\"99\",\"Type\":\"1\",\"Hungry\":\"10\",\"Thirsty\":\"10\",\"Sanitary\":\"10\",\"Spirit\":\"10\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\"}"},{"sourceId":"180088","id":"lahm-care-180088","name":"香蕉棉花糖","price":0,"maximum":99,"reusable":false,"available":false,"hungry":10,"thirsty":10,"sanitary":10,"spirit":10,"stages":[2,3,4,101],"action":"food","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180088\",\"Name\":\"香蕉棉花糖\",\"Grade\":\"0\",\"Price\":\"0\",\"Tradability\":\"2\",\"Max\":\"99\",\"Type\":\"1\",\"Hungry\":\"10\",\"Thirsty\":\"10\",\"Sanitary\":\"10\",\"Spirit\":\"10\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\"}"},{"sourceId":"180089","id":"lahm-care-180089","name":"草莓棉花糖","price":0,"maximum":99,"reusable":false,"available":false,"hungry":10,"thirsty":10,"sanitary":10,"spirit":10,"stages":[2,3,4,101],"action":"food","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180089\",\"Name\":\"草莓棉花糖\",\"Grade\":\"0\",\"Price\":\"0\",\"Tradability\":\"2\",\"Max\":\"99\",\"Type\":\"1\",\"Hungry\":\"10\",\"Thirsty\":\"10\",\"Sanitary\":\"10\",\"Spirit\":\"10\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\"}"},{"sourceId":"180092","id":"lahm-care-180092","name":"美味拉姆軟糖","price":0,"maximum":99,"reusable":false,"available":false,"hungry":40,"thirsty":40,"sanitary":40,"spirit":40,"stages":[2,3,4,101],"action":"food","reason":"原版零價資料，非一般販售商品","original":"{\"ID\":\"180092\",\"Name\":\"美味拉姆软糖\",\"Grade\":\"0\",\"Price\":\"0\",\"Tradability\":\"2\",\"Max\":\"99\",\"Type\":\"1\",\"Hungry\":\"40\",\"Thirsty\":\"40\",\"Sanitary\":\"40\",\"Spirit\":\"40\",\"Attr\":\"0\",\"Eat\":\"2,3,4,101\"}"},{"sourceId":"1200006","id":"lahm-care-1200006","name":"向日葵花環","price":800,"maximum":1,"reusable":true,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"outfit","reason":"拉姆裝扮（Owner 2026-12-24）：原版零價、活動送的；這裡在用品店賣，價錢由 Claude 訂。買一次，哪隻拉姆都能穿，再用一次脫下","original":"{\"ID\":\"1200006\",\"Name\":\"向日葵花环\",\"Grade\":\"0\",\"Price\":\"0\",\"Level\":\"2,3,4,101\",\"Layer\":\"45\",\"Tradability\":\"3\"}","outfit":true,"layer":45},{"sourceId":"1200020","id":"lahm-care-1200020","name":"拉姆魔法帽","price":1200,"maximum":1,"reusable":true,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"outfit","reason":"拉姆裝扮（Owner 2026-12-24）：原版零價、活動送的；這裡在用品店賣，價錢由 Claude 訂。買一次，哪隻拉姆都能穿，再用一次脫下","original":"{\"ID\":\"1200020\",\"Name\":\"拉姆魔法帽\",\"Grade\":\"0\",\"Price\":\"0\",\"Level\":\"2,3,4,101\",\"Layer\":\"45\",\"Tradability\":\"2\"}","outfit":true,"layer":45},{"sourceId":"1200033","id":"lahm-care-1200033","name":"粉紅兔兔拉姆裝","price":1500,"maximum":1,"reusable":true,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"outfit","reason":"拉姆裝扮（Owner 2026-12-24）：原版零價、活動送的；這裡在用品店賣，價錢由 Claude 訂。買一次，哪隻拉姆都能穿，再用一次脫下","original":"{\"ID\":\"1200033\",\"Name\":\"粉红兔兔拉姆装\",\"Grade\":\"0\",\"Price\":\"0\",\"Level\":\"2,3,4,101\",\"Layer\":\"45\",\"Tradability\":\"3\"}","outfit":true,"layer":45},{"sourceId":"1200052","id":"lahm-care-1200052","name":"壞壞貓咪裝","price":1500,"maximum":1,"reusable":true,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"outfit","reason":"拉姆裝扮（Owner 2026-12-24）：原版零價、活動送的；這裡在用品店賣，價錢由 Claude 訂。買一次，哪隻拉姆都能穿，再用一次脫下","original":"{\"ID\":\"1200052\",\"Name\":\"坏坏猫咪装\",\"Grade\":\"0\",\"Price\":\"0\",\"Level\":\"2,3,4,101\",\"Layer\":\"45\",\"Tradability\":\"3\"}","outfit":true,"layer":45},{"sourceId":"1200079","id":"lahm-care-1200079","name":"NONO隊服","price":1200,"maximum":1,"reusable":true,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"outfit","reason":"拉姆裝扮（Owner 2026-12-24）：原版零價、活動送的；這裡在用品店賣，價錢由 Claude 訂。買一次，哪隻拉姆都能穿，再用一次脫下","original":"{\"ID\":\"1200079\",\"Name\":\"NONO队服\",\"Grade\":\"0\",\"Price\":\"0\",\"Level\":\"2,3,4,101\",\"Layer\":\"45\",\"Tradability\":\"2\"}","outfit":true,"layer":45},{"sourceId":"1200009","id":"lahm-care-1200009","name":"糖果變身裝","price":2000,"maximum":1,"reusable":true,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"outfit","reason":"拉姆裝扮（Owner 2026-12-24）：原版零價、活動送的；這裡在用品店賣，價錢由 Claude 訂。買一次，哪隻拉姆都能穿，再用一次脫下","original":"{\"ID\":\"1200009\",\"Name\":\"糖果变身装\",\"Grade\":\"0\",\"Price\":\"0\",\"Level\":\"2,3,4,101\",\"Layer\":\"65\",\"Tradability\":\"3\"}","outfit":true,"layer":65},{"sourceId":"1200078","id":"lahm-care-1200078","name":"骰子偽裝服","price":2000,"maximum":1,"reusable":true,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"outfit","reason":"拉姆裝扮（Owner 2026-12-24）：原版零價、活動送的；這裡在用品店賣，價錢由 Claude 訂。買一次，哪隻拉姆都能穿，再用一次脫下","original":"{\"ID\":\"1200078\",\"Name\":\"骰子伪装服\",\"Grade\":\"0\",\"Price\":\"0\",\"Level\":\"2,3,4,101\",\"Layer\":\"65\",\"Tradability\":\"3\"}","outfit":true,"layer":65},{"sourceId":"1200018","id":"lahm-care-1200018","name":"魔法神筆","price":3000,"maximum":1,"reusable":true,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"outfit","reason":"拉姆裝扮（Owner 2026-12-24）：原版零價、活動送的；這裡在用品店賣，價錢由 Claude 訂。買一次，哪隻拉姆都能穿，再用一次脫下","original":"{\"ID\":\"1200018\",\"Name\":\"魔法神笔\",\"Grade\":\"0\",\"Price\":\"0\",\"Level\":\"2,3,4,101\",\"Layer\":\"75\",\"Tradability\":\"2\"}","outfit":true,"layer":75},{"sourceId":"1200026","id":"lahm-care-1200026","name":"Ebook","price":3000,"maximum":1,"reusable":true,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"outfit","reason":"拉姆裝扮（Owner 2026-12-24）：原版零價、活動送的；這裡在用品店賣，價錢由 Claude 訂。買一次，哪隻拉姆都能穿，再用一次脫下","original":"{\"ID\":\"1200026\",\"Name\":\"Ebook\",\"Grade\":\"0\",\"Price\":\"0\",\"Level\":\"2,3,4,101\",\"Layer\":\"75\",\"Tradability\":\"3\"}","outfit":true,"layer":75},{"sourceId":"1200021","id":"lahm-care-1200021","name":"拉姆魔法棒","price":1000,"maximum":1,"reusable":true,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"outfit","reason":"拉姆裝扮（Owner 2026-12-24）：原版零價、活動送的；這裡在用品店賣，價錢由 Claude 訂。買一次，哪隻拉姆都能穿，再用一次脫下","original":"{\"ID\":\"1200021\",\"Name\":\"拉姆魔法棒\",\"Grade\":\"0\",\"Price\":\"0\",\"Level\":\"2,3,4,101\",\"Layer\":\"0\",\"Tradability\":\"2\"}","outfit":true,"layer":0},{"sourceId":"1200024","id":"lahm-care-1200024","name":"拉姆星辰盾","price":1000,"maximum":1,"reusable":true,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"outfit","reason":"拉姆裝扮（Owner 2026-12-24）：原版零價、活動送的；這裡在用品店賣，價錢由 Claude 訂。買一次，哪隻拉姆都能穿，再用一次脫下","original":"{\"ID\":\"1200024\",\"Name\":\"拉姆星辰盾\",\"Grade\":\"0\",\"Price\":\"0\",\"Level\":\"3,4\",\"Layer\":\"0\",\"Tradability\":\"3\"}","outfit":true,"layer":0},{"sourceId":"1200036","id":"lahm-care-1200036","name":"拉姆火虎頭冠","price":1800,"maximum":1,"reusable":true,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"outfit","reason":"拉姆裝扮（Owner 2026-12-24）：原版零價、活動送的；這裡在用品店賣，價錢由 Claude 訂。買一次，哪隻拉姆都能穿，再用一次脫下","original":"{\"ID\":\"1200036\",\"Name\":\"拉姆火虎头冠\",\"Grade\":\"0\",\"Price\":\"0\",\"Level\":\"2,3,4,101\",\"Layer\":\"0\",\"Tradability\":\"3\"}","outfit":true,"layer":0},{"sourceId":"1200040","id":"lahm-care-1200040","name":"拉姆天使裝","price":2500,"maximum":1,"reusable":true,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"outfit","reason":"拉姆裝扮（Owner 2026-12-24）：原版零價、活動送的；這裡在用品店賣，價錢由 Claude 訂。買一次，哪隻拉姆都能穿，再用一次脫下","original":"{\"ID\":\"1200040\",\"Name\":\"拉姆天使装\",\"Grade\":\"0\",\"Price\":\"0\",\"Level\":\"2,3,4,101\",\"Layer\":\"0\",\"Tradability\":\"3\"}","outfit":true,"layer":0},{"sourceId":"1200047","id":"lahm-care-1200047","name":"大自然金牌","price":1500,"maximum":1,"reusable":true,"available":true,"hungry":0,"thirsty":0,"sanitary":0,"spirit":0,"stages":[2,3,4,101],"action":"outfit","reason":"拉姆裝扮（Owner 2026-12-24）：原版零價、活動送的；這裡在用品店賣，價錢由 Claude 訂。買一次，哪隻拉姆都能穿，再用一次脫下","original":"{\"ID\":\"1200047\",\"Name\":\"大自然金牌\",\"Grade\":\"0\",\"Price\":\"0\",\"Level\":\"2,3,4,101\",\"Layer\":\"0\",\"Tradability\":\"3\"}","outfit":true,"layer":0}];
// Not for sale, and still to be used by whoever has them: the dumplings of the dumpling game.
// Not for sale and still to be used: the dumplings of the dumpling game and what the baking oven makes.
const EARNED_CARE=new Set(['180042','180065','180063','180016','180043','180044','180045']);
// The baking oven (the original's module/external/Bake.swf; Docs/MiniGames/BakeOven.md). Three ingredients and a fire:
// 1 frozen, 2 medium, 3 high (Bake_Food.as choiseHandler, and the Lahm recipe book's own words). The recipes are those of the
// book whose ingredients this game has; the order the ingredients go in does not matter.
// 摘果實: what a game costs, how many good fruit make one edible berry, the most berries of one game, and the most fruit a game can claim.
const FRUIT_GAME=Object.freeze({price:50,each:3,most:8,picked:60});
// 冰淇淋小屋 (Owner, 2026-12-27): free to play, as often as one likes; the takings of a game, one bean each, the most a game can claim.
const ICE_CREAM_GAME=Object.freeze({rate:1,most:2000});
const BAKE_INGREDIENTS=Object.freeze(['flour','duck-egg','fresh-egg','pumpkin','apple','strawberry','pomegranate','carrot','cabbage','corn','momo-bean','potato','cucumber','qq-sesame','cherry-tomato','seven-color-flower','crayfish','wave-vegetable','grape','eggplant','watermelon','peach','coconut','banana','morning-glory','pulan-flower','kalan-flower','cotton-candy','magic-candy-bean','raw-milk','wild-mushroom','glutinous-rice','red-date','edible-berry']);
const BAKE_RECIPES=Object.freeze([
  ['180065',2,['flour','flour','pumpkin']],['180063',2,['pomegranate','strawberry','pumpkin']],['180016',2,['duck-egg','flour','flour']],
  ['180043',2,['flour','duck-egg','apple']],['180044',2,['flour','duck-egg','strawberry']],['180045',2,['flour','duck-egg','duck-egg']],
  ['180061',1,['pomegranate','pomegranate','pomegranate']],['180053',1,['apple','apple','apple']],['180021',1,['carrot','carrot','carrot']],
  ['180062',2,['peach','flour','corn']],['180057',1,['coconut','coconut','coconut']],['180048',1,['watermelon','watermelon','watermelon']],['180054',2,['pulan-flower','kalan-flower','morning-glory']],['180089',1,['strawberry','cotton-candy','cotton-candy']],['180088',1,['banana','cotton-candy','cotton-candy']],['180087',1,['cotton-candy','cotton-candy','cotton-candy']],['180092',1,['magic-candy-bean','magic-candy-bean','magic-candy-bean']],
  ['180073',2,['raw-milk','apple','apple']],
  ['180015',3,['cabbage','wild-mushroom','corn']],['180041',3,['glutinous-rice','pumpkin','red-date']],['180046',3,['red-date','eggplant','momo-bean']],['180025',2,['duck-egg','edible-berry','edible-berry']],['180059',3,['coconut','coconut','glutinous-rice']]
].map(([item,fire,parts])=>Object.freeze({item,fire,parts:Object.freeze(parts),key:[...parts].sort().join('+')})));
// Whatever the oven makes can be used, and the three cotton candies of the cotton candy game: none of them is sold.
for(const made of [...BAKE_RECIPES.map(r=>r.item),'180087','180088','180089'])EARNED_CARE.add(made);
for(const item of CARE_ITEMS){ITEM_IDS.add(item.id);SHOP_OFFERS['shop-'+item.id]={itemId:item.id,coinPrice:item.price,quantity:1,available:item.available,care:true,maximum:item.maximum};}
// The hut's other rooms and its furniture (Owner, 2026-12-24), at the original's prices in beans (goods.json; the same list
// as Assets/Resources/OriginalRestaurantUI/Owner/HutItems.json, kept in step by a test). They are bought like anything else
// and held in the bag as hut-<id>; a room is owned once. Which room is lived in and where the furniture stands is the
// player's own to arrange (profile.hut), checked against what they own whenever it is saved.
const HUT_ROOMS=Object.freeze({"160031":3500,"160039":2800,"160078":3500,"160242":2800,"160038":3000,"160055":3400,"160081":3400,"160113":3600,"160128":3500,"160167":2800,"160174":2800,"160193":3000,"160205":2800,"160213":2800,"160250":4800,"160271":4200,"160343":4000,"160386":5000,"160427":5200,"160539":7000}),HUT_FURNITURE=Object.freeze({"160001":550,"160002":200,"160003":900,"160004":800,"160005":800,"160006":700,"160007":350,"160008":850,"160009":750,"160010":2000,"160012":750,"160013":2500,"160014":1600,"160015":950,"160016":1000,"160017":950,"160018":300,"160020":850,"160022":650,"160026":850,"160032":1200,"160033":1800,"160036":900,"160037":2200,"160011":800,"160021":800,"160023":650,"160024":700,"160025":800,"160027":1000,"160028":800,"160029":1500,"160034":1000,"160035":1600,"160042":300,"160043":1700,"160056":1200,"160057":350,"160058":1400,"160059":1600,"160060":500,"160061":450,"160066":900,"160067":1100,"160068":900,"160069":1900,"160070":300,"160071":1700,"160072":800,"160073":700,"160074":1200,"160075":1800,"160076":2300,"160077":800,"160080":50,"160082":1800,"160083":1800,"160084":3800,"160085":1400,"160086":1800,"160087":1200,"160088":3000,"160089":4400,"160090":1800,"160091":1600,"160092":1900,"160093":50,"160114":300,"160115":1200,"160116":800,"160117":400,"160118":700,"160119":1800,"160120":1400,"160121":600,"160122":1500,"160123":1200,"160124":1600,"160125":1500,"160126":1700,"160129":1800,"160130":1200,"160131":1500,"160132":850,"160133":850,"160134":850,"160135":400,"160136":900,"160137":1500,"160138":1100,"160139":1400,"160140":1650,"160149":300,"160150":500,"160151":1200,"160152":1300,"160154":1600,"160155":800,"160156":200,"160157":400,"160158":1000,"160159":1400,"160160":600,"160161":600,"160162":700,"160163":1500,"160164":1700,"160165":200,"160166":800,"160175":800,"160176":600,"160177":1000,"160178":1200,"160179":500,"160180":1500,"160186":1400,"160187":800,"160188":1000,"160189":400,"160190":1200,"160194":1000,"160195":1400,"160196":800,"160197":1200,"160198":800,"160202":1000,"160204":1200,"160206":800,"160207":600,"160208":800,"160209":500,"160210":1200,"160214":800,"160215":300,"160216":600,"160217":300,"160218":1000,"160219":800,"160220":800,"160221":600,"160222":400,"160223":450,"160224":700,"160225":1000,"160226":400,"160227":400,"160229":1100,"160230":900,"160231":700,"160232":600,"160233":900,"160234":800,"160235":800,"160236":2000,"160237":800,"160238":900,"160239":600,"160240":700,"160241":80,"160244":80,"160245":80,"160246":700,"160247":1000,"160251":700,"160252":1500,"160253":700,"160254":1200,"160255":450,"160256":300,"160257":700,"160258":500,"160259":600,"160260":500,"160261":1500,"160262":600,"160263":1500,"160264":2000,"160265":400,"160272":400,"160273":400,"160274":800,"160275":400,"160276":200,"160277":300,"160278":500,"160279":1500,"160280":800,"160281":1500,"160282":1000,"160283":1000,"160284":1300,"160285":1000,"160286":1000,"160287":300,"160288":300,"160289":300,"160303":300,"160304":300,"160305":300,"160306":300,"160307":300,"160344":600,"160345":500,"160346":700,"160347":300,"160348":1500,"160349":1200,"160350":800,"160351":1100,"160352":500,"160353":600,"160354":600,"160355":600,"160356":600,"160357":400,"160358":600,"160359":700,"160360":800,"160361":400,"160362":1200,"160363":800,"160387":400,"160388":400,"160389":400}),HUT_FIRST_ROOM='160030',HUT_PLACED_LIMIT=40;
for(const [id,price] of Object.entries({...HUT_ROOMS,...HUT_FURNITURE})){ITEM_IDS.add('hut-'+id);SHOP_OFFERS['shop-hut-'+id]={itemId:'hut-'+id,coinPrice:price,quantity:1,available:true,hut:true,maximum:id in HUT_ROOMS?1:20};}
// The Mole's suits (Owner 12-26, four to try): the original's suit table, bought whole at the sum of its pieces' prices
// (Assets/Resources/OwnerNext/Suits.json, kept in step by a test), held in the bag as suit-<id>, once. profile.moleSuit is the
// one worn, or empty; it must be one the player owns.
const MOLE_SUITS=Object.freeze({"12191":4400,"12050":2800,"12251":2550,"12052":950,"12269":2600,"12283":2400,"12083":230000,"12094":3600,"12421":3500,"12417":3500,"12513":2450,"12518":1800,"13492":3000,"13528":10800,"13531":10800,"13610":8800,"13613":3600,"13629":8000,"13632":5400,"13655":6600,"13657":6600,"13678":8364,"13681":6676,"14045":5600,"14074":6000,"14078":6600,"14270":5900,"14266":5900,"14713":6700,"14717":6700,"12148":1500,"12740":3100,"12058":3200,"12057":3800,"12061":3800,"12060":4600,"12151":3200,"12366":3100,"13311":3800,"12065":1550,"12100":2500,"12130":2500,"12760":2500,"13447":3000,"13464":9000,"13461":9000,"13441":4800,"12154":2500,"12155":2500,"12436":1850,"12287":2400,"12296":1900,"12294":2350,"12291":1800,"12290":2500,"12111":900,"12346":600,"12388":4250,"12392":3800,"13176":3300,"13173":3200,"12400":2275,"12440":3300,"13033":2400,"13028":3300,"13031":3300,"13138":3900,"13340":3000,"13342":4500,"13431":2500,"13419":2700,"13414":3800,"13429":2500,"13426":3100,"13423":3100,"13070":2900,"13074":3100,"13066":3200,"12461":3200,"12457":3800,"12484":2350,"12225":2650,"12545":3200,"12548":3200,"13195":3800,"13266":900,"13203":3875,"13304":3300,"13305":3100,"13357":3100,"12599":2600,"12617":2500,"12810":450,"12849":2500,"12856":3100,"12853":3100,"12883":1500,"12879":3100,"12914":3100,"12912":3300,"12958":3100,"12951":3300,"12947":3300,"13006":3300,"13004":3300,"13062":3100,"13059":3100,"13114":3100,"13117":3100,"13236":3100,"13239":3100,"13080":2200,"12551":3100,"12553":3100,"12555":3100,"12566":3100,"12568":3100,"12570":3100,"12622":3100,"12624":3100,"12626":3100,"12717":3100,"12719":3100,"12721":3100,"13499":10800,"13502":10800,"13473":4600,"12639":2500,"13480":3200,"13517":3900,"13521":900,"13541":3800,"13551":3400,"13566":600,"13571":3100,"13584":5600,"13554":5400,"13558":5400,"13616":5400,"13620":6000,"13637":2000,"13651":3800,"13658":4700,"13663":3200,"13685":4276,"13688":6152,"13692":6236,"13715":2500,"13743":8400,"13737":9600,"13757":3200,"13773":7800,"13770":7900,"13862":4600,"13866":3700,"13902":4900,"13906":3200,"13933":4600,"13937":4700,"13963":4475,"13985":5750,"14008":5600,"14012":5950,"14042":5000,"14115":5800,"14153":5800,"14157":5800,"14195":5800,"14199":5800,"14227":3800,"14225":2500,"14293":5500,"14289":5700,"14312":3800,"14339":3800,"14316":3800,"14321":3800,"14325":3800,"14357":3800,"14361":3800,"14364":3200,"14343":3800,"14368":3800,"14429":3650,"14433":3550,"14436":3800,"14410":3800,"14448":3800,"14451":3100,"14473":5275,"14478":3875,"14506":4575,"14530":3800,"14707":3800,"14799":2500,"14816":4000,"14820":4000,"14828":4600,"14832":4600,"14840":3800,"14844":3800,"14848":3800,"14868":3800,"14872":3800,"14879":600,"14880":600,"14876":3800,"14882":3200,"14885":3200,"14888":3200,"14891":3200,"14895":3800,"14898":2500,"14900":3100,"14906":3800,"14903":3100,"14917":3800,"14936":3800,"14941":3800,"14945":3800,"14953":3800,"14957":3800,"14961":3800,"14965":3800,"14969":3800,"14976":4100,"14974":3300,"14990":3800,"15016":3800,"15020":3200,"15023":3800,"15032":4000,"15035":3800,"15048":3200,"15050":600,"15056":3800,"15060":3800,"15064":3800,"15068":3800,"15086":4200,"15099":4200,"15104":3800,"15090":3800,"15117":3800,"15121":4000,"15125":4000,"15129":3900,"15140":3300,"15143":3300,"15148":3200,"15145":3200,"15151":2500,"15152":2900,"15156":3800,"15166":5600,"15172":3300,"15175":3650,"15178":3200,"15181":3775,"15185":4000,"15190":4000,"15193":3100,"15205":4575,"15209":4000,"15212":3800,"15220":3200,"15224":4300,"15227":4600,"15233":4800,"15237":3200,"15240":4200,"15245":4000,"15248":3100,"15251":4200,"15255":3500,"15260":3800,"15264":3800,"15268":3100,"15272":4000,"15279":4000,"15275":3100,"15281":600,"15289":4200,"15293":4200,"15296":3800,"15300":4000,"15304":3800,"15307":600,"15319":4000,"15323":3650,"15327":4000,"15332":3100,"15334":3800,"15338":3100,"15341":3800,"15350":3200,"15354":4000,"15357":4000,"15362":3300,"15364":3800,"15373":1600,"15377":3200,"15378":2200,"15396":3200,"15399":3200,"15402":3200,"15405":3200,"15408":3200,"15411":3200,"15414":3200,"15419":3200,"15422":3200,"15426":3875,"15429":3200,"15443":3200,"15446":3200,"15449":3800,"15453":3800,"15457":3800,"15461":3200,"15467":3200,"15471":3800,"15475":3800,"15483":3800,"15487":3800,"15496":3550,"15574":3200,"15577":4800,"15590":4000,"15595":3875,"15598":4200,"15602":3200,"15610":3200,"15606":4600,"15614":4600,"15621":4000,"15634":3800,"15628":3800,"15638":3800,"15642":3800,"15646":4200,"15651":4650,"12222":3450,"15658":3650,"15662":4200,"15669":4800,"15674":3800,"15678":4000,"15682":3800,"15687":3200,"15690":3200,"15693":3800,"15719":3650,"15698":2500,"15701":2500,"15704":3200,"15707":4000,"15711":3200,"15714":4200,"15723":4200,"15727":3200,"15730":3500,"15735":3650,"15750":900,"15746":4250,"15756":3650,"15759":2500,"15777":4200,"15781":3800,"15786":3800,"15790":4200,"15794":3800,"15798":6300,"15804":2500,"15806":3200,"15811":4200,"15821":5000,"15827":3300,"15830":3800,"15834":5275,"15844":3800,"15848":2500,"15850":2500,"15852":2500,"15863":4450,"15879":4200,"15883":4200,"15888":2500,"15898":3800,"15902":3800,"15906":3875,"15910":4000,"15916":3200,"15919":3200,"15922":3200,"15925":3200,"15928":3800,"15931":3800,"15936":3200,"15939":2500,"15941":3200,"15944":3200,"15947":3200,"15950":3200,"15953":3200,"15957":4600,"15963":4800,"15968":4800,"15972":3800,"15976":4000,"15980":4000,"15984":4600,"15989":3200,"15993":4675,"15997":4200});
for(const [id,price] of Object.entries(MOLE_SUITS)){ITEM_IDS.add('suit-'+id);SHOP_OFFERS['shop-suit-'+id]={itemId:'suit-'+id,coinPrice:price,quantity:1,available:true,suit:true,maximum:1};}
function validSuit(p){return p.moleSuit===''||Object.prototype.hasOwnProperty.call(MOLE_SUITS,p.moleSuit)&&((p.itemInventory.find(i=>i.itemId==='suit-'+p.moleSuit)||{}).quantity||0)>=1;}
// The Mole's clothes by the piece (Owner 2026-12-27: 「照原版做服裝店分件賣、包包分部位穿」): every piece of the suits and the
// original's single pieces, [price, place on the body] (Assets/Resources/OwnerNext/Clothes.json, kept in step by a test), held
// in the bag as cloth-<id>, once. A suit owned whole (suit-<id>) owns its pieces. profile.moleClothes is what is worn, the ids
// joined by commas, one to a place on the body, all owned; empty for none.
const MOLE_CLOTHES=Object.freeze({"12003":[400,5],"12006":[300,5],"12009":[800,5],"12012":[400,5],"12017":[350,5],"12018":[300,5],"12021":[300,5],"12031":[500,5],"12036":[500,5],"12041":[360,5],"12044":[400,5],"12051":[500,5],"12053":[250,5],"12059":[700,5],"12062":[700,5],"12072":[400,5],"12084":[50000,5],"12088":[800,5],"12095":[1000,5],"12098":[800,5],"12152":[700,5],"12181":[650,5],"12307":[700,5],"12374":[600,5],"12390":[700,5],"12394":[700,5],"12419":[700,5],"12423":[700,5],"12428":[600,5],"12431":[600,5],"12458":[700,5],"12462":[700,5],"12470":[650,5],"12495":[500,5],"12523":[500,5],"12546":[700,5],"12549":[700,5],"12578":[600,5],"12582":[600,5],"12592":[560,5],"12600":[500,5],"12768":[500,5],"12774":[500,5],"12864":[600,5],"12868":[500,5],"12881":[500,5],"12952":[600,5],"12966":[600,5],"12969":[600,5],"12977":[500,5],"13019":[700,5],"13067":[500,5],"13085":[600,5],"13091":[600,5],"13094":[600,5],"13097":[600,5],"13140":[600,5],"13147":[500,5],"13151":[500,5],"13180":[400,5],"13183":[500,5],"13189":[500,5],"13196":[700,5],"13205":[700,5],"13270":[500,5],"13274":[500,5],"13280":[600,5],"13299":[700,5],"13312":[700,5],"13316":[500,5],"13323":[500,5],"13343":[1000,5],"13443":[800,5],"13475":[700,5],"13481":[700,5],"13542":[700,5],"13552":[1000,5],"13555":[1000,5],"13559":[1000,5],"13576":[700,5],"13579":[800,5],"13617":[1200,5],"13621":[1800,5],"13630":[1600,5],"13652":[700,5],"13661":[900,5],"13664":[700,5],"13679":[1988,5],"13703":[2000,5],"13708":[2000,5],"13731":[1000,5],"13734":[3600,5],"13738":[1300,5],"13744":[1500,5],"13758":[700,5],"13763":[1200,5],"13767":[1800,5],"13771":[900,5],"13774":[800,5],"13803":[500,5],"13806":[500,5],"13856":[800,5],"13859":[800,5],"13863":[800,5],"13867":[800,5],"13895":[800,5],"13899":[800,5],"13903":[800,5],"13907":[800,5],"13928":[800,5],"13934":[800,5],"13938":[800,5],"13965":[700,5],"13973":[800,5],"13977":[800,5],"13986":[800,5],"14002":[800,5],"14005":[800,5],"14010":[600,5],"14014":[800,5],"14036":[800,5],"14040":[800,5],"14046":[800,5],"14067":[800,5],"14071":[800,5],"14079":[1000,5],"14113":[800,5],"14116":[800,5],"14146":[800,5],"14150":[800,5],"14154":[800,5],"14158":[800,5],"14189":[800,5],"14193":[800,5],"14196":[800,5],"14200":[800,5],"14221":[800,5],"14228":[700,5],"14262":[1000,5],"14271":[1000,5],"14294":[800,5],"14298":[800,5],"14314":[700,5],"14318":[700,5],"14322":[700,5],"14326":[700,5],"14340":[700,5],"14344":[700,5],"14358":[700,5],"14362":[700,5],"14366":[700,5],"14370":[700,5],"14379":[1000,5],"14382":[1000,5],"14412":[700,5],"14430":[700,5],"14438":[700,5],"14449":[700,5],"14475":[700,5],"14479":[700,5],"14525":[1000,5],"14532":[700,5],"14709":[700,5],"14715":[1500,5],"14719":[1500,5],"14722":[1500,5],"14725":[1500,5],"14747":[1000,5],"14754":[1500,5],"14783":[1500,5],"14817":[700,5],"14821":[700,5],"14829":[700,5],"14833":[700,5],"14841":[700,5],"14845":[700,5],"14849":[700,5],"14869":[700,5],"14873":[700,5],"14877":[700,5],"14883":[700,5],"14886":[700,5],"14889":[700,5],"14892":[700,5],"14896":[700,5],"14908":[700,5],"14933":[700,5],"14937":[700,5],"14942":[700,5],"14946":[700,5],"14954":[700,5],"14958":[700,5],"14962":[700,5],"14966":[700,5],"14970":[700,5],"14991":[700,5],"15017":[700,5],"15021":[700,5],"15024":[700,5],"15033":[700,5],"15036":[700,5],"15049":[700,5],"15057":[700,5],"15061":[700,5],"15065":[700,5],"15069":[700,5],"15087":[700,5],"15091":[700,5],"15100":[700,5],"15105":[700,5],"15118":[700,5],"15122":[700,5],"15126":[700,5],"15146":[700,5],"15149":[700,5],"15153":[700,5],"15157":[700,5],"15167":[700,5],"15176":[700,5],"15179":[700,5],"15183":[700,5],"15186":[700,5],"15191":[700,5],"15210":[700,5],"15213":[700,5],"15221":[700,5],"15229":[700,5],"15235":[700,5],"15238":[700,5],"15242":[700,5],"15246":[700,5],"15252":[700,5],"15261":[700,5],"15265":[700,5],"15273":[700,5],"15280":[700,5],"15290":[700,5],"15294":[700,5],"15297":[700,5],"15301":[700,5],"15305":[700,5],"15320":[700,5],"15324":[700,5],"15328":[700,5],"15335":[700,5],"15342":[700,5],"15351":[700,5],"15355":[700,5],"15359":[700,5],"15365":[700,5],"15376":[700,5],"15397":[700,5],"15400":[700,5],"15403":[700,5],"15406":[700,5],"15409":[700,5],"15412":[700,5],"15415":[700,5],"15420":[700,5],"15423":[700,5],"15427":[700,5],"15430":[700,5],"15444":[700,5],"15447":[700,5],"15450":[700,5],"15454":[700,5],"15458":[700,5],"15462":[700,5],"15468":[700,5],"15472":[700,5],"15476":[700,5],"15484":[700,5],"15488":[700,5],"15575":[700,5],"15578":[700,5],"15591":[700,5],"15596":[700,5],"15599":[700,5],"15603":[700,5],"15607":[700,5],"15611":[700,5],"15615":[700,5],"15622":[700,5],"15630":[700,5],"15636":[700,5],"15640":[700,5],"15644":[700,5],"15648":[700,5],"15652":[700,5],"15655":[700,5],"15659":[700,5],"15663":[700,5],"15671":[700,5],"15676":[700,5],"15679":[700,5],"15684":[700,5],"15688":[700,5],"15691":[700,5],"15695":[700,5],"15705":[700,5],"15708":[700,5],"15712":[700,5],"15715":[700,5],"15720":[700,5],"15725":[700,5],"15728":[700,5],"15736":[700,5],"15747":[700,5],"15757":[700,5],"15779":[700,5],"15783":[700,5],"15787":[700,5],"15792":[700,5],"15796":[700,5],"15800":[700,5],"15807":[700,5],"15812":[700,5],"15822":[700,5],"15831":[700,5],"15838":[700,5],"15845":[700,5],"15864":[700,5],"15880":[700,5],"15884":[700,5],"15899":[700,5],"15903":[700,5],"15907":[700,5],"15911":[700,5],"15917":[700,5],"15920":[700,5],"15923":[700,5],"15926":[700,5],"15929":[700,5],"15932":[700,5],"15937":[700,5],"15942":[700,5],"15945":[700,5],"15948":[700,5],"15951":[700,5],"15954":[700,5],"15958":[700,5],"15964":[700,5],"15969":[700,5],"15973":[700,5],"15977":[700,5],"15981":[700,5],"15985":[700,5],"15990":[700,5],"15994":[700,5],"15998":[700,5],"14009":[1000,10],"14155":[1000,10],"14159":[1000,10],"14267":[1200,10],"14291":[1200,10],"14801":[1000,10],"14977":[1000,10],"15088":[1000,10],"15101":[1000,10],"15169":[1000,10],"15223":[1000,10],"15232":[1000,10],"15241":[1000,10],"15253":[1000,10],"15256":[1000,10],"15288":[1000,10],"15292":[1000,10],"15580":[1000,10],"15600":[1000,10],"15647":[1000,10],"15653":[1000,10],"15661":[1000,10],"15672":[1000,10],"15716":[1000,10],"15724":[1000,10],"15732":[1000,10],"15778":[1000,10],"15791":[1000,10],"15813":[1000,10],"15824":[1000,10],"15881":[1000,10],"15885":[1000,10],"15965":[1000,10],"15970":[1000,10],"15999":[1000,10],"12001":[800,15],"12005":[750,15],"12008":[1500,15],"12011":[1500,15],"12015":[700,15],"12016":[800,15],"12020":[750,15],"12028":[2000,15],"12030":[2000,15],"12033":[2000,15],"12040":[750,15],"12043":[900,15],"12050":[1500,15],"12052":[700,15],"12055":[50,15],"12058":[1600,15],"12061":[1600,15],"12065":[650,15],"12068":[950,15],"12071":[850,15],"12083":[100000,15],"12094":[1400,15],"12097":[2000,15],"12100":[1600,15],"12115":[999999,15],"12117":[3200,15],"12119":[1400,15],"12120":[1400,15],"12124":[700,15],"12128":[1800,15],"12130":[1600,15],"12133":[1200,15],"12142":[999999,15],"12144":[999999,15],"12146":[999999,15],"12151":[1600,15],"12154":[1600,15],"12155":[1600,15],"12164":[2250,15],"12174":[999999,15],"12175":[999999,15],"12180":[2100,15],"12183":[1800,15],"12191":[2600,15],"12197":[2000,15],"12199":[2500,15],"12210":[1200,15],"12213":[1200,15],"12222":[1400,15],"12225":[1400,15],"12231":[1600,15],"12251":[1450,15],"12260":[1800,15],"12265":[1400,15],"12269":[1600,15],"12271":[1500,15],"12283":[1800,15],"12287":[1450,15],"12290":[1600,15],"12291":[1400,15],"12294":[1350,15],"12296":[1350,15],"12304":[1600,15],"12306":[1400,15],"12366":[1600,15],"12371":[1400,15],"12373":[1400,15],"12388":[1600,15],"12392":[1600,15],"12400":[1600,15],"12417":[1400,15],"12421":[1400,15],"12426":[1100,15],"12430":[1300,15],"12436":[1000,15],"12440":[1600,15],"12457":[1600,15],"12461":[1600,15],"12469":[1100,15],"12484":[1100,15],"12513":[1300,15],"12517":[1200,15],"12521":[1100,15],"12545":[1600,15],"12548":[1600,15],"12551":[1600,15],"12553":[1600,15],"12555":[1600,15],"12566":[1600,15],"12568":[1600,15],"12570":[1600,15],"12576":[1500,15],"12580":[1500,15],"12586":[1500,15],"12589":[1000,15],"12590":[1000,15],"12599":[1600,15],"12617":[1600,15],"12622":[1600,15],"12624":[1600,15],"12626":[1600,15],"12639":[1600,15],"12655":[900,15],"12658":[1200,15],"12717":[1600,15],"12719":[1600,15],"12721":[1600,15],"12740":[1600,15],"12760":[1600,15],"12763":[1300,15],"12767":[1500,15],"12773":[1300,15],"12849":[1600,15],"12853":[1600,15],"12856":[1600,15],"12863":[1300,15],"12867":[1400,15],"12871":[1100,15],"12879":[1400,15],"12883":[1000,15],"12912":[1600,15],"12914":[1600,15],"12947":[1400,15],"12951":[1300,15],"12958":[1600,15],"12965":[1400,15],"12968":[1400,15],"12976":[1400,15],"13004":[1600,15],"13006":[1600,15],"13013":[1500,15],"13018":[1400,15],"13028":[1800,15],"13031":[2000,15],"13059":[1600,15],"13062":[1600,15],"13066":[1400,15],"13070":[1600,15],"13074":[1500,15],"13080":[1600,15],"13084":[1500,15],"13088":[1200,15],"13093":[1200,15],"13114":[1600,15],"13117":[1600,15],"13138":[1600,15],"13150":[1100,15],"13173":[1400,15],"13176":[1600,15],"13179":[1300,15],"13182":[1400,15],"13195":[1600,15],"13203":[1600,15],"13236":[1600,15],"13239":[1600,15],"13269":[1500,15],"13273":[1600,15],"13284":[1800,15],"13298":[1500,15],"13304":[1600,15],"13305":[1600,15],"13311":[1600,15],"13315":[1500,15],"13340":[1800,15],"13342":[2000,15],"13357":[1600,15],"13405":[1000,15],"13408":[1200,15],"13414":[1400,15],"13419":[1600,15],"13423":[1600,15],"13426":[1600,15],"13429":[1600,15],"13431":[1600,15],"13436":[1300,15],"13439":[1300,15],"13441":[1700,15],"13461":[4000,15],"13464":[4000,15],"13473":[1600,15],"13478":[1800,15],"13480":[1600,15],"13499":[4800,15],"13502":[4800,15],"13513":[1300,15],"13515":[1300,15],"13517":[1600,15],"13528":[4800,15],"13531":[4800,15],"13541":[1600,15],"13545":[3500,15],"13547":[1400,15],"13554":[2200,15],"13558":[2200,15],"13571":[1600,15],"13575":[1400,15],"13578":[1500,15],"13584":[1800,15],"13610":[4000,15],"13613":[1600,15],"13616":[1000,15],"13620":[800,15],"13629":[4000,15],"13632":[3000,15],"13637":[1000,15],"13651":[1600,15],"13655":[4000,15],"13657":[4000,15],"13663":[1600,15],"13678":[4288,15],"13681":[4588,15],"13685":[2388,15],"13688":[1888,15],"13692":[2088,15],"13702":[4000,15],"13707":[4000,15],"13715":[1600,15],"13730":[3200,15],"13733":[6000,15],"13737":[3500,15],"13743":[3000,15],"13757":[1600,15],"13762":[3500,15],"13766":[3500,15],"13770":[3000,15],"13773":[3500,15],"13802":[1200,15],"13805":[1200,15],"13855":[2500,15],"13858":[2500,15],"13862":[2500,15],"13866":[1400,15],"13894":[2500,15],"13898":[2500,15],"13902":[2500,15],"13906":[1400,15],"13927":[2500,15],"13930":[2500,15],"13933":[2500,15],"13937":[2500,15],"13963":[1600,15],"13972":[2200,15],"13976":[2000,15],"13985":[800,15],"14000":[2500,15],"14004":[2800,15],"14008":[2800,15],"14012":[2800,15],"14035":[2500,15],"14039":[2500,15],"14042":[2800,15],"14045":[2800,15],"14066":[2500,15],"14070":[2500,15],"14074":[2800,15],"14078":[2800,15],"14112":[2500,15],"14115":[2800,15],"14145":[2500,15],"14149":[2500,15],"14153":[2800,15],"14157":[2800,15],"14188":[2500,15],"14192":[2500,15],"14195":[2800,15],"14199":[2800,15],"14220":[2500,15],"14223":[2500,15],"14225":[1600,15],"14227":[1600,15],"14261":[2500,15],"14264":[2500,15],"14266":[2500,15],"14270":[2500,15],"14286":[2500,15],"14289":[2500,15],"14293":[2500,15],"14297":[2500,15],"14312":[1600,15],"14316":[1600,15],"14321":[1600,15],"14325":[1600,15],"14339":[1600,15],"14343":[1600,15],"14357":[1600,15],"14361":[1600,15],"14364":[1600,15],"14368":[1600,15],"14378":[2000,15],"14381":[2000,15],"14410":[1600,15],"14429":[1600,15],"14433":[1600,15],"14436":[1600,15],"14448":[1600,15],"14451":[1600,15],"14473":[1600,15],"14478":[1600,15],"14506":[1600,15],"14524":[2000,15],"14528":[1000,15],"14530":[1600,15],"14707":[1600,15],"14713":[2500,15],"14717":[2500,15],"14721":[2500,15],"14724":[2500,15],"14745":[2500,15],"14753":[2500,15],"14782":[2500,15],"14816":[1600,15],"14820":[1600,15],"14828":[1600,15],"14832":[1600,15],"14840":[1600,15],"14844":[1600,15],"14848":[1600,15],"14868":[1600,15],"14872":[1600,15],"14876":[1600,15],"14882":[1600,15],"14885":[1600,15],"14888":[1600,15],"14891":[1600,15],"14895":[1600,15],"14898":[1600,15],"14900":[1600,15],"14903":[1600,15],"14906":[1600,15],"14917":[1600,15],"14936":[1600,15],"14941":[1600,15],"14945":[1600,15],"14953":[1600,15],"14957":[1600,15],"14961":[1600,15],"14965":[1600,15],"14969":[1600,15],"14974":[1600,15],"14976":[1600,15],"14990":[1600,15],"15016":[1600,15],"15020":[1600,15],"15023":[1600,15],"15032":[1600,15],"15035":[1600,15],"15048":[1600,15],"15056":[1600,15],"15060":[1600,15],"15064":[1600,15],"15068":[1600,15],"15086":[1600,15],"15090":[1600,15],"15099":[1600,15],"15104":[1600,15],"15117":[1600,15],"15121":[1600,15],"15125":[1600,15],"15129":[1600,15],"15140":[1600,15],"15143":[1600,15],"15145":[1600,15],"15148":[1600,15],"15151":[1600,15],"15152":[1600,15],"15156":[1600,15],"15166":[1600,15],"15172":[1600,15],"15175":[1600,15],"15178":[1600,15],"15181":[1600,15],"15185":[1600,15],"15190":[1600,15],"15193":[1600,15],"15205":[1600,15],"15209":[1600,15],"15212":[1600,15],"15220":[1600,15],"15224":[1600,15],"15227":[1600,15],"15233":[1600,15],"15237":[1600,15],"15240":[1600,15],"15245":[1600,15],"15248":[1600,15],"15251":[1600,15],"15255":[1600,15],"15260":[1600,15],"15264":[1600,15],"15268":[1600,15],"15272":[1600,15],"15275":[1600,15],"15279":[1600,15],"15283":[10000,15],"15284":[10000,15],"15285":[10000,15],"15289":[1600,15],"15293":[1600,15],"15296":[1600,15],"15300":[1600,15],"15304":[1600,15],"15319":[1600,15],"15323":[1600,15],"15327":[1600,15],"15332":[1600,15],"15334":[1600,15],"15338":[1600,15],"15341":[1600,15],"15350":[1600,15],"15354":[1600,15],"15357":[1600,15],"15362":[1600,15],"15364":[1600,15],"15373":[1600,15],"15377":[1600,15],"15378":[1600,15],"15396":[1600,15],"15399":[1600,15],"15402":[1600,15],"15405":[1600,15],"15408":[1600,15],"15411":[1600,15],"15414":[1600,15],"15419":[1600,15],"15422":[1600,15],"15426":[1600,15],"15429":[1600,15],"15443":[1600,15],"15446":[1600,15],"15449":[1600,15],"15453":[1600,15],"15457":[1600,15],"15461":[1600,15],"15467":[1600,15],"15471":[1600,15],"15475":[1600,15],"15483":[1600,15],"15487":[1600,15],"15496":[1600,15],"15574":[1600,15],"15577":[1600,15],"15590":[1600,15],"15595":[1600,15],"15598":[1600,15],"15602":[1600,15],"15606":[1600,15],"15610":[1600,15],"15614":[1600,15],"15621":[1600,15],"15628":[1600,15],"15634":[1600,15],"15638":[1600,15],"15642":[1600,15],"15646":[1600,15],"15651":[1600,15],"15658":[1600,15],"15662":[1600,15],"15669":[1600,15],"15674":[1600,15],"15678":[1600,15],"15682":[1600,15],"15687":[1600,15],"15690":[1600,15],"15693":[1600,15],"15698":[1600,15],"15701":[1600,15],"15704":[1600,15],"15707":[1600,15],"15711":[1600,15],"15714":[1600,15],"15719":[1600,15],"15723":[1600,15],"15727":[1600,15],"15730":[1600,15],"15735":[1600,15],"15746":[1600,15],"15756":[1600,15],"15759":[1600,15],"15777":[1600,15],"15781":[1600,15],"15786":[1600,15],"15790":[1600,15],"15794":[1600,15],"15798":[1600,15],"15802":[1600,15],"15804":[1600,15],"15806":[1600,15],"15811":[1600,15],"15821":[1600,15],"15827":[1600,15],"15830":[1600,15],"15834":[1600,15],"15844":[1600,15],"15848":[1600,15],"15850":[1600,15],"15852":[1600,15],"15863":[1600,15],"15879":[1600,15],"15883":[1600,15],"15888":[1600,15],"15898":[1600,15],"15902":[1600,15],"15906":[1600,15],"15910":[1600,15],"15916":[1600,15],"15919":[1600,15],"15922":[1600,15],"15925":[1600,15],"15928":[1600,15],"15931":[1600,15],"15936":[1600,15],"15939":[1600,15],"15941":[1600,15],"15944":[1600,15],"15947":[1600,15],"15950":[1600,15],"15953":[1600,15],"15957":[1600,15],"15963":[1600,15],"15968":[1600,15],"15972":[1600,15],"15976":[1600,15],"15980":[1600,15],"15984":[1600,15],"15989":[1600,15],"15993":[1600,15],"15997":[1600,15],"12077":[850,25],"12086":[1200,25],"12121":[800,25],"12126":[250,25],"12162":[1750,25],"12171":[999999,25],"12172":[999999,25],"12178":[800,25],"12193":[450,25],"12209":[400,25],"12263":[650,25],"12284":[650,25],"12309":[400,25],"12399":[675,25],"12427":[400,25],"12432":[400,25],"12468":[350,25],"12477":[800,25],"12481":[400,25],"12483":[450,25],"12514":[450,25],"12519":[1300,25],"12649":[350,25],"12650":[350,25],"12657":[400,25],"12872":[600,25],"12876":[500,25],"12880":[600,25],"12959":[700,25],"12980":[600,25],"13015":[700,25],"13099":[700,25],"13102":[700,25],"13103":[700,25],"13149":[700,25],"13153":[700,25],"13204":[675,25],"13268":[1100,25],"13278":[1000,25],"13297":[1100,25],"13585":[800,25],"13687":[888,25],"13742":[900,25],"13761":[2800,25],"13896":[600,25],"13964":[675,25],"13971":[450,25],"14038":[1000,25],"14187":[1000,25],"14191":[1000,25],"14219":[1200,25],"14472":[675,25],"14477":[675,25],"14507":[675,25],"15182":[675,25],"15206":[675,25],"15425":[675,25],"15594":[675,25],"15836":[675,25],"15908":[675,25],"15995":[675,25],"12013":[200,35],"12089":[600,35],"12103":[1200,35],"12230":[400,35],"12250":[500,35],"12258":[500,35],"12303":[1200,35],"12387":[450,35],"12425":[450,35],"12467":[300,35],"12522":[400,35],"12583":[400,35],"12656":[350,35],"12779":[400,35],"12810":[450,35],"12979":[400,35],"12981":[400,35],"12982":[400,35],"12983":[400,35],"12984":[400,35],"12985":[400,35],"12986":[400,35],"13024":[400,35],"13025":[400,35],"13026":[400,35],"13073":[600,35],"13158":[800,35],"13159":[800,35],"13191":[700,35],"13192":[800,35],"13193":[800,35],"13407":[500,35],"13413":[500,35],"13435":[700,35],"13438":[500,35],"13512":[300,35],"13583":[800,35],"13609":[1600,35],"13615":[2200,35],"13619":[1200,35],"13659":[800,35],"13691":[988,35],"13706":[2000,35],"14030":[350,35],"14428":[450,35],"14432":[450,35],"15174":[450,35],"15322":[450,35],"15495":[450,35],"15650":[450,35],"15657":[450,35],"15718":[450,35],"15731":[450,35],"15748":[450,35],"15755":[450,35],"15862":[450,35],"12002":[400,45],"12004":[350,45],"12007":[300,45],"12010":[800,45],"12014":[300,45],"12019":[350,45],"12022":[350,45],"12027":[1000,45],"12029":[1000,45],"12032":[1000,45],"12037":[450,45],"12042":[600,45],"12049":[800,45],"12057":[900,45],"12060":[900,45],"12064":[900,45],"12067":[700,45],"12070":[700,45],"12073":[650,45],"12078":[450,45],"12079":[450,45],"12080":[450,45],"12081":[450,45],"12082":[80000,45],"12092":[1400,45],"12099":[900,45],"12102":[1200,45],"12104":[450,45],"12105":[450,45],"12106":[450,45],"12107":[450,45],"12108":[450,45],"12111":[900,45],"12123":[400,45],"12127":[560,45],"12131":[900,45],"12132":[480,45],"12140":[999999,45],"12141":[999999,45],"12145":[999999,45],"12148":[900,45],"12150":[900,45],"12153":[900,45],"12161":[650,45],"12163":[850,45],"12166":[450,45],"12173":[999999,45],"12176":[3700,45],"12177":[500,45],"12179":[900,45],"12182":[850,45],"12185":[3800,45],"12186":[3600,45],"12188":[800,45],"12189":[900,45],"12190":[1800,45],"12195":[2800,45],"12196":[850,45],"12198":[1350,45],"12200":[999999,45],"12212":[550,45],"12221":[650,45],"12224":[650,45],"12228":[500,45],"12229":[500,45],"12233":[900,45],"12234":[900,45],"12235":[900,45],"12236":[900,45],"12237":[900,45],"12238":[900,45],"12239":[900,45],"12240":[900,45],"12241":[900,45],"12242":[900,45],"12243":[900,45],"12244":[900,45],"12249":[600,45],"12259":[800,45],"12261":[2100,45],"12264":[400,45],"12267":[600,45],"12270":[550,45],"12282":[700,45],"12286":[450,45],"12289":[900,45],"12293":[450,45],"12301":[1000,45],"12302":[800,45],"12305":[600,45],"12308":[900,45],"12335":[1200,45],"12365":[900,45],"12370":[600,45],"12372":[600,45],"12375":[2200,45],"12376":[500,45],"12386":[900,45],"12391":[900,45],"12416":[900,45],"12420":[900,45],"12424":[600,45],"12429":[800,45],"12434":[750,45],"12435":[500,45],"12439":[900,45],"12456":[900,45],"12460":[900,45],"12466":[800,45],"12480":[650,45],"12482":[800,45],"12512":[700,45],"12515":[600,45],"12516":[800,45],"12518":[500,45],"12520":[650,45],"12544":[900,45],"12547":[900,45],"12585":[700,45],"12588":[700,45],"12598":[500,45],"12616":[900,45],"12638":[900,45],"12652":[1400,45],"12654":[550,45],"12739":[900,45],"12761":[900,45],"12766":[400,45],"12769":[700,45],"12772":[600,45],"12848":[900,45],"12852":[900,45],"12855":[900,45],"12862":[500,45],"12866":[500,45],"12870":[600,45],"12878":[600,45],"12882":[500,45],"12911":[900,45],"12913":[900,45],"12946":[600,45],"12950":[700,45],"12957":[800,45],"12964":[500,45],"12967":[500,45],"12970":[500,45],"12975":[600,45],"13003":[900,45],"13005":[900,45],"13012":[1000,45],"13016":[1800,45],"13017":[800,45],"13027":[900,45],"13030":[700,45],"13033":[2400,45],"13058":[900,45],"13061":[900,45],"13065":[1000,45],"13069":[800,45],"13072":[1000,45],"13079":[600,45],"13083":[1000,45],"13087":[1200,45],"13089":[1200,45],"13092":[900,45],"13095":[1000,45],"13113":[900,45],"13116":[900,45],"13137":[1200,45],"13145":[600,45],"13148":[700,45],"13152":[600,45],"13155":[600,45],"13172":[800,45],"13175":[900,45],"13178":[600,45],"13181":[800,45],"13187":[400,45],"13194":[900,45],"13202":[900,45],"13235":[900,45],"13238":[900,45],"13266":[900,45],"13267":[900,45],"13272":[600,45],"13283":[1200,45],"13302":[900,45],"13303":[900,45],"13310":[900,45],"13314":[800,45],"13317":[600,45],"13321":[800,45],"13339":[1200,45],"13341":[1500,45],"13352":[500,45],"13356":[900,45],"13404":[600,45],"13406":[700,45],"13412":[1000,45],"13418":[1100,45],"13422":[900,45],"13425":[900,45],"13428":[900,45],"13430":[900,45],"13434":[1000,45],"13437":[1000,45],"13440":[1300,45],"13447":[2000,45],"13452":[1000,45],"13460":[2000,45],"13463":[2000,45],"13472":[900,45],"13477":[1200,45],"13479":[900,45],"13492":[2000,45],"13498":[2400,45],"13501":[2400,45],"13511":[1000,45],"13514":[800,45],"13516":[900,45],"13521":[900,45],"13527":[2400,45],"13530":[2400,45],"13540":[900,45],"13544":[1400,45],"13546":[700,45],"13551":[2400,45],"13553":[1000,45],"13557":[1000,45],"13570":[900,45],"13574":[700,45],"13577":[800,45],"13582":[1200,45],"13608":[3200,45],"13612":[1200,45],"13614":[1000,45],"13618":[2200,45],"13628":[2400,45],"13631":[2400,45],"13636":[1000,45],"13650":[900,45],"13654":[2600,45],"13656":[2600,45],"13658":[1800,45],"13662":[900,45],"13677":[2088,45],"13680":[2088,45],"13684":[1888,45],"13686":[1688,45],"13690":[1580,45],"13701":[2800,45],"13705":[3000,45],"13714":[900,45],"13729":[1200,45],"13732":[4500,45],"13736":[1600,45],"13741":[1200,45],"13756":[900,45],"13760":[3200,45],"13765":[2300,45],"13769":[2200,45],"13772":[2800,45],"13801":[800,45],"13804":[800,45],"13854":[1000,45],"13857":[1000,45],"13861":[800,45],"13865":[1000,45],"13893":[1000,45],"13897":[1000,45],"13901":[800,45],"13905":[1000,45],"13926":[1000,45],"13929":[1000,45],"13932":[800,45],"13936":[800,45],"13962":[900,45],"13970":[1200,45],"13974":[1500,45],"13984":[2500,45],"13999":[1200,45],"14003":[1200,45],"14007":[1200,45],"14011":[1000,45],"14034":[1200,45],"14037":[1200,45],"14041":[1200,45],"14044":[1000,45],"14065":[1000,45],"14069":[1000,45],"14073":[1000,45],"14077":[800,45],"14111":[1000,45],"14114":[1200,45],"14144":[1200,45],"14148":[1200,45],"14152":[1200,45],"14156":[1200,45],"14186":[1200,45],"14190":[1200,45],"14194":[1200,45],"14198":[1200,45],"14218":[1000,45],"14222":[1200,45],"14224":[900,45],"14226":[900,45],"14260":[1200,45],"14263":[1200,45],"14265":[1200,45],"14269":[1200,45],"14285":[1200,45],"14288":[1200,45],"14292":[1200,45],"14296":[1200,45],"14311":[900,45],"14315":[900,45],"14320":[900,45],"14324":[900,45],"14338":[900,45],"14342":[900,45],"14356":[900,45],"14360":[900,45],"14363":[900,45],"14367":[900,45],"14377":[2000,45],"14380":[2000,45],"14409":[900,45],"14427":[900,45],"14431":[900,45],"14435":[900,45],"14447":[900,45],"14450":[900,45],"14471":[900,45],"14476":[900,45],"14504":[900,45],"14523":[2000,45],"14526":[2000,45],"14529":[900,45],"14706":[900,45],"14712":[1200,45],"14716":[1200,45],"14720":[2000,45],"14723":[2000,45],"14744":[1500,45],"14752":[2000,45],"14781":[2000,45],"14784":[6000,45],"14799":[900,45],"14815":[900,45],"14819":[900,45],"14827":[900,45],"14831":[900,45],"14839":[900,45],"14843":[900,45],"14847":[900,45],"14867":[900,45],"14871":[900,45],"14875":[900,45],"14881":[900,45],"14884":[900,45],"14887":[900,45],"14890":[900,45],"14894":[900,45],"14897":[900,45],"14899":[900,45],"14904":[900,45],"14907":[900,45],"14916":[900,45],"14935":[900,45],"14940":[900,45],"14944":[900,45],"14952":[900,45],"14956":[900,45],"14960":[900,45],"14964":[900,45],"14968":[900,45],"14973":[900,45],"14975":[900,45],"14989":[900,45],"15015":[900,45],"15019":[900,45],"15022":[900,45],"15031":[900,45],"15034":[900,45],"15047":[900,45],"15055":[900,45],"15059":[900,45],"15063":[900,45],"15067":[900,45],"15085":[900,45],"15089":[900,45],"15098":[900,45],"15103":[900,45],"15116":[900,45],"15120":[900,45],"15124":[900,45],"15128":[900,45],"15139":[900,45],"15142":[900,45],"15144":[900,45],"15147":[900,45],"15150":[900,45],"15155":[900,45],"15165":[900,45],"15170":[900,45],"15173":[900,45],"15177":[900,45],"15184":[900,45],"15188":[900,45],"15192":[900,45],"15204":[900,45],"15208":[900,45],"15211":[900,45],"15219":[900,45],"15222":[900,45],"15226":[900,45],"15231":[900,45],"15236":[900,45],"15239":[900,45],"15244":[900,45],"15247":[900,45],"15250":[900,45],"15254":[900,45],"15259":[900,45],"15263":[900,45],"15267":[900,45],"15271":[900,45],"15274":[900,45],"15277":[900,45],"15287":[900,45],"15291":[900,45],"15295":[900,45],"15299":[900,45],"15303":[900,45],"15318":[900,45],"15321":[900,45],"15326":[900,45],"15331":[900,45],"15333":[900,45],"15337":[900,45],"15340":[900,45],"15349":[900,45],"15353":[900,45],"15356":[900,45],"15360":[900,45],"15363":[900,45],"15375":[900,45],"15395":[900,45],"15398":[900,45],"15401":[900,45],"15404":[900,45],"15407":[900,45],"15410":[900,45],"15413":[900,45],"15418":[900,45],"15421":[900,45],"15424":[900,45],"15428":[900,45],"15442":[900,45],"15445":[900,45],"15448":[900,45],"15452":[900,45],"15456":[900,45],"15460":[900,45],"15466":[900,45],"15470":[900,45],"15474":[900,45],"15482":[900,45],"15486":[900,45],"15494":[900,45],"15573":[900,45],"15576":[900,45],"15589":[900,45],"15593":[900,45],"15597":[900,45],"15601":[900,45],"15605":[900,45],"15609":[900,45],"15613":[900,45],"15619":[900,45],"15627":[900,45],"15633":[900,45],"15637":[900,45],"15641":[900,45],"15645":[900,45],"15649":[900,45],"15656":[900,45],"15660":[900,45],"15668":[900,45],"15673":[900,45],"15681":[900,45],"15685":[900,45],"15686":[900,45],"15689":[900,45],"15692":[900,45],"15697":[900,45],"15700":[900,45],"15703":[900,45],"15706":[900,45],"15710":[900,45],"15713":[900,45],"15717":[900,45],"15722":[900,45],"15726":[900,45],"15729":[900,45],"15734":[900,45],"15745":[900,45],"15750":[900,45],"15754":[900,45],"15758":[900,45],"15776":[900,45],"15780":[900,45],"15785":[900,45],"15789":[900,45],"15793":[900,45],"15797":[900,45],"15801":[900,45],"15803":[900,45],"15805":[900,45],"15810":[900,45],"15820":[900,45],"15825":[900,45],"15829":[900,45],"15833":[900,45],"15843":[900,45],"15847":[900,45],"15849":[900,45],"15851":[900,45],"15861":[900,45],"15878":[900,45],"15882":[900,45],"15887":[900,45],"15897":[900,45],"15901":[900,45],"15905":[900,45],"15909":[900,45],"15915":[900,45],"15918":[900,45],"15921":[900,45],"15924":[900,45],"15927":[900,45],"15930":[900,45],"15935":[900,45],"15938":[900,45],"15940":[900,45],"15943":[900,45],"15946":[900,45],"15949":[900,45],"15952":[900,45],"15960":[900,45],"15961":[900,45],"15966":[900,45],"15971":[900,45],"15975":[900,45],"15979":[900,45],"15983":[900,45],"15988":[900,45],"15991":[900,45],"15996":[900,45],"12056":[650,55],"12063":[600,55],"12112":[200,55],"12113":[200,55],"12114":[15,55],"12116":[999999,55],"12125":[200,55],"12149":[600,55],"12165":[200,55],"12184":[600,55],"12211":[600,55],"12223":[700,55],"12226":[600,55],"12232":[950,55],"12262":[700,55],"12266":[500,55],"12275":[600,55],"12285":[600,55],"12288":[500,55],"12292":[400,55],"12295":[550,55],"12297":[550,55],"12338":[800,55],"12346":[600,55],"12367":[600,55],"12389":[600,55],"12393":[600,55],"12418":[500,55],"12422":[500,55],"12437":[350,55],"12459":[600,55],"12471":[400,55],"12478":[500,55],"12552":[600,55],"12554":[600,55],"12556":[600,55],"12567":[600,55],"12569":[600,55],"12571":[600,55],"12581":[500,55],"12587":[300,55],"12623":[600,55],"12625":[600,55],"12627":[600,55],"12651":[500,55],"12653":[700,55],"12718":[600,55],"12720":[600,55],"12722":[600,55],"12741":[600,55],"12789":[700,55],"12854":[600,55],"12857":[600,55],"12865":[400,55],"12869":[300,55],"12874":[500,55],"12875":[500,55],"12915":[600,55],"12948":[700,55],"12953":[700,55],"12978":[600,55],"13020":[600,55],"13032":[600,55],"13060":[600,55],"13063":[600,55],"13068":[300,55],"13071":[500,55],"13100":[600,55],"13104":[600,55],"13115":[600,55],"13118":[600,55],"13139":[500,55],"13154":[400,55],"13157":[400,55],"13174":[1000,55],"13177":[800,55],"13197":[600,55],"13237":[600,55],"13240":[600,55],"13271":[1000,55],"13275":[800,55],"13306":[600,55],"13313":[600,55],"13320":[800,55],"13358":[600,55],"13362":[700,55],"13409":[800,55],"13411":[900,55],"13415":[900,55],"13424":[600,55],"13427":[600,55],"13442":[1000,55],"13448":[1000,55],"13462":[3000,55],"13465":[3000,55],"13474":[600,55],"13493":[1000,55],"13500":[3600,55],"13503":[3600,55],"13518":[600,55],"13529":[3600,55],"13532":[3600,55],"13543":[600,55],"13556":[1200,55],"13560":[1200,55],"13566":[600,55],"13572":[600,55],"13580":[800,55],"13586":[1000,55],"13653":[600,55],"13689":[1688,55],"13693":[1580,55],"13728":[5000,55],"13740":[1000,55],"13787":[700,55],"13860":[500,55],"13864":[500,55],"13904":[800,55],"13935":[500,55],"13939":[600,55],"13966":[600,55],"13975":[600,55],"13987":[650,55],"14001":[600,55],"14006":[650,55],"14013":[1000,55],"14043":[1000,55],"14047":[1000,55],"14075":[1000,55],"14080":[1000,55],"14229":[600,55],"14268":[1000,55],"14272":[1200,55],"14287":[1000,55],"14295":[1000,55],"14299":[1000,55],"14313":[600,55],"14317":[600,55],"14319":[600,55],"14323":[600,55],"14337":[600,55],"14341":[600,55],"14359":[600,55],"14369":[600,55],"14408":[600,55],"14411":[600,55],"14434":[600,55],"14437":[600,55],"14452":[600,55],"14469":[600,55],"14474":[600,55],"14505":[600,55],"14527":[2000,55],"14531":[600,55],"14708":[600,55],"14714":[1500,55],"14718":[1500,55],"14746":[1000,55],"14800":[600,55],"14826":[600,55],"14834":[600,55],"14838":[600,55],"14842":[600,55],"14846":[600,55],"14870":[600,55],"14874":[600,55],"14878":[600,55],"14879":[600,55],"14880":[600,55],"14893":[600,55],"14901":[600,55],"14905":[600,55],"14909":[600,55],"14915":[600,55],"14938":[600,55],"14943":[600,55],"14947":[600,55],"14955":[600,55],"14959":[600,55],"14963":[600,55],"14967":[600,55],"14971":[600,55],"14978":[600,55],"14992":[600,55],"15018":[600,55],"15025":[600,55],"15037":[600,55],"15050":[600,55],"15051":[600,55],"15058":[600,55],"15062":[600,55],"15066":[600,55],"15070":[600,55],"15106":[600,55],"15119":[600,55],"15131":[600,55],"15154":[600,55],"15161":[600,55],"15168":[600,55],"15194":[600,55],"15203":[600,55],"15214":[600,55],"15228":[600,55],"15234":[600,55],"15249":[600,55],"15262":[600,55],"15266":[600,55],"15269":[600,55],"15276":[600,55],"15281":[600,55],"15298":[600,55],"15306":[600,55],"15307":[600,55],"15330":[600,55],"15336":[600,55],"15339":[600,55],"15343":[600,55],"15366":[600,55],"15379":[600,55],"15451":[600,55],"15455":[600,55],"15459":[600,55],"15473":[600,55],"15477":[600,55],"15485":[600,55],"15489":[600,55],"15497":[600,55],"15579":[600,55],"15608":[600,55],"15616":[600,55],"15629":[600,55],"15635":[600,55],"15639":[600,55],"15643":[600,55],"15670":[600,55],"15675":[600,55],"15683":[600,55],"15694":[600,55],"15749":[600,55],"15782":[600,55],"15788":[600,55],"15795":[600,55],"15799":[600,55],"15832":[600,55],"15835":[600,55],"15846":[600,55],"15900":[600,55],"15904":[600,55],"15933":[600,55],"15934":[600,55],"15959":[600,55],"15962":[600,55],"15967":[600,55],"15974":[600,55],"15986":[600,55],"12085":[700,65],"12187":[30000,65],"12268":[400,65],"12279":[1200,65],"12326":[800,65],"12438":[800,65],"12479":[500,65],"12591":[300,65],"12775":[300,65],"12776":[300,65],"12777":[300,65],"12778":[300,65],"12799":[500,65],"12873":[500,65],"12910":[800,65],"12949":[600,65],"13002":[800,65],"13007":[800,65],"13022":[400,65],"13029":[600,65],"13098":[500,65],"13101":[500,65],"13190":[400,65],"13276":[900,65],"13293":[800,65],"13294":[800,65],"13295":[800,65],"13296":[800,65],"13301":[800,65],"13410":[600,65],"13476":[800,65],"13533":[800,65],"13611":[800,65],"13660":[1200,65],"13696":[2580,65],"13700":[3000,65],"13704":[3000,65],"13727":[2000,65],"13735":[3200,65],"13739":[800,65],"13759":[1000,65],"13764":[2000,65],"13768":[1800,65],"13900":[600,65],"13931":[800,65],"13983":[1000,65],"14029":[450,65],"14064":[1200,65],"14068":[1200,65],"14072":[1200,65],"14076":[1000,65],"14110":[1200,65],"14117":[1000,65],"14147":[1000,65],"14151":[1000,65],"14197":[1000,65],"14201":[1000,65],"14290":[800,65],"14470":[800,65],"14503":[800,65],"14751":[1000,65],"14814":[800,65],"14818":[800,65],"14825":[800,65],"14830":[800,65],"14972":[800,65],"15030":[800,65],"15123":[800,65],"15127":[800,65],"15130":[800,65],"15138":[800,65],"15141":[800,65],"15164":[800,65],"15171":[800,65],"15180":[800,65],"15187":[800,65],"15189":[800,65],"15202":[800,65],"15207":[800,65],"15225":[800,65],"15230":[800,65],"15243":[800,65],"15270":[800,65],"15278":[800,65],"15286":[10000,65],"15302":[800,65],"15317":[800,65],"15325":[800,65],"15352":[800,65],"15358":[800,65],"15361":[800,65],"15592":[800,65],"15604":[800,65],"15612":[800,65],"15620":[800,65],"15677":[800,65],"15709":[800,65],"15823":[800,65],"15826":[800,65],"15837":[800,65],"15865":[800,65],"15912":[800,65],"15956":[800,65],"15978":[800,65],"15982":[800,65],"15987":[800,65],"15992":[800,65]});
const MOLE_SUIT_PIECES=Object.freeze({"12191":["12191","12190"],"12050":["12051","12050","12049"],"12251":["12251","12250","12249"],"12052":["12053","12052"],"12269":["12269","12267","12268"],"12283":["12283","12285"],"12083":["12084","12083","12082"],"12094":["12095","12094","12102"],"12421":["12423","12421","12420","12422"],"12417":["12419","12417","12416","12418"],"12513":["12513","12514","12512"],"12518":["12519","12518"],"13492":["13492","13493"],"13528":["13528","13527","13529"],"13531":["13531","13530","13532"],"13610":["13610","13609","13608"],"13613":["13613","13612","13611"],"13629":["13630","13629","13628"],"13632":["13632","13631"],"13655":["13655","13654"],"13657":["13657","13656"],"13678":["13679","13678","13677"],"13681":["13681","13680"],"14045":["14046","14045","14044","14047"],"14074":["14074","14073","14075","14072"],"14078":["14079","14078","14077","14080","14076"],"14270":["14271","14270","14269","14272"],"14266":["14267","14266","14265","14268"],"14713":["14715","14713","14712","14714"],"14717":["14719","14717","14716","14718"],"12148":["12148","12149"],"12740":["12740","12739","12741"],"12058":["12059","12058","12057"],"12057":["12059","12058","12057","12275"],"12061":["12062","12061","12060","12063"],"12060":["12062","12061","12060","12063","12326"],"12151":["12152","12151","12150"],"12366":["12366","12365","12367"],"13311":["13312","13311","13310","13313"],"12065":["12065","12064"],"12100":["12100","12099"],"12130":["12130","12131"],"12760":["12760","12761"],"13447":["13447","13448"],"13464":["13464","13463","13465"],"13461":["13461","13460","13462"],"13441":["13443","13441","13440","13442"],"12154":["12154","12153"],"12155":["12155","12153"],"12436":["12436","12435","12437"],"12287":["12287","12286","12288"],"12296":["12296","12297"],"12294":["12294","12293","12295"],"12291":["12291","12292"],"12290":["12290","12289"],"12111":["12111"],"12346":["12346"],"12388":["12390","12388","12387","12386","12389"],"12392":["12394","12392","12391","12393"],"13176":["13176","13175","13177"],"13173":["13173","13172","13174"],"12400":["12400","12399"],"12440":["12440","12439","12438"],"13033":["13033"],"13028":["13028","13027","13029"],"13031":["13031","13030","13032"],"13138":["13140","13138","13137","13139"],"13340":["13340","13339"],"13342":["13343","13342","13341"],"13431":["13431","13430"],"13419":["13419","13418"],"13414":["13414","13413","13412","13415"],"13429":["13429","13428"],"13426":["13426","13425","13427"],"13423":["13423","13422","13424"],"13070":["13070","13069","13071"],"13074":["13074","13073","13072"],"13066":["13067","13066","13065","13068"],"12461":["12462","12461","12460"],"12457":["12458","12457","12456","12459"],"12484":["12484","12483","12482"],"12225":["12225","12224","12226"],"12545":["12546","12545","12544"],"12548":["12549","12548","12547"],"13195":["13196","13195","13194","13197"],"13266":["13266"],"13203":["13205","13203","13204","13202"],"13304":["13304","13302","13301"],"13305":["13305","13303","13306"],"13357":["13357","13356","13358"],"12599":["12600","12599","12598"],"12617":["12617","12616"],"12810":["12810"],"12849":["12849","12848"],"12856":["12856","12855","12857"],"12853":["12853","12852","12854"],"12883":["12883","12882"],"12879":["12881","12879","12880","12878"],"12914":["12914","12913","12915"],"12912":["12912","12911","12910"],"12958":["12958","12959","12957"],"12951":["12952","12951","12950","12953"],"12947":["12947","12946","12948","12949"],"13006":["13006","13005","13007"],"13004":["13004","13003","13002"],"13062":["13062","13061","13063"],"13059":["13059","13058","13060"],"13114":["13114","13113","13115"],"13117":["13117","13116","13118"],"13236":["13236","13235","13237"],"13239":["13239","13238","13240"],"13080":["13080","13079"],"12551":["12551","12233","12552"],"12553":["12553","12234","12554"],"12555":["12555","12235","12556"],"12566":["12566","12236","12567"],"12568":["12568","12237","12569"],"12570":["12570","12238","12571"],"12622":["12622","12239","12623"],"12624":["12624","12240","12625"],"12626":["12626","12242","12627"],"12717":["12717","12241","12718"],"12719":["12719","12243","12720"],"12721":["12721","12244","12722"],"13499":["13499","13498","13500"],"13502":["13502","13501","13503"],"13473":["13475","13473","13472","13474","13476"],"12639":["12639","12638"],"13480":["13481","13480","13479"],"13517":["13517","13516","13518","13533"],"13521":["13521"],"13541":["13542","13541","13540","13543"],"13551":["13552","13551"],"13566":["13566"],"13571":["13571","13570","13572"],"13584":["13584","13585","13583","13582","13586"],"13554":["13555","13554","13553","13556"],"13558":["13559","13558","13557","13560"],"13616":["13617","13616","13615","13614"],"13620":["13621","13620","13619","13618"],"13637":["13637","13636"],"13651":["13652","13651","13650","13653"],"13658":["13661","13659","13658","13660"],"13663":["13664","13663","13662"],"13685":["13685","13684"],"13688":["13688","13687","13686","13689"],"13692":["13692","13691","13690","13693"],"13715":["13715","13714"],"13743":["13744","13743","13742","13741","13740","13739"],"13737":["13738","13737","13736","13735"],"13757":["13758","13757","13756"],"13773":["13774","13773","13772","13787"],"13770":["13771","13770","13769","13768"],"13862":["13863","13862","13861","13860"],"13866":["13867","13866","13865","13864"],"13902":["13903","13902","13901","13904"],"13906":["13907","13906","13905"],"13933":["13934","13933","13932","13935"],"13937":["13938","13937","13936","13939"],"13963":["13965","13963","13964","13962","13966"],"13985":["13986","13985","13984","13987","13983"],"14008":["14010","14009","14008","14007"],"14012":["14014","14012","14030","14011","14013"],"14042":["14042","14041","14043"],"14115":["14116","14115","14114","14117"],"14153":["14154","14155","14153","14152"],"14157":["14158","14159","14157","14156"],"14195":["14196","14195","14194","14197"],"14199":["14200","14199","14198","14201"],"14227":["14228","14227","14226","14229"],"14225":["14225","14224"],"14293":["14294","14293","14292","14295"],"14289":["14291","14289","14288","14290"],"14312":["14314","14312","14311","14313"],"14339":["14340","14339","14338","14337"],"14316":["14318","14316","14315","14317"],"14321":["14322","14321","14320","14319"],"14325":["14326","14325","14324","14323"],"14357":["14358","14357","14356","14408"],"14361":["14362","14361","14360","14359"],"14364":["14366","14364","14363"],"14343":["14344","14343","14342","14341"],"14368":["14370","14368","14367","14369"],"14429":["14430","14429","14428","14427"],"14433":["14433","14432","14431","14434"],"14436":["14438","14436","14435","14437"],"14410":["14412","14410","14409","14411"],"14448":["14449","14448","14447","14469"],"14451":["14451","14450","14452"],"14473":["14475","14473","14472","14471","14474","14470"],"14478":["14479","14478","14477","14476"],"14506":["14506","14507","14504","14505","14503"],"14530":["14532","14530","14529","14531"],"14707":["14709","14707","14706","14708"],"14799":["14801","14799","14800"],"14816":["14817","14816","14815","14814"],"14820":["14821","14820","14819","14818"],"14828":["14829","14828","14827","14826","14825"],"14832":["14833","14832","14831","14834","14830"],"14840":["14841","14840","14839","14838"],"14844":["14845","14844","14843","14842"],"14848":["14849","14848","14847","14846"],"14868":["14869","14868","14867","14870"],"14872":["14873","14872","14871","14874"],"14879":["14879"],"14880":["14880"],"14876":["14877","14876","14875","14878"],"14882":["14883","14882","14881"],"14885":["14886","14885","14884"],"14888":["14889","14888","14887"],"14891":["14892","14891","14890"],"14895":["14896","14895","14894","14893"],"14898":["14898","14897"],"14900":["14900","14899","14901"],"14906":["14908","14906","14907","14909"],"14903":["14903","14904","14905"],"14917":["14933","14917","14916","14915"],"14936":["14937","14936","14935","14938"],"14941":["14942","14941","14940","14943"],"14945":["14946","14945","14944","14947"],"14953":["14954","14953","14952","14955"],"14957":["14958","14957","14956","14959"],"14961":["14962","14961","14960","14963"],"14965":["14966","14965","14964","14967"],"14969":["14970","14969","14968","14971"],"14976":["14977","14976","14975","14978"],"14974":["14974","14973","14972"],"14990":["14991","14990","14989","14992"],"15016":["15017","15016","15015","15018"],"15020":["15021","15020","15019"],"15023":["15024","15023","15022","15025"],"15032":["15033","15032","15031","15030"],"15035":["15036","15035","15034","15037"],"15048":["15049","15048","15047"],"15050":["15050"],"15056":["15057","15056","15055","15058"],"15060":["15061","15060","15059","15062"],"15064":["15065","15064","15063","15066"],"15068":["15069","15068","15067","15070"],"15086":["15087","15088","15086","15085"],"15099":["15100","15101","15099","15098"],"15104":["15105","15104","15103","15106"],"15090":["15091","15090","15089","15051"],"15117":["15118","15117","15116","15119"],"15121":["15122","15121","15120","15123"],"15125":["15126","15125","15124","15127"],"15129":["15129","15128","15131","15130"],"15140":["15140","15139","15138"],"15143":["15143","15142","15141"],"15148":["15149","15148","15147"],"15145":["15146","15145","15144"],"15151":["15151","15150"],"15152":["15153","15152","15154"],"15156":["15157","15156","15155","15161"],"15166":["15167","15169","15166","15165","15168","15164"],"15172":["15172","15170","15171"],"15175":["15176","15175","15174","15173"],"15178":["15179","15178","15177"],"15181":["15183","15181","15182","15180"],"15185":["15186","15185","15184","15187"],"15190":["15191","15190","15188","15189"],"15193":["15193","15192","15194"],"15205":["15205","15206","15204","15203","15202"],"15209":["15210","15209","15208","15207"],"15212":["15213","15212","15211","15214"],"15220":["15221","15220","15219"],"15224":["15223","15224","15222","15225"],"15227":["15229","15227","15226","15228","15230"],"15233":["15235","15232","15233","15231","15234"],"15237":["15238","15237","15236"],"15240":["15242","15241","15240","15239"],"15245":["15246","15245","15244","15243"],"15248":["15248","15247","15249"],"15251":["15252","15253","15251","15250"],"15255":["15256","15255","15254"],"15260":["15261","15260","15259","15262"],"15264":["15265","15264","15263","15266"],"15268":["15268","15267","15269"],"15272":["15273","15272","15271","15270"],"15279":["15280","15279","15277","15278"],"15275":["15275","15274","15276"],"15281":["15281"],"15289":["15290","15288","15289","15287"],"15293":["15294","15292","15293","15291"],"15296":["15297","15296","15295","15298"],"15300":["15301","15300","15299","15302"],"15304":["15305","15304","15303","15306"],"15307":["15307"],"15319":["15320","15319","15318","15317"],"15323":["15324","15323","15322","15321"],"15327":["15328","15327","15326","15325"],"15332":["15332","15331","15330"],"15334":["15335","15334","15333","15336"],"15338":["15338","15337","15339"],"15341":["15342","15341","15340","15343"],"15350":["15351","15350","15349"],"15354":["15355","15354","15353","15352"],"15357":["15359","15357","15356","15358"],"15362":["15362","15360","15361"],"15364":["15365","15364","15363","15366"],"15373":["15373"],"15377":["15376","15377","15375"],"15378":["15378","15379"],"15396":["15397","15396","15395"],"15399":["15400","15399","15398"],"15402":["15403","15402","15401"],"15405":["15406","15405","15404"],"15408":["15409","15408","15407"],"15411":["15412","15411","15410"],"15414":["15415","15414","15413"],"15419":["15420","15419","15418"],"15422":["15423","15422","15421"],"15426":["15427","15426","15425","15424"],"15429":["15430","15429","15428"],"15443":["15444","15443","15442"],"15446":["15447","15446","15445"],"15449":["15450","15449","15448","15451"],"15453":["15454","15453","15452","15455"],"15457":["15458","15457","15456","15459"],"15461":["15462","15461","15460"],"15467":["15468","15467","15466"],"15471":["15472","15471","15470","15473"],"15475":["15476","15475","15474","15477"],"15483":["15484","15483","15482","15485"],"15487":["15488","15487","15486","15489"],"15496":["15496","15495","15494","15497"],"15574":["15575","15574","15573"],"15577":["15578","15580","15577","15576","15579"],"15590":["15591","15590","15589","15592"],"15595":["15596","15595","15594","15593"],"15598":["15599","15600","15598","15597"],"15602":["15603","15602","15601"],"15610":["15611","15610","15609"],"15606":["15607","15606","15605","15608","15604"],"15614":["15615","15614","15613","15616","15612"],"15621":["15622","15621","15619","15620"],"15634":["15636","15634","15633","15635"],"15628":["15630","15628","15627","15629"],"15638":["15640","15638","15637","15639"],"15642":["15644","15642","15641","15643"],"15646":["15648","15647","15646","15645"],"15651":["15652","15653","15651","15650","15649"],"12222":["15655","12222","12221","12223"],"15658":["15659","15658","15657","15656"],"15662":["15663","15661","15662","15660"],"15669":["15671","15672","15669","15668","15670"],"15674":["15676","15674","15673","15675"],"15678":["15679","15678","15685","15677"],"15682":["15684","15682","15681","15683"],"15687":["15688","15687","15686"],"15690":["15691","15690","15689"],"15693":["15695","15693","15692","15694"],"15719":["15720","15719","15718","15717"],"15698":["15698","15697"],"15701":["15701","15700"],"15704":["15705","15704","15703"],"15707":["15708","15707","15706","15709"],"15711":["15712","15711","15710"],"15714":["15715","15716","15714","15713"],"15723":["15725","15724","15723","15722"],"15727":["15728","15727","15726"],"15730":["15732","15730","15729"],"15735":["15736","15735","15731","15734"],"15750":["15750"],"15746":["15747","15746","15748","15745","15749"],"15756":["15757","15756","15755","15754"],"15759":["15759","15758"],"15777":["15779","15778","15777","15776"],"15781":["15783","15781","15780","15782"],"15786":["15787","15786","15785","15788"],"15790":["15792","15791","15790","15789"],"15794":["15796","15794","15793","15795"],"15798":["15800","15798","15802","15797","15801","15799"],"15804":["15804","15803"],"15806":["15807","15806","15805"],"15811":["15812","15813","15811","15810"],"15821":["15822","15824","15821","15820","15823"],"15827":["15827","15825","15826"],"15830":["15831","15830","15829","15832"],"15834":["15838","15834","15836","15833","15835","15837"],"15844":["15845","15844","15843","15846"],"15848":["15848","15847"],"15850":["15850","15849"],"15852":["15852","15851"],"15863":["15864","15863","15862","15861","15865"],"15879":["15880","15881","15879","15878"],"15883":["15884","15885","15883","15882"],"15888":["15888","15887"],"15898":["15899","15898","15897","15900"],"15902":["15903","15902","15901","15904"],"15906":["15907","15906","15908","15905"],"15910":["15911","15910","15909","15912"],"15916":["15917","15916","15915"],"15919":["15920","15919","15918"],"15922":["15923","15922","15921"],"15925":["15926","15925","15924"],"15928":["15929","15928","15927","15934"],"15931":["15932","15931","15930","15933"],"15936":["15937","15936","15935"],"15939":["15939","15938"],"15941":["15942","15941","15940"],"15944":["15945","15944","15943"],"15947":["15948","15947","15946"],"15950":["15951","15950","15949"],"15953":["15954","15953","15952"],"15957":["15958","15957","15960","15959","15956"],"15963":["15964","15965","15963","15961","15962"],"15968":["15969","15970","15968","15966","15967"],"15972":["15973","15972","15971","15974"],"15976":["15977","15976","15975","15978"],"15980":["15981","15980","15979","15982"],"15984":["15985","15984","15983","15986","15987"],"15989":["15990","15989","15988"],"15993":["15994","15993","15995","15991","15992"],"15997":["15998","15999","15997","15996"]});
for(const [id,[price]] of Object.entries(MOLE_CLOTHES)){ITEM_IDS.add('cloth-'+id);SHOP_OFFERS['shop-cloth-'+id]={itemId:'cloth-'+id,coinPrice:price,quantity:1,available:true,cloth:true,maximum:1};}
function ownsCloth(p,id){const has=n=>((p.itemInventory.find(i=>i.itemId===n)||{}).quantity||0)>=1;return has('cloth-'+id)||Object.entries(MOLE_SUIT_PIECES).some(([s,ps])=>ps.includes(id)&&has('suit-'+s));}
function validClothes(p){if(p.moleClothes==='')return true;const ids=p.moleClothes.split(',');if(ids.length>8||new Set(ids).size!==ids.length)return false;if(!ids.every(id=>Object.prototype.hasOwnProperty.call(MOLE_CLOTHES,id)&&ownsCloth(p,id)))return false;return new Set(ids.map(id=>MOLE_CLOTHES[id][1])).size===ids.length;}
function validHut(p){
 const h=p.hut,own=id=>(p.itemInventory.find(i=>i.itemId==='hut-'+id)||{}).quantity||0,used={};
 if(!h||typeof h!=='object'||Array.isArray(h)||typeof h.room!=='string'||!Array.isArray(h.placed)||h.placed.length>HUT_PLACED_LIMIT)return false;
 if(h.room!==HUT_FIRST_ROOM&&!(Object.prototype.hasOwnProperty.call(HUT_ROOMS,h.room)&&own(h.room)>=1))return false;
 for(const f of h.placed){
  if(!f||typeof f!=='object'||typeof f.id!=='string'||!Object.prototype.hasOwnProperty.call(HUT_FURNITURE,f.id)||!integer(f.x)||f.x>960||!integer(f.y)||f.y>560||typeof f.flip!=='boolean')return false;
  used[f.id]=(used[f.id]||0)+1;if(used[f.id]>own(f.id))return false;
 }
 return true;
}
const CARE_FIELDS=['hungry','thirsty','sanitary','spirit'],CARE_RATES=[12,16,10,12];
function careValues(p,at){return CARE_FIELDS.map((k,i)=>Math.max(0,Math.min(100,p[k]-Math.max(0,at-p.lastCareReconciledAt)*CARE_RATES[i]/86400)));}
function careRest(p,at){if(!p||p.stage===1)return true;if(p.careVersion!==1)return false;return p.needsRest||careValues(p,at).some(v=>v<20);}
function careBoundary(p){if(!p||p.careVersion!==1||p.stage===1||p.needsRest)return Infinity;return Math.min(...CARE_FIELDS.map((k,i)=>p.lastCareReconciledAt+Math.max(0,p[k]-20)*86400/CARE_RATES[i]+0.000001));}
function careInitialize(p,now){Object.assign(p,{careVersion:1,stageSince:p.stage===1?p.acquiredAt:p.caredAt||now,hungry:80,thirsty:80,sanitary:80,spirit:80,lastCareReconciledAt:now,playAvailableAt:0,needsRest:false,appearanceMode:'auto',appearanceStage:0});}
function careReconcile(s,now){if(s.schemaVersion!==8)return;for(const p of s.employees.lahms){if(p.stage===1)continue;const v=careValues(p,now);CARE_FIELDS.forEach((k,i)=>p[k]=v[i]);p.needsRest=p.needsRest||v.some(n=>n<20);p.lastCareReconciledAt=Math.max(p.lastCareReconciledAt,now);}}
function careValid(p){return p.careVersion===1&&CARE_FIELDS.every(k=>Number.isFinite(p[k])&&p[k]>=0&&p[k]<=100)&&
 [p.stageSince,p.lastCareReconciledAt,p.playAvailableAt].every(t=>Number.isFinite(t)&&t>=0)&&typeof p.needsRest==='boolean'&&
 ((p.appearanceMode==='auto'&&p.appearanceStage===0)||(p.appearanceMode==='pinned'&&integer(p.appearanceStage,2)&&p.appearanceStage<=Math.min(4,p.stage)));}
function careAction(s,q,now,p){
 if(s.schemaVersion!==8)return 'CLIENT_UPDATE_REQUIRED';
 if(!p)return 'LAHM_NOT_FOUND';
 if(p.stage<2)return 'LAHM_NOT_QUALIFIED';
 if(q.operation==='growLahm'){
  const seconds=p.stage===2?172800:p.stage===3?345600:Infinity;
  if(now<p.stageSince+seconds)return 'LAHM_GROWING';
  if(CARE_FIELDS.some(k=>p[k]<50))return 'LAHM_CARE_REQUIRED';
  p.stage++;p.stageSince=now;
 }else if(q.operation==='appearanceLahm'){
  const stage=q.employeeName==='auto'?0:Number(q.employeeName);
  if(!integer(stage)||stage!==0&&(stage<2||stage>Math.min(4,p.stage)))return 'INVALID_APPEARANCE';
  p.appearanceMode=stage===0?'auto':'pinned';p.appearanceStage=stage;
 }else if(q.operation==='playLahm'||q.operation==='useLahmItem'){
  // Playing with a Lahm is the original's petView.playWithPet: one of three little plays, costing nothing, as often as one
  // likes; a toy is its own item (Owner, 2026-12-25: the original set no wait on playing, nor on the ball and the spring).
  let item=null,entry=null;
  if(q.operation==='useLahmItem'){
   item=CARE_ITEMS.find(i=>i.sourceId===q.employeeName);
   if(!item||!item.available&&!EARNED_CARE.has(item.sourceId))return 'CARE_ITEM_UNAVAILABLE';
   if(!item.stages.includes(p.stage))return 'CARE_STAGE_REQUIRED';
   entry=s.profile.itemInventory.find(i=>i.itemId===item.id);
   if(!entry||entry.quantity<1)return 'CARE_ITEM_REQUIRED';
   // An outfit (the original's 拉姆裝扮) is kept and worn: using it puts it on this Lahm, using the one it wears takes it off.
   // The key is there only while something is worn. No care changes, no cooldown.
   if(item.outfit){if(p.outfit===item.sourceId)delete p.outfit;else p.outfit=item.sourceId;return null;}
  }
  const effects=item?CARE_FIELDS.map(k=>item[k]):[0,0,0,10];
  CARE_FIELDS.forEach((k,i)=>p[k]=Math.min(100,p[k]+effects[i]));
  // A colour pill (the original's 變色丸, petfood ColorType): the Lahm is that colour from now on.
  if(item&&item.color)p.color=item.color;
  if(item&&!item.reusable){entry.quantity--;s.profile.itemInventory=s.profile.itemInventory.filter(i=>i.quantity>0);}
  if(CARE_FIELDS.every(k=>p[k]>=30))p.needsRest=false;
 }else if(q.operation!=='careStatus')return 'INVALID_REQUEST';
 return null;
}
function initialEmployees(owner) {return {ownerId:owner,policyVersion:EMPLOYEE_POLICY.version,nextWorkerId:1,lahms:[],contracts:[],receipts:[]};}
function employeeActive(c,at){return c.startedAt<=at&&at<c.endsAt&&(c.removedAt===0||at<c.removedAt);}
// 'away': one of my Lahm helping in a friend's restaurant (workplaceId; name is that restaurant's). 'guest': a friend's Lahm
// helping here (subjectId is the friend). Nobody is paid for either (Owner, 2026-12-16).
function employeeCount(s,at){return s.employees?s.employees.contracts.filter(c=>employeeActive(c,at)&&c.kind!=='away'&&(s.schemaVersion!==8||c.kind!=='own'||!careRest(s.employees.lahms.find(p=>p.id===c.subjectId),at))).length:2;}
function employeeBoundary(s,at){return !s.employees?Infinity:s.employees.contracts.reduce((v,c)=>Math.min(v,...[c.startedAt,c.endsAt,c.removedAt,s.schemaVersion===8&&c.kind==='own'?careBoundary(s.employees.lahms.find(p=>p.id===c.subjectId)):Infinity].filter(t=>t>at)),Infinity);}
function employeeEqual(a,b){
 if(a===b)return true;if(a===null||b===null||typeof a!==typeof b)return false;
 if(Array.isArray(a))return Array.isArray(b)&&a.length===b.length&&a.every((v,i)=>employeeEqual(v,b[i]));
 return typeof a==='object'&&sameKeys(a,b)&&Object.keys(a).every(k=>employeeEqual(a[k],b[k]));
}
function employeeValid(e) {
 return e&&typeof e.ownerId==='string'&&e.ownerId.length>0&&e.policyVersion===EMPLOYEE_POLICY.version&&integer(e.nextWorkerId,1)&&
 Array.isArray(e.lahms)&&e.lahms.length<=4&&Array.isArray(e.contracts)&&e.contracts.length<=256&&Array.isArray(e.receipts)&&e.receipts.length<=256&&
 new Set(e.lahms.map(p=>p.id)).size===e.lahms.length&&new Set(e.contracts.map(c=>c.id)).size===e.contracts.length&&
 new Set(e.contracts.map(c=>c.workerId)).size===e.contracts.length&&
 e.lahms.every(p=>typeof p.id==='string'&&p.ownerId===e.ownerId&&typeof p.name==='string'&&p.name.length>0&&p.name.length<=20&&integer(p.color)&&p.color>=1&&p.color<=10&&(p.outfit===undefined||CARE_ITEMS.some(i=>i.outfit&&i.sourceId===p.outfit))&&
   [1,2,3,4,5,101].includes(p.stage)&&Number.isFinite(p.acquiredAt)&&Number.isFinite(p.caredAt)&&p.caredAt>=0)&&
 e.contracts.every(c=>typeof c.id==='string'&&integer(c.workerId,1)&&c.workerId<e.nextWorkerId&&['npc','own','away','guest'].includes(c.kind)&&
   typeof c.subjectId==='string'&&(c.kind==='away'?typeof c.workplaceId==='string'&&c.workplaceId!==e.ownerId:c.workplaceId===e.ownerId)&&integer(c.fee)&&Number.isFinite(c.startedAt)&&Number.isFinite(c.endsAt)&&c.endsAt>c.startedAt&&
   Number.isFinite(c.removedAt)&&c.removedAt>=0&&(!['own','away'].includes(c.kind)||e.lahms.some(p=>p.id===c.subjectId)))&&e.receipts.every(id=>typeof id==='string');
}
// Gifts between friends (Owner, 2026-12-25). A Lahm is named to others by a tag made from its id, never by the id itself;
// the cloud's backup script makes the same tag (MoleLocalFirstBackup lahmTag).
const GIFT_SERVINGS=100,GIFTS_AT_ONCE=20;
function lahmTag(id){let h=0x811c9dc5;for(const c of String(id)){h^=c.codePointAt(0);h=Math.imul(h,0x01000193)>>>0;}return h.toString(16).padStart(8,'0');}
function employeeAction(s,q,now,owner) {
 if(!s.employees||s.employees.ownerId!==owner)return 'EMPLOYEE_STATE_UNAVAILABLE';
 if(!EMPLOYEE_POLICY.approved||EMPLOYEE_POLICY.clock!=='calendar')return 'EMPLOYEE_RULES_PENDING';
 const e=s.employees,p=e.lahms.find(x=>x.id===q.employeeId);
 if(q.operation==='adoptLahm') {
  if(e.lahms.length>=4)return 'LAHM_LIMIT';
  const name=typeof q.employeeName==='string'?q.employeeName.trim():'';
  if(!name||name.length>20)return 'INVALID_EMPLOYEE_NAME';
  if(s.profile.coins<EMPLOYEE_POLICY.adoptionPrice)return 'INSUFFICIENT_COINS';
  s.profile.coins-=EMPLOYEE_POLICY.adoptionPrice;
  // The seed's colour is chosen at the pet shop as in the original: red, yellow, sky blue or pink (petColor_1 to 4).
  const newborn={id:q.operationId,ownerId:owner,name,color:['2','3','4'].includes(q.employeeId)?Number(q.employeeId):1,stage:1,acquiredAt:now,caredAt:0};if(s.schemaVersion===8)careInitialize(newborn,now);e.lahms.push(newborn);
 } else if(q.operation==='renameLahm') {
  // A Lahm's name can be changed whenever its owner likes (Owner, 2026-12-22), by the same rule as a new one's. Where it is
  // working in its owner's restaurant its contract carries the name too.
  if(!p)return 'LAHM_NOT_FOUND';
  const name=typeof q.employeeName==='string'?q.employeeName.trim():'';
  if(!name||name.length>20)return 'INVALID_EMPLOYEE_NAME';
  p.name=name;for(const c of e.contracts)if(c.kind==='own'&&c.subjectId===p.id)c.name=name;
 } else if(q.operation==='careLahm') {
  if(!p)return 'LAHM_NOT_FOUND';
  if(p.stage!==1)return null;
  if(now<p.acquiredAt+EMPLOYEE_POLICY.seedSeconds)return 'LAHM_GROWING';
  p.stage=EMPLOYEE_POLICY.firstWorkingStage;p.caredAt=now;if(s.schemaVersion===8)careInitialize(p,now);
 } else if(q.operation==='hireNpc'||q.operation==='assignLahm') {
  const kind=q.operation==='hireNpc'?'npc':'own';
  if(e.contracts.some(c=>c.kind===kind&&c.subjectId===q.employeeId&&employeeActive(c,now)))return null;
  if(kind==='own'&&e.contracts.some(c=>c.kind==='away'&&c.subjectId===q.employeeId&&employeeActive(c,now)))return 'LAHM_AWAY';
  // A friend's Lahm is a help on top and never stands in the way of hiring.
  const active=e.contracts.filter(c=>(c.kind==='npc'||c.kind==='own')&&employeeActive(c,now)).length,capacity=EMPLOYEE_POLICY.capacity[Math.min(59,Math.max(0,s.profile.restaurantLevel-1))];
  if(active>=capacity)return 'EMPLOYEE_CAPACITY';
  let duration,fee=0,name,stage;
  if(kind==='npc') {
   const offer=EMPLOYEE_POLICY.npcOffers.find(o=>o.id===q.employeeId);
   if(!offer)return 'UNKNOWN_EMPLOYEE_OFFER';
   if(s.profile.restaurantLevel<offer.level)return 'EMPLOYEE_LEVEL_REQUIRED';
   fee=offer.price;duration=offer.seconds;name=offer.name;stage=offer.stage;
   if(!integer(fee)||!integer(duration,1))return 'EMPLOYEE_RULES_PENDING';
  } else {
   if(!p)return 'LAHM_NOT_FOUND';
   duration=EMPLOYEE_POLICY.workSeconds[String(p.stage)];
   if(!duration)return 'LAHM_NOT_QUALIFIED';
   if(s.schemaVersion===8&&careRest(p,now))return 'LAHM_NEEDS_REST';
   name=p.name;stage=p.stage;
  }
  if(s.profile.coins<fee)return 'INSUFFICIENT_COINS';
  s.profile.coins-=fee;
  // Compact only fully reconciled contracts. Receipts independently protect retried commands.
  e.contracts=e.contracts.filter(c=>employeeActive(c,now));
  e.contracts.push({id:q.operationId,workerId:e.nextWorkerId++,kind,subjectId:q.employeeId,name,stage,fee,workplaceId:owner,startedAt:now,endsAt:now+duration,removedAt:0});
 } else if(q.operation==='treatLahm') {
  // Something of mine given to a friend's Lahm in their hut (Owner, 2026-12-25: the giver's own food, no limit, no reward).
  // It is spent here; the friend's own game gives it to the Lahm when they are next at home (acceptGifts). employeeName: the
  // item. Only what is used up by being given: not a toy, an outfit or a colour pill.
  const item=CARE_ITEMS.find(i=>i.sourceId===q.employeeName);
  if(!item||item.reusable||item.outfit||item.color||!item.available&&!EARNED_CARE.has(item.sourceId))return 'CARE_ITEM_UNAVAILABLE';
  const entry=s.profile.itemInventory.find(i=>i.itemId===item.id);
  if(!entry||entry.quantity<1)return 'CARE_ITEM_REQUIRED';
  entry.quantity--;s.profile.itemInventory=s.profile.itemInventory.filter(i=>i.quantity>0);
 } else if(q.operation==='giveDish') {
  // Dishes of mine sent to a friend (Owner, 2026-12-25): employeeName is the dish, a bar, and how many servings, a hundred
  // at most at a time. They leave my stock here; the friend's game puts them in theirs (acceptGifts).
  const [recipeId,number]=String(q.employeeName??'').split('|'),count=Number(number);
  if(!integer(count,1)||count>GIFT_SERVINGS)return 'INVALID_REQUEST';
  const row=stockEntry(s,recipeId);if(!row||row.servings<count)return 'GIFT_NOT_ENOUGH';
  consumeServingBatch(s,recipeId,count);
 } else if(q.operation==='acceptGifts') {
  // What friends left for me, as the cloud lists it (employeeName, a list): food for one of my Lahm, named by its tag, which
  // it eats now; servings of a dish, which go into my stock (off the counter they are in the fridge). What cannot be given
  // any more (a Lahm no longer there, a dish this game does not know) is passed over, so that the list can be cleared.
  let list;try{list=JSON.parse(q.employeeName);}catch{return 'INVALID_REQUEST';}
  if(!Array.isArray(list)||list.length<1||list.length>GIFTS_AT_ONCE||!list.every(g=>g&&typeof g==='object'&&(g.kind==='care'||g.kind==='dish')))return 'INVALID_REQUEST';
  careReconcile(s,now);
  for(const g of list){
   if(g.kind==='dish'){
    if(typeof g.recipe!=='string'||!Object.prototype.hasOwnProperty.call(MASTERY_BASE_REWARDS,g.recipe)||!integer(g.count,1)||g.count>GIFT_SERVINGS)continue;
    const row=stockEntry(s,g.recipe);if(row)row.servings+=g.count;else s.stock.food.push({recipeId:g.recipe,servings:g.count});
   }else{
    const item=CARE_ITEMS.find(i=>i.sourceId===g.item),pet=e.lahms.find(x=>x.stage>=2&&x.careVersion===1&&lahmTag(x.id)===g.pet);
    if(!item||item.reusable||item.outfit||item.color||!pet)continue;
    CARE_FIELDS.forEach(k=>pet[k]=Math.min(100,pet[k]+item[k]));if(CARE_FIELDS.every(k=>pet[k]>=30))pet.needsRest=false;
   }
  }
 } else if(q.operation==='sendLahm') {
  // employeeName: the friend's player id, a bar, and the name of their restaurant.
  const [place,...rest]=String(q.employeeName??'').split('|'),title=rest.join('|').trim().slice(0,20);
  if(!/^[A-Za-z0-9_-]{8,64}$/.test(place)||place===owner)return 'INVALID_REQUEST';
  if(!p)return 'LAHM_NOT_FOUND';
  if(e.contracts.some(c=>['own','away'].includes(c.kind)&&c.subjectId===p.id&&employeeActive(c,now)))return 'LAHM_AWAY';
  const duration=EMPLOYEE_POLICY.workSeconds[String(p.stage)];
  if(!duration)return 'LAHM_NOT_QUALIFIED';
  if(s.schemaVersion===8&&careRest(p,now))return 'LAHM_NEEDS_REST';
  e.contracts=e.contracts.filter(c=>employeeActive(c,now));
  e.contracts.push({id:q.operationId,workerId:e.nextWorkerId++,kind:'away',subjectId:p.id,name:title||'摩摩餐廳',stage:p.stage,fee:0,workplaceId:place,startedAt:now,endsAt:now+duration,removedAt:0});
 } else if(q.operation==='guestHelpers') {
  // employeeName: everyone helping here now, as the cloud lists them. Those no longer on it have gone home.
  let list;try{list=JSON.parse(q.employeeName);}catch{return 'INVALID_REQUEST';}
  if(!Array.isArray(list)||list.length>5||!list.every(h=>h&&typeof h.id==='string'&&/^[A-Za-z0-9-]{8,64}$/.test(h.id)&&typeof h.from==='string'&&/^[A-Za-z0-9_-]{8,64}$/.test(h.from)&&h.from!==owner&&
    typeof h.name==='string'&&h.name.trim().length>0&&h.name.length<=20&&EMPLOYEE_POLICY.workSeconds[String(h.stage)]&&Number.isFinite(h.endsAt))||new Set(list.map(h=>h.id)).size!==list.length)return 'INVALID_REQUEST';
  for(const c of e.contracts)if(c.kind==='guest'&&employeeActive(c,now)&&!list.some(h=>h.id===c.id))c.removedAt=now;
  e.contracts=e.contracts.filter(c=>employeeActive(c,now));
  for(const h of list){
   const endsAt=Math.min(h.endsAt,now+EMPLOYEE_POLICY.workSeconds[String(h.stage)]);
   if(endsAt>now&&!e.contracts.some(c=>c.id===h.id))e.contracts.push({id:h.id,workerId:e.nextWorkerId++,kind:'guest',subjectId:h.from,name:h.name.trim(),stage:h.stage,fee:0,workplaceId:owner,startedAt:now,endsAt,removedAt:0});
  }
 } else if(q.operation==='renewNpc') {
  // Its own command, so that a repeated hire click can never charge twice.
  const c=e.contracts.find(c=>c.id===q.employeeId&&c.kind==='npc'&&employeeActive(c,now));
  if(!c)return 'EMPLOYEE_NOT_FOUND';
  const offer=EMPLOYEE_POLICY.npcOffers.find(o=>o.id===c.subjectId);
  if(!offer)return 'UNKNOWN_EMPLOYEE_OFFER';
  if(c.endsAt+offer.seconds-now>EMPLOYEE_POLICY.maximumSeconds)return 'EMPLOYEE_RENEWAL_LIMIT';
  if(s.profile.coins<offer.price)return 'INSUFFICIENT_COINS';
  s.profile.coins-=offer.price;c.fee+=offer.price;c.endsAt+=offer.seconds;
 } else if(q.operation==='dismissNpc'||q.operation==='recallLahm') {
  const c=e.contracts.find(c=>c.id===q.employeeId);
  if(!c)return 'EMPLOYEE_NOT_FOUND';
  if(!(q.operation==='dismissNpc'?['npc']:['own','away']).includes(c.kind))return 'EMPLOYEE_KIND_MISMATCH';
  if(employeeActive(c,now))c.removedAt=now;
 } else {const error=careAction(s,q,now,p);if(error)return error;}
 e.receipts.push(q.operationId);if(e.receipts.length>256)e.receipts.shift();
 return null;
}
const EMPLOYEE_OPERATIONS=['adoptLahm','renameLahm','careLahm','hireNpc','renewNpc','assignLahm','dismissNpc','recallLahm','sendLahm','guestHelpers','treatLahm','giveDish','acceptGifts','growLahm','appearanceLahm','playLahm','useLahmItem','careStatus'];

// F9 (2026-12-28): a refusal says why, so that a player's page can keep it (inpage-canonical.js, window.__moleDiag).
function refused(code,error){return {ok:false,code,detail:String(error?.message??error).slice(0,200)};}
function reconcileEconomics(snapshot,endTime,operationId,rules=null) {
  if(rules===null||rules===undefined)rules=ECONOMIC_RULES_BY_VERSION[snapshot?.economicRulesVersion];
  if(!Number.isFinite(endTime)||!Number.isFinite(snapshot.economicThrough)||endTime<snapshot.economicThrough)
    throw new Error('Invalid economic interval: end '+endTime+' before watermark '+snapshot?.economicThrough);
  if(!rules||snapshot.economicRulesVersion!==rules.version||!validTimeZone(snapshot.restaurantTimeZone))
    throw new Error('Unsupported economic authority');
  const startTime=snapshot.economicThrough;
  const summary={coinsEarned:0,completedMeals:0,eventCoinsEarned:0,noActivityReason:'',reconciledSeconds:endTime-startTime,servingsConsumed:0};
  const originalMeals=snapshot.meals.slice();
  const unresolved=[];
  for(const meal of originalMeals) {
    if(!rules.recipes[meal.recipeId])throw new Error('Unknown canonical meal recipe');
    if(meal.finishesAt<=endTime)addCompletedMeals(snapshot,meal.recipeId,1,summary,rules,meal.finishesAt);
    else unresolved.push(meal);
  }
  snapshot.meals=unresolved;

  if(snapshot.isOpen&&endTime>startTime) {
    const layout=rules.layouts[snapshot.layoutId];
    if(!layout)throw new Error('Unknown economic layout');
    let cursor=startTime;
    const storedNextDelivery=snapshot.offlineNextDeliveryAt;
    let nextDelivery=Number.isFinite(storedNextDelivery)&&storedNextDelivery>=startTime-1e-6&&storedNextDelivery>0
      ?Math.max(storedNextDelivery,startTime):0;
    let priorRate=snapshot.offlineRatePerHour||0;
    // Pre-existing online meals have no aggregate delivery cursor. They reduce available seats
    // until their accepted payment deadline; aggregate-origin meals are already represented by
    // offlineNextDeliveryAt and must not be charged against capacity a second time.
    const blockers=originalMeals.filter(meal=>(meal.source!=='offline'||nextDelivery===0)&&meal.finishesAt>startTime);
    while(cursor<endTime) {
      const staffAtSegmentStart=employeeCount(snapshot,cursor);
      const blockBoundary=blockers.filter(meal=>meal.finishesAt>cursor).reduce((value,meal)=>Math.min(value,meal.finishesAt),Infinity);
      const segmentEnd=Math.min(endTime,nextTrafficBoundary(cursor,snapshot.restaurantTimeZone,rules),blockBoundary,employeeBoundary(snapshot,cursor));
      const blocked=blockers.filter(meal=>meal.finishesAt>cursor).length;
      const availableSeats=Math.max(0,layout.seatCapacity-blocked);
      const rate=trafficRateAt(cursor+Math.min(.001,Math.max(0,(segmentEnd-cursor)/2)),snapshot.restaurantTimeZone,rules,snapshot.reputationTenths);
      if(availableSeats===0) { cursor=segmentEnd;nextDelivery=0;priorRate=rate;continue; }
      let recipeId=eligibleRecipe(snapshot,rules);
      if(!recipeId) {nextDelivery=0;priorRate=rate;break;}
      while(recipeId&&cursor<segmentEnd) {
        const recipe=rules.recipes[recipeId];
        const demandInterval=3600/rate;
        const staffCount=snapshot.employees?employeeCount(snapshot,cursor):rules.staffCount;
        const deliveryInterval=staffCount>0?rules.deliverySeconds/staffCount:Infinity;
        const fullCycle=rules.seatTransitionSeconds+rules.deliverySeconds+recipe.eatingDurationSeconds+rules.exitTransitionSeconds;
        const interval=Math.max(demandInterval,deliveryInterval,fullCycle/availableSeats);
        if(!Number.isFinite(interval)) {nextDelivery=0;priorRate=rate;break;}
        if(priorRate!==rate||!nextDelivery){
          nextDelivery=cursor+demandInterval+rules.seatTransitionSeconds+rules.deliverySeconds;
          // A short first request can stop before any delivery. Persist its cadence now,
          // otherwise a later request moves the first delivery forward by the split length.
          if(snapshot.schemaVersion===8)priorRate=rate;
        }
        else if(nextDelivery<cursor)
          nextDelivery=cursor+demandInterval+rules.seatTransitionSeconds+rules.deliverySeconds;
        // Delivery/consumption events are half-open. Admission and a transient service claim
        // alone never change stock; a delivery exactly at the boundary belongs to the next chunk.
        if(nextDelivery>=(snapshot.schemaVersion===8?segmentEnd:segmentEnd-1e-6))break;
        let possible=snapshot.schemaVersion===8?Math.ceil((segmentEnd-nextDelivery)/interval):Math.floor((segmentEnd-1e-6-nextDelivery)/interval)+1;
        if(snapshot.schemaVersion===8){
          // Count the same half-open event times as the single-event guard. Correct the
          // adjacent floating-point quotient using actual event times (no epsilon band).
          if(possible>0&&nextDelivery+(possible-1)*interval>=segmentEnd)possible--;
          if(nextDelivery+possible*interval<segmentEnd)possible++;
        }
        const count=Math.min(stockEntry(snapshot,recipeId).servings,possible);
        if(count<=0)break;
        const firstDelivery=nextDelivery;
        const completed=Math.max(0,Math.min(count,Math.floor((endTime-recipe.eatingDurationSeconds-firstDelivery+1e-9)/interval)+1));
        consumeServingBatch(snapshot,recipeId,count);summary.servingsConsumed+=count;
        if(!Number.isSafeInteger(summary.servingsConsumed))throw new Error('Summary overflow');
        addCompletedMeals(snapshot,recipeId,completed,summary,rules,firstDelivery+recipe.eatingDurationSeconds,interval);
        const sequenceBase=snapshot.offlineSequence;snapshot.offlineSequence+=count;
        if(!Number.isSafeInteger(snapshot.offlineSequence))throw new Error('Offline sequence overflow');
        for(let index=completed;index<count;index++) {
          const deliveredAt=firstDelivery+index*interval;
          snapshot.meals.push({id:`offline-${sequenceBase+index+1}`,recipeId,
            price:recipe.sellPricePerServing,finishesAt:deliveredAt+recipe.eatingDurationSeconds,source:'offline'});
        }
        nextDelivery=firstDelivery+count*interval;priorRate=rate;
        recipeId=eligibleRecipe(snapshot,rules);
        if(count<possible&&recipeId)continue;
        break;
      }
      cursor=segmentEnd;
      if(trafficRateAt(cursor,snapshot.restaurantTimeZone,rules,snapshot.reputationTenths)!==rate||(snapshot.schemaVersion===8?employeeCount(snapshot,cursor)!==staffAtSegmentStart:employeeCount(snapshot,cursor)!==employeeCount(snapshot,cursor-0.000001))){
        if(snapshot.schemaVersion===8){
          // Preserve the restarted aggregate cursor even when a care/expiry boundary is the
          // end of this request. Zero would misclassify already-accounted offline meals as
          // new foreground seat blockers on the next request, changing income by chunk size.
          priorRate=trafficRateAt(cursor,snapshot.restaurantTimeZone,rules,snapshot.reputationTenths);
          nextDelivery=employeeCount(snapshot,cursor)>0?cursor+3600/priorRate+rules.seatTransitionSeconds+rules.deliverySeconds:0;
        }else if(cursor<endTime){nextDelivery=0;priorRate=0;}
      }
    }
    snapshot.offlineNextDeliveryAt=nextDelivery;snapshot.offlineRatePerHour=priorRate;
  } else {
    snapshot.offlineNextDeliveryAt=0;snapshot.offlineRatePerHour=0;
  }
  snapshot.economicThrough=endTime;
  careReconcile(snapshot,endTime);
  if(summary.completedMeals===0&&summary.servingsConsumed===0)
    summary.noActivityReason=!snapshot.isOpen?'restaurant_closed':!eligibleRecipe(snapshot,rules)?'no_eligible_served_stock':'no_completed_activity';
  appendReconciliationReceipt(snapshot,operationId,summary);
  return summary;
}
const RESTAURANT_EXP_THRESHOLDS = [
  0,20,60,130,270,490,780,1150,1590,2120,2700,3340,4040,4800,5620,6500,7440,8440,9500,10600,
  11750,12960,14230,15560,16950,18400,19910,21480,23110,24800,26670,28640,30710,32880,35150,37520,
  39990,42560,45230,48000,50850,53800,56850,60000,63250,66600,70050,73600,77250,81000,84800,88620,
  92460,96320,100200,104100,108020,111960,115920,120000
];
function restaurantLevelForExp(exp) {
  let low=0,high=RESTAURANT_EXP_THRESHOLDS.length-1;
  while(low<=high){const middle=low+Math.floor((high-low)/2);if(RESTAURANT_EXP_THRESHOLDS[middle]<=exp)low=middle+1;else high=middle-1;}
  return Math.max(1,high+1);
}
function reconcileProgression(snapshot) {
  const level=restaurantLevelForExp(snapshot.profile.restaurantExp);
  const changed=snapshot.profile.restaurantLevel!==level;
  snapshot.profile.restaurantLevel=level;
  return changed;
}
// Original own-restaurant events (InfoRestaurantEventObj 200-207) that have original pictures.
// Every half-hour slot is rolled once from its own number: half of the slots have a visitor, drawn from the whole
// table. A slot is answered once whichever answer is chosen; there is no daily quota (Owner, 2026-12-12).
// The client does the same arithmetic (RestaurantEvents.At).
const RESTAURANT_EVENT_SECONDS=1800;
const RESTAURANT_EVENT_PERCENT=50;
const RESTAURANT_EVENTS=Object.freeze({
  200:[[],[{kind:'item',itemId:'cherry-tomato',amount:2},{kind:'item',itemId:'fresh-egg',amount:1}]],
  205:[[],[{kind:'coins',amount:100}],[{kind:'item',itemId:'flour',amount:3}]],
  206:[[],[{kind:'coins',amount:50},{kind:'item',itemId:'apple',amount:3}],[{kind:'exp',amount:20}]],
  207:[[],[{kind:'item',itemId:'strawberry',amount:3}],[{kind:'item',itemId:'strawberry',amount:3}]],
  201:[[],[],[{kind:'item',itemId:'fresh-egg',amount:2},{kind:'item',itemId:'strawberry',amount:1}]],
  202:[[],[],[{kind:'item',itemId:'apple',amount:3},{kind:'item',itemId:'cherry-tomato',amount:1}]],
  203:[[],[],[{kind:'item',itemId:'flour',amount:2},{kind:'item',itemId:'pomegranate',amount:1}]]
});
const RESTAURANT_EVENT_ORDER=Object.freeze([200,205,206,207,201,202,203]);
function restaurantEventAt(seconds) {
  const slot=Math.floor(seconds/RESTAURANT_EVENT_SECONDS);
  let h=slot>>>0;
  h=Math.imul(h^(h>>>16),0x45d9f3b)>>>0;h=Math.imul(h^(h>>>16),0x45d9f3b)>>>0;h=(h^(h>>>16))>>>0;
  const eventId=h%100<RESTAURANT_EVENT_PERCENT?RESTAURANT_EVENT_ORDER[Math.floor(h/100)%RESTAURANT_EVENT_ORDER.length]:0;
  return {slot,eventId};
}
// Original events 1-8 (InfoRestaurantEventObj): what a visitor finds lying in someone else's restaurant (Owner, 2026-12-23).
// Rolled as the own restaurant's events are, a half-hour slot at a time and half of the slots, but from a number of its own,
// so the two do not come and go together. It is the visitor's event: answered once a slot in whichever restaurant they are,
// and the reward is the visitor's. The rewards are the original's. The client does the same arithmetic (RestaurantEvents.VisitAt).
const RESTAURANT_VISIT_EVENTS=Object.freeze({
  1:[[{kind:'coins',amount:50},{kind:'item',itemId:'potato',amount:2}],[{kind:'coins',amount:5}]],
  2:[[{kind:'exp',amount:10}],[{kind:'exp',amount:10}]],
  3:[[{kind:'coins',amount:100}],[{kind:'exp',amount:5}]],
  4:[[{kind:'item',itemId:'cucumber',amount:2},{kind:'item',itemId:'apple',amount:1}],[{kind:'item',itemId:'cucumber',amount:2},{kind:'item',itemId:'apple',amount:1}]],
  5:[[{kind:'coins',amount:200}],[{kind:'exp',amount:15}]],
  6:[[{kind:'coins',amount:100}],[{kind:'exp',amount:15},{kind:'item',itemId:'strawberry',amount:3}]],
  7:[[{kind:'coins',amount:80}],[{kind:'item',itemId:'momo-bean',amount:5}]],
  8:[[{kind:'coins',amount:50}],[{kind:'exp',amount:10},{kind:'item',itemId:'apple',amount:3}]]
});
const RESTAURANT_VISIT_EVENT_ORDER=Object.freeze([1,2,3,4,5,6,7,8]);
function restaurantVisitEventAt(seconds) {
  const slot=Math.floor(seconds/RESTAURANT_EVENT_SECONDS);
  let h=(slot^0x5f3759df)>>>0;
  h=Math.imul(h^(h>>>16),0x45d9f3b)>>>0;h=Math.imul(h^(h>>>16),0x45d9f3b)>>>0;h=(h^(h>>>16))>>>0;
  const eventId=h%100<RESTAURANT_EVENT_PERCENT?RESTAURANT_VISIT_EVENT_ORDER[Math.floor(h/100)%RESTAURANT_VISIT_EVENT_ORDER.length]:0;
  return {slot,eventId};
}
// Original event 100, the wandering magician (Owner's rules, 2026-12-12): he comes when a dish has burnt, outside the
// half-hour draw, and answers count to three a day. Thanked, he gives back everything every burnt dish took. Sent away
// he leaves 20 experience and does not come again for the same dishes.
const MAGICIAN_ID=100,MAGICIAN_DAILY=3,MAGICIAN_EXP=20;
function magicianAt(record,now) {
  const snapshot=record.snapshot,p=zonedParts(now,snapshot.restaurantTimeZone);
  const day=`${p.year}-${String(p.month).padStart(2,'0')}-${String(p.day).padStart(2,'0')}`,state=record.magician;
  const burnt=snapshot.orders.filter(o=>o.hasJob&&now+snapshot.developerOffset>o.startedAt+o.cookSeconds+o.burnSeconds);
  const count=state?.day===day?state.count:0,refused=(state?.orderIds??[]).filter(id=>burnt.some(o=>o.orderId===id));
  return {day,count,burnt,refused,here:count<MAGICIAN_DAILY&&burnt.some(o=>!refused.includes(o.orderId))};
}
// The mystery merchant (original mysticPeople; Owner's terms, 2026-12-16). A contract calls him once. He looks at dishes on the
// counter with more than 200 portions, takes up to 1000, and names at most three prices. The original prices are lost: here he
// pays 0.9 to 1.5 times what the portions would bring at the table, low offers more often, and never less than they cost to make.
// Contracts are earned and never sold: one for every level gained, and now and then from a visitor who was treated well.
// They stay out of the bag's own list, which the client may only reduce.
const MERCHANT=Object.freeze({minimum:201,most:1000,offers:3,low:90,spread:60,margin:105,visitorPercent:20});
function merchantOf(record) {
  const state=record.merchant??{contracts:0,level:record.snapshot.profile.restaurantLevel,offer:null};
  // fertilizer: bags of the home ground's fertiliser (the original's 初級化肥, 190574), which is not sold: it comes the way the
  // contracts do (Owner, 2026-12-24) and, like them, is kept here and not in the bag, which a save from the game may shorten.
  return {contracts:state.contracts,level:state.level,offer:state.offer??null,fertilizer:integer(state.fertilizer)?state.fertilizer:0};
}
// The sixteen original honours (InfoRestaurantUIObj): four lines of four. The rooms an honour unlocked are given outright;
// the visitors' line asks 10/30/80/200 instead of 50/100/300/1000, as they come far less often here (Owner, 2026-12-16);
// whoever has the room already, and the rewards this game has no counterpart for, get the merchant's contracts instead.
const HONORS=Object.freeze([
  [1,'dishes',100,{coins:1000}],[2,'dishes',500,{exp:200}],[3,'dishes',1000,{exp:500}],[4,'dishes',2000,{contracts:3}],
  [5,'revenue',10000,{exp:100}],[6,'revenue',50000,{interior:'1330014'}],[7,'revenue',200000,{interior:'1330015'}],[8,'revenue',500000,{contracts:5}],
  [9,'events',10,{coins:3000}],[10,'events',30,{exp:300}],[11,'events',80,{interior:'1330019'}],[12,'events',200,{interior:'1330020'}],
  [13,'stars',1,{exp:1000}],[14,'stars',3,{interior:'1330024'}],[15,'stars',8,{contracts:5}],[16,'stars',15,{interior:'1330023'}],
  // Ours (Owner, 2026-12-22): six more lines of four, in the original's rhythm of beans, experience, experience, contracts.
  // The last four counts (harvests, burnt dishes, dumpling games, night openings) begin with the update that brought them.
  [17,'guests',100,{coins:2000}],[18,'guests',1000,{exp:300}],[19,'guests',5000,{exp:800}],[20,'guests',20000,{contracts:5}],
  [21,'level',10,{coins:3000}],[22,'level',20,{exp:500}],[23,'level',40,{exp:1500}],[24,'level',60,{contracts:8}],
  [25,'kinds',10,{coins:2000}],[26,'kinds',30,{exp:400}],[27,'kinds',50,{exp:1000}],[28,'kinds',73,{contracts:8}],
  [29,'grown',1,{coins:2000}],[30,'stage4',1,{exp:400}],[31,'lahms',4,{exp:800}],[32,'interiors',10,{contracts:5}],
  [33,'harvests',50,{coins:1500}],[34,'harvests',300,{exp:300}],[35,'harvests',1000,{exp:800}],[36,'harvests',3000,{contracts:5}],
  [37,'abandoned',50,{coins:1000}],[38,'burnt',30,{exp:200}],[39,'dumplings',20,{exp:400}],[40,'nights',30,{contracts:3}]
].map(([id,kind,goal,reward])=>Object.freeze({id,kind,goal,reward})));
const HONOR_ROOM_CONTRACTS=3,HONOR_STAR=5;
// As in the original these rooms are not for sale: the honour is the only way in.
const HONOR_ROOMS=new Set(HONORS.map(h=>h.reward.interior).filter(Boolean));
const honorsOf=record=>({earned:[...(record.honors?.earned??[])],events:record.honors?.events??0,dumplings:record.honors?.dumplings??0});
function honorProgress(record,kind) {
  const {profile,revenue}=record.snapshot,lahms=record.snapshot.employees?.lahms??[];
  switch(kind){
    case 'guests':return record.snapshot.mealsCompleted;
    case 'level':return profile.restaurantLevel;
    case 'kinds':return profile.recipeProgress.filter(r=>r.totalTimesCooked>0).length;
    case 'grown':return lahms.filter(p=>p.stage>=3).length;
    case 'stage4':return lahms.filter(p=>p.stage>=4).length;
    case 'lahms':return lahms.length;
    case 'interiors':return record.snapshot.ownedInteriorIds.length;
    case 'harvests':return profile.harvests??0;
    case 'abandoned':return record.snapshot.abandoned;
    case 'burnt':return profile.burntDishes??0;
    case 'dumplings':return honorsOf(record).dumplings;
    case 'nights':return profile.nightOpenings??0;
  }
  return kind==='dishes'?profile.recipeProgress.reduce((sum,r)=>sum+r.totalTimesCooked,0):kind==='revenue'?revenue:
    kind==='events'?honorsOf(record).events:profile.recipeProgress.filter(r=>masteryStar(r.recipeId,r.totalTimesCooked)>=HONOR_STAR).length;
}
const FERTILIZER_SECONDS=7200;
function creditLevels(record) {
  const merchant=merchantOf(record),level=record.snapshot.profile.restaurantLevel;
  if(level>merchant.level){merchant.contracts+=level-merchant.level;merchant.fertilizer+=level-merchant.level;merchant.level=level;}
  record.merchant=merchant;
}
function portionCost(recipeId) {
  const base=MASTERY_BASE_REWARDS[recipeId];
  const ingredients=Object.entries(RECIPE_INGREDIENTS[recipeId]??{}).reduce((sum,[id,n])=>sum+n*Math.max(0,...Object.values(SHOP_OFFERS).filter(o=>o.itemId===id).map(o=>o.coinPrice/o.quantity)),0);
  return base?(base.coinCost+ingredients)/base.servings:0;
}
function merchantOffer(snapshot,turn) {
  const dishes=assignedRecipeIds(snapshot).filter(id=>(stockEntry(snapshot,id)?.servings??0)>=MERCHANT.minimum&&ECONOMIC_RULES.recipes[id]);
  if(dishes.length===0)return null;
  const recipeId=dishes[Math.floor(Math.random()*dishes.length)],luck=Math.random();
  const usual=ECONOMIC_RULES.recipes[recipeId].sellPricePerServing*(100+coinPercent(masteryProgress(snapshot,recipeId)))/100;
  const percent=Math.max(MERCHANT.low+MERCHANT.spread*luck*luck,MERCHANT.margin*portionCost(recipeId)/usual);
  const count=Math.min(MERCHANT.most,stockEntry(snapshot,recipeId).servings);
  return {recipeId,count,price:Math.ceil(count*usual*percent/100),usual:Math.round(count*usual),turn};
}
const CARE_CANDIDATE=true; // Only the separate, undeployed care candidate generator enables this.
const EMPLOYEE_CANDIDATE=false; // Changed only by the isolated B artifact generator.
const STARTER_INTERIOR='1330004';
const STARTER_GRANT='owner-starter-1330004-20261031';
function grantStarter(snapshot) {
  // No debit and no purchase receipt: this is the approved once-only initial entitlement.
  if(!snapshot.ownedInteriorIds.includes(STARTER_INTERIOR))snapshot.ownedInteriorIds.push(STARTER_INTERIOR);
  snapshot.starterInteriorGrant=STARTER_GRANT;
}
function migrateStarterAtSafePoint(snapshot) {
  if(!LEGACY_INTERIORS.includes(snapshot.layoutId)||snapshot.isOpen||snapshot.orders.length||snapshot.meals.length)return false;
  const count=INTERIOR_LAYOUTS[STARTER_INTERIOR].plateCount;
  const assigned=snapshot.stock.servingRecipeIds.slice(0,count);
  snapshot.stock.servingRecipeIds=assigned;snapshot.stock.assignmentVersion=1;
  snapshot.stock.servingSlots=Array.from({length:count},(_,i)=>assigned[i]??'');
  snapshot.layoutId=STARTER_INTERIOR;snapshot.offlineNextDeliveryAt=0;snapshot.offlineRatePerHour=0;
  return true;
}
function initial(now,timeZone) {
  return { schemaVersion: 6, starterInteriorGrant:STARTER_GRANT, ownedInteriorIds:[STARTER_INTERIOR],interiorPurchaseReceipts:[], profile: { restaurantLevel: 1, restaurantExp: 0, coins: 2000, restaurantName: '摩摩餐廳', recipeProgress: [], itemInventory: [], inventoryTransactionIds: [] },
    layoutId: STARTER_INTERIOR, reputationTenths: 50, isOpen: false,
    stock: { food: [], servingRecipeIds: [], assignmentVersion:1, servingSlots:Array(ORIGINAL_INTERIORS[STARTER_INTERIOR].plateCount).fill('') }, orders: [], meals: [], mealsCompleted: 0, revenue: 0, abandoned: 0, developerOffset:0,
    economicThrough:now,restaurantTimeZone:timeZone,economicRulesVersion:CHRISTMAS_INTERIOR_VERSION,masteryRulesVersion:MASTERY_RULES_VERSION,
    offlineNextDeliveryAt:0,offlineRatePerHour:0,offlineSequence:0,reconciliationReceipts:[],farm:initialFarm(),masteryAllocationReceipts:[] };
}
function migrateSnapshot(value,now,timeZone) {
  const snapshot=clone(value);
  if(!snapshot||![1,2,3,4,5,6,7,8].includes(snapshot.schemaVersion)||!snapshot.profile)return null;
  if(snapshot.schemaVersion===1){snapshot.profile.itemInventory=[];snapshot.profile.inventoryTransactionIds=[];snapshot.schemaVersion=2;}
  if(snapshot.schemaVersion===2){
    if(!validTimeZone(timeZone))return null;
    snapshot.schemaVersion=3;snapshot.economicThrough=now;snapshot.restaurantTimeZone=timeZone;
    snapshot.economicRulesVersion=ECONOMIC_RULES_VERSION;snapshot.offlineNextDeliveryAt=0;snapshot.offlineRatePerHour=0;
    snapshot.offlineSequence=0;snapshot.reconciliationReceipts=[];
  }
  if(snapshot.schemaVersion===3){snapshot.farm=initialFarm();snapshot.schemaVersion=4;}
  if(snapshot.schemaVersion===4){
    for(const row of snapshot.profile.recipeProgress??[]){
      row.currentMasteryLevel=Math.min(10,Math.max(row.currentMasteryLevel,masteryStar(row.recipeId,row.totalTimesCooked)));
      Object.assign(row,{expFocus:0,coinFocus:0,servingFocus:0,balanced:0,unallocated:row.currentMasteryLevel,
        expCarry:0,servingCarry:0,coinCarry:0});
    }
    for(const order of snapshot.orders??[]){
      order.orderId=`legacy-${order.stoveId}-${order.recipeId}-${order.startedAt??0}`;
      order.masteryThresholds=MASTERY_THRESHOLDS[order.recipeId]??order.masteryThresholds;
      order.masteryExpPercent=0;order.masteryServingPercent=0;order.masteryRulesVersion=MASTERY_LEGACY_ORDER_VERSION;
    }
    // The old price field may contain an untrusted client value. Preserve meal identity and
    // deadline while normalizing its base-price provenance to the immutable economic rules.
    const rules=ECONOMIC_RULES_BY_VERSION[snapshot.economicRulesVersion];
    for(const meal of snapshot.meals??[])if(rules?.recipes[meal.recipeId])meal.price=rules.recipes[meal.recipeId].sellPricePerServing;
    snapshot.masteryRulesVersion=MASTERY_RULES_VERSION;
    snapshot.masteryAllocationReceipts=[];snapshot.schemaVersion=5;
  }
  if(snapshot.schemaVersion===5){
    // The two legacy capacities and all economic rates are identical across these versions.
    // Ownership is added without assigning an original identity or charging any migration fee.
    snapshot.ownedInteriorIds=[...LEGACY_INTERIORS];snapshot.interiorPurchaseReceipts=[];
    snapshot.economicRulesVersion=INTERIOR_RULES_VERSION;snapshot.schemaVersion=6;
  }
  // Normalize old receipts to the same canonical key order used by the client and Cloud Save.
  for(const receipt of snapshot.reconciliationReceipts??[]){const old=receipt.summary;if(old)receipt.summary={coinsEarned:old.coinsEarned,completedMeals:old.completedMeals,eventCoinsEarned:old.eventCoinsEarned??0,noActivityReason:old.noActivityReason,reconciledSeconds:old.reconciledSeconds,servingsConsumed:old.servingsConsumed};}
  // Only unresolved activity is reconciled under the approved event version; paid history is not replayed.
  if(snapshot.economicRulesVersion===INTERIOR_RULES_VERSION)snapshot.economicRulesVersion=CHRISTMAS_INTERIOR_VERSION;
  if(snapshot.economicRulesVersion===EMPLOYEE_RULES_VERSION)snapshot.economicRulesVersion=CHRISTMAS_EMPLOYEE_VERSION;
  // The star counts are one curve by cook time (Owner F6, 2026-12-27; Tools/AuthorMasteryThresholds.cjs). Nothing is lost: a star
  // had stays, one the counts now give is added with its point to allocate, and a pot on the stove carries the counts of now.
  for(const row of snapshot.profile.recipeProgress??[]){
    if(!MASTERY_THRESHOLDS[row.recipeId]||!integer(row.currentMasteryLevel)||!integer(row.unallocated)||!integer(row.totalTimesCooked))continue;
    const star=Math.min(10,masteryStar(row.recipeId,row.totalTimesCooked));
    if(star>row.currentMasteryLevel){row.unallocated+=star-row.currentMasteryLevel;row.currentMasteryLevel=star;}
  }
  for(const order of snapshot.orders??[])
    if(order&&order.masteryRulesVersion===MASTERY_RULES_VERSION&&MASTERY_THRESHOLDS[order.recipeId])order.masteryThresholds=[...MASTERY_THRESHOLDS[order.recipeId]];
  return snapshot;
}
function integer(n, min = 0) { return Number.isSafeInteger(n) && n >= min; }
function valid(snapshot) {
  if (!snapshot || ![6,7,8].includes(snapshot.schemaVersion) || ((snapshot.schemaVersion===8)!==(snapshot.economicRulesVersion===CARE_VERSION)) || !interiorStateValid(snapshot) || (snapshot.schemaVersion>=7&&!employeeValid(snapshot.employees)) || (snapshot.schemaVersion===8&&(snapshot.economicRulesVersion!==CARE_VERSION||!snapshot.employees.lahms.every(careValid))) || snapshot.masteryRulesVersion!==MASTERY_RULES_VERSION ||
      !snapshot.profile || !snapshot.stock || !farmValid(snapshot.farm)) return false;
  const p = snapshot.profile, s = snapshot.stock,economicRules=ECONOMIC_RULES_BY_VERSION[snapshot.economicRulesVersion];
  if (!Number.isFinite(snapshot.developerOffset) || snapshot.developerOffset < 0) return false;
  if (!Number.isFinite(snapshot.economicThrough)||snapshot.economicThrough<=0||!validTimeZone(snapshot.restaurantTimeZone)||
      !economicRules||
      !Number.isFinite(snapshot.offlineNextDeliveryAt)||snapshot.offlineNextDeliveryAt<0||
      !Number.isFinite(snapshot.offlineRatePerHour)||snapshot.offlineRatePerHour<0||!integer(snapshot.offlineSequence)||
      !Array.isArray(snapshot.reconciliationReceipts)||snapshot.reconciliationReceipts.length>RECONCILIATION_RECEIPT_LIMIT) return false;
  if(!snapshot.reconciliationReceipts.every(receipt=>receipt&&typeof receipt.operationId==='string'&&receipt.operationId.length>=16&&receipt.operationId.length<=80&&
      receipt.summary&&Number.isFinite(receipt.summary.reconciledSeconds)&&receipt.summary.reconciledSeconds>=0&&
      integer(receipt.summary.completedMeals)&&integer(receipt.summary.servingsConsumed)&&integer(receipt.summary.coinsEarned)&&integer(receipt.summary.eventCoinsEarned)&&receipt.summary.eventCoinsEarned<=receipt.summary.coinsEarned&&
      typeof receipt.summary.noActivityReason==='string')||
      new Set(snapshot.reconciliationReceipts.map(receipt=>receipt.operationId)).size!==snapshot.reconciliationReceipts.length)return false;
  if(!Array.isArray(snapshot.masteryAllocationReceipts)||snapshot.masteryAllocationReceipts.length>MASTERY_ALLOCATION_RECEIPT_LIMIT||
      !snapshot.masteryAllocationReceipts.every(id=>typeof id==='string'&&id.length>=16&&id.length<=80)||
      new Set(snapshot.masteryAllocationReceipts).size!==snapshot.masteryAllocationReceipts.length)return false;
  if (!integer(p.coins) || !integer(p.restaurantExp) || !integer(p.restaurantLevel, 1) ||
      p.restaurantLevel !== restaurantLevelForExp(p.restaurantExp) ||
      !integer(snapshot.reputationTenths) || snapshot.reputationTenths > 1000 || typeof snapshot.isOpen !== 'boolean' ||
      !INTERIOR_LAYOUTS[snapshot.layoutId]) return false;
  if (p.restaurantName !== undefined && (typeof p.restaurantName !== 'string' || p.restaurantName.length < 1 ||
      p.restaurantName.length > 20 || p.restaurantName.trim() !== p.restaurantName || /[\u0000-\u001f\u007f-\u009f]/.test(p.restaurantName))) return false;
  // The player's own name; empty until they have chosen one.
  if (p.playerName !== undefined && (typeof p.playerName !== 'string' || p.playerName.length > 10 ||
      p.playerName.trim() !== p.playerName || /[\u0000-\u001f\u007f-\u009f]/.test(p.playerName))) return false;
  // The Mole's colour, 0xRRGGBB, or -1 before the player has chosen one.
  // Counted by the game for the honours of 2026-12-22; a save from before has none of them.
  for (const count of ['harvests','burntDishes','nightOpenings']) if (p[count] !== undefined && !integer(p[count])) return false;
  if (p.moleColor !== undefined && !(Number.isInteger(p.moleColor) && p.moleColor >= -1 && p.moleColor <= 0xFFFFFF)) return false;
  if (![p.recipeProgress, p.itemInventory, p.inventoryTransactionIds, s.food, s.servingRecipeIds, snapshot.orders, snapshot.meals].every(Array.isArray)) return false;
  if (s.food.length > 500 || snapshot.orders.length > INTERIOR_LAYOUTS[snapshot.layoutId].stoveIds.length || snapshot.meals.length > 100 || p.recipeProgress.length > 500 || p.itemInventory.length > 3000 || p.inventoryTransactionIds.length > INVENTORY_RECEIPT_LIMIT) return false;
  if(!p.itemInventory.every(i=>i&&ITEM_IDS.has(i.itemId)&&integer(i.quantity,1))||new Set(p.itemInventory.map(i=>i.itemId)).size!==p.itemInventory.length)return false;
  if(!p.inventoryTransactionIds.every(id=>typeof id==='string'&&id.length>=1&&id.length<=100)||new Set(p.inventoryTransactionIds).size!==p.inventoryTransactionIds.length)return false;
  if(p.hut!==undefined&&!validHut(p))return false;
  if(p.moleSuit!==undefined&&(typeof p.moleSuit!=='string'||!validSuit(p)))return false;
  if(p.moleClothes!==undefined&&(typeof p.moleClothes!=='string'||!validClothes(p)))return false;
  if (!s.food.every(f => typeof f.recipeId === 'string' && f.recipeId.length <= 100 && integer(f.servings, 1))) return false;
  if (new Set(s.food.map(f => f.recipeId)).size !== s.food.length || new Set(s.servingRecipeIds).size !== s.servingRecipeIds.length) return false;
  if (s.servingRecipeIds.length > INTERIOR_LAYOUTS[snapshot.layoutId].plateCount ||
      !s.servingRecipeIds.every(id => s.food.some(f => f.recipeId === id))) return false;
  if(snapshot.meals.length>economicRules.layouts[snapshot.layoutId].seatCapacity)return false;
  const assignmentVersion=s.assignmentVersion??0;
  if (![0,1].includes(assignmentVersion)) return false;
  if (assignmentVersion===1 && (!Array.isArray(s.servingSlots) ||
      s.servingSlots.length!==INTERIOR_LAYOUTS[snapshot.layoutId].plateCount ||
      !s.servingSlots.every(id=>typeof id==='string') ||
      JSON.stringify(s.servingSlots.filter(id=>id!==''))!==JSON.stringify(s.servingRecipeIds))) return false;
  if (!p.recipeProgress.every(r => typeof r.recipeId === 'string' && integer(r.totalTimesCooked) &&
      integer(r.currentMasteryLevel) && r.currentMasteryLevel<=10 &&
      ['expFocus','coinFocus','servingFocus','balanced','unallocated'].every(key=>integer(r[key])&&r[key]<=10) &&
      ['expCarry','servingCarry','coinCarry'].every(key=>integer(r[key])&&r[key]<100) &&
      r.expFocus+r.coinFocus+r.servingFocus+r.balanced+r.unallocated===r.currentMasteryLevel &&
      r.currentMasteryLevel>=masteryStar(r.recipeId,r.totalTimesCooked)) ||
      new Set(p.recipeProgress.map(r=>r.recipeId)).size!==p.recipeProgress.length) return false;
  if (new Set(snapshot.orders.map(o => o.stoveId)).size !== snapshot.orders.length||
      new Set(snapshot.orders.map(o => o.orderId)).size !== snapshot.orders.length) return false;
  if (!snapshot.orders.every(o => INTERIOR_LAYOUTS[snapshot.layoutId].stoveIds.includes(o.stoveId) &&
      typeof o.orderId==='string'&&o.orderId.length>=16&&o.orderId.length<=200&&typeof o.recipeId === 'string' &&
      integer(o.completedSteps) && Array.isArray(o.steps) && o.completedSteps <= o.steps.length && integer(o.yield,1) &&
      integer(o.experience) && integer(o.cookSeconds,1) && integer(o.burnSeconds) && Array.isArray(o.masteryThresholds) &&
      [MASTERY_RULES_VERSION,MASTERY_LEGACY_ORDER_VERSION].includes(o.masteryRulesVersion) &&
      (o.masteryRulesVersion===MASTERY_LEGACY_ORDER_VERSION
        ? o.masteryExpPercent===0&&o.masteryServingPercent===0
        : o.yield===MASTERY_BASE_REWARDS[o.recipeId]?.servings&&o.experience===MASTERY_BASE_REWARDS[o.recipeId]?.experience) &&
      integer(o.masteryExpPercent) && o.masteryExpPercent<=50 &&
      integer(o.masteryServingPercent) && o.masteryServingPercent<=100 &&
      JSON.stringify(o.masteryThresholds)===JSON.stringify(MASTERY_THRESHOLDS[o.recipeId]) &&
      o.steps.every(s => typeof s.label === 'string' && Number.isFinite(s.duration) && s.duration > 0) &&
      (!o.hasJob || (o.completedSteps === o.steps.length && Number.isFinite(o.startedAt) && o.startedAt > 0)) &&
      (!o.actionRunning || (!o.hasJob && o.completedSteps<o.steps.length && Number.isFinite(o.actionElapsed) && o.actionElapsed>=0 &&
        o.actionElapsed<o.steps[o.completedSteps].duration && Number.isFinite(o.actionFinishesAt) && o.actionFinishesAt>0)))) return false;
  if (!snapshot.meals.every(m => typeof m.id === 'string' && typeof m.recipeId === 'string' && economicRules.recipes[m.recipeId] &&
      m.price===economicRules.recipes[m.recipeId].sellPricePerServing &&
      Number.isFinite(m.finishesAt) && m.finishesAt > 0 && (m.source===undefined||m.source===null||m.source===''||m.source==='offline'))) return false;
  return new Set(snapshot.meals.map(m => m.id)).size === snapshot.meals.length &&
    ['revenue','mealsCompleted','abandoned'].every(k => integer(snapshot[k]));
}
function masterySaveTransition(before,after) {
  const previous=new Map(before.profile.recipeProgress.map(row=>[row.recipeId,row]));
  const incoming=new Map(after.profile.recipeProgress.map(row=>[row.recipeId,row]));
  for(const recipeId of previous.keys())if(!incoming.has(recipeId))return false;
  for(const [recipeId,row] of incoming){
    const old=previous.get(recipeId),oldStar=old?.currentMasteryLevel??0;
    if(row.totalTimesCooked<(old?.totalTimesCooked??0)||
        row.currentMasteryLevel!==Math.max(oldStar,masteryStar(recipeId,row.totalTimesCooked)))return false;
    if(['expFocus','coinFocus','servingFocus','balanced'].some(key=>row[key]!== (old?.[key]??0)))return false;
    if(row.unallocated!==(old?.unallocated??0)+row.currentMasteryLevel-oldStar)return false;
    if(row.totalTimesCooked===(old?.totalTimesCooked??0)&&
        (row.expCarry!==(old?.expCarry??0)||row.servingCarry!==(old?.servingCarry??0)))return false;
    if(after.mealsCompleted===before.mealsCompleted&&row.coinCarry!==(old?.coinCarry??0))return false;
  }
  return true;
}
function masteryCollectionTransition(before,after,trustedEnd) {
  const remaining=new Set(after.orders.map(order=>order.orderId));
  const removed=before.orders.filter(order=>!remaining.has(order.orderId));
  const prior=new Map(before.profile.recipeProgress.map(row=>[row.recipeId,row]));
  const actual=new Map(after.profile.recipeProgress.map(row=>[row.recipeId,row]));
  // At most three canonical stoves can have been removed in one save. Try only subsets of
  // those accepted order identities; a newly submitted order cannot fund its own collection.
  for(let mask=0;mask<2**removed.length;mask++){
    const expected=new Map([...prior].map(([id,row])=>[id,{...row}]));
    const produced=new Map();let earnedExp=0,possible=true,collections=0;
    for(let index=0;index<removed.length;index++){
      if(!(mask&(1<<index)))continue;
      const order=removed[index];collections++;
      const readyAt=order.startedAt+order.cookSeconds;
      const burnedAt=readyAt+order.burnSeconds;
      if(!order.hasJob||!Number.isFinite(readyAt)||!Number.isFinite(burnedAt)||
          readyAt>trustedEnd+after.developerOffset+1||
          before.economicThrough+before.developerOffset>burnedAt+1){possible=false;break;}
      const row=expected.get(order.recipeId)??{recipeId:order.recipeId,totalTimesCooked:0,currentMasteryLevel:0,
        expFocus:0,coinFocus:0,servingFocus:0,balanced:0,unallocated:0,expCarry:0,servingCarry:0,coinCarry:0};
      const servingHundredths=order.yield*order.masteryServingPercent+row.servingCarry;
      const expHundredths=order.experience*order.masteryExpPercent+row.expCarry;
      const completed=row.totalTimesCooked+1;
      const oldStar=row.currentMasteryLevel;
      const star=Math.max(oldStar,masteryStar(order.recipeId,completed));
      const starExp=5*(star*(star+1)-oldStar*(oldStar+1));
      // At 5 stars and more each pot gives the original's 5-star reward besides (Owner F6, 2026-12-27).
      const five=oldStar>=5?MASTERY_FIVE_STAR[order.recipeId]:null;
      const servings=order.yield+Math.floor(servingHundredths/100)+(five?.servings??0);
      const experience=order.experience+Math.floor(expHundredths/100)+starExp+(five?.exp??0);
      if(![servingHundredths,expHundredths,completed,star,starExp,servings,experience,
           earnedExp+experience,(produced.get(order.recipeId)??0)+servings].every(Number.isSafeInteger)){
        possible=false;break;
      }
      row.totalTimesCooked=completed;row.currentMasteryLevel=star;row.unallocated+=star-oldStar;
      row.expCarry=expHundredths%100;row.servingCarry=servingHundredths%100;
      expected.set(order.recipeId,row);
      produced.set(order.recipeId,(produced.get(order.recipeId)??0)+servings);
      earnedExp+=experience;
    }
    if(!possible||expected.size!==actual.size)continue;
    if([...expected].some(([id,row])=>{
      const submitted=actual.get(id);
      return !submitted||['totalTimesCooked','currentMasteryLevel','unallocated','expCarry','servingCarry']
        .some(key=>submitted[key]!==row[key]);
    }))continue;
    if(collections===0&&removed.length===0)return true;
    if(after.profile.restaurantExp!==before.profile.restaurantExp+earnedExp)continue;
    const beforeFood=new Map(before.stock.food.map(row=>[row.recipeId,row.servings]));
    const afterFood=new Map(after.stock.food.map(row=>[row.recipeId,row.servings]));
    let consumed=0;
    for(const id of new Set([...beforeFood.keys(),...afterFood.keys(),...produced.keys()])){
      const used=(beforeFood.get(id)??0)+(produced.get(id)??0)-(afterFood.get(id)??0);
      if(!Number.isSafeInteger(used)||used<0){possible=false;break;}
      consumed+=used;
    }
    const delivered=after.mealsCompleted+after.meals.length-before.mealsCompleted-before.meals.length;
    if(possible&&Number.isSafeInteger(consumed)&&Number.isSafeInteger(delivered)&&consumed===delivered)return true;
  }
  return false;
}
function watermarkRefusal(before,after,trustedEnd) {
  for(const key of ['restaurantTimeZone','economicRulesVersion','masteryRulesVersion','offlineSequence','offlineNextDeliveryAt','offlineRatePerHour'])
    if(after[key]!==before[key])return key+' '+after[key]+' not '+before[key];
  if(JSON.stringify(after.masteryAllocationReceipts)!==JSON.stringify(before.masteryAllocationReceipts))return 'masteryAllocationReceipts';
  if(JSON.stringify(after.reconciliationReceipts)!==JSON.stringify(before.reconciliationReceipts))return 'reconciliationReceipts';
  if(after.economicThrough<before.economicThrough)return 'economicThrough '+after.economicThrough+' behind record '+before.economicThrough;
  return 'economicThrough '+after.economicThrough+' ahead of rules clock '+trustedEnd;
}
// Why the last foregroundPaymentTransition said no, for the refusal (F9).
let paymentRefusal='';
function foregroundPaymentTransition(before,after,trustedEnd) {
  const no=reason=>{paymentRefusal=reason;return false;};
  const rules=ECONOMIC_RULES_BY_VERSION[before.economicRulesVersion];
  if(!rules)return no('no rules for '+before.economicRulesVersion);
  const submitted=new Map(after.meals.map(meal=>[meal.id,meal]));
  const removed=[];
  for(const meal of before.meals){
    const retained=submitted.get(meal.id);
    if(!retained){
      if(meal.finishesAt>after.economicThrough+1e-6||meal.finishesAt>trustedEnd+1)return no('meal '+meal.id+' gone at '+after.economicThrough+' before it finishes at '+meal.finishesAt);
      removed.push(meal);
    }else if(retained.recipeId!==meal.recipeId||retained.price!==meal.price||
        retained.finishesAt!==meal.finishesAt||(retained.source??'')!==(meal.source??''))return no('meal '+meal.id+' changed');
  }
  const replay=clone(before);
  const summary={completedMeals:0,coinsEarned:0};
  try {
    // This is the same canonical per-recipe payment path used by closed-app reconciliation.
    for(const meal of removed)addCompletedMeals(replay,meal.recipeId,1,summary,rules,meal.finishesAt);
  } catch(error) {return no('replay failed: '+error.message);}
  if(after.mealsCompleted!==replay.mealsCompleted||after.revenue!==replay.revenue)return no('meals '+after.mealsCompleted+' revenue '+after.revenue+', rules '+replay.mealsCompleted+' '+replay.revenue);
  const expectedCarry=new Map(replay.profile.recipeProgress.map(row=>[row.recipeId,row.coinCarry]));
  if(after.profile.recipeProgress.some(row=>row.coinCarry!==(expectedCarry.get(row.recipeId)??0)))return no('coin carry');
  if(removed.length===0)return true;
  const existingOrders=new Set(before.orders.map(order=>order.orderId));
  let startedCost=0;
  for(const order of after.orders){
    if(existingOrders.has(order.orderId))continue;
    const coinCost=MASTERY_BASE_REWARDS[order.recipeId]?.coinCost;
    if(!integer(coinCost)||!Number.isSafeInteger(startedCost+coinCost))return no('cost of order '+order.orderId);
    startedCost+=coinCost;
  }
  return after.profile.coins===replay.profile.coins-startedCost||no('beans '+after.profile.coins+', rules '+(replay.profile.coins-startedCost));
}
function masteryOrderTransition(before,after) {
  const previous=new Map(before.orders.map(order=>[order.stoveId,order]));
  const previousIds=new Map(before.orders.map(order=>[order.orderId,order]));
  for(const order of after.orders){
    const old=previous.get(order.stoveId);
    if(previousIds.has(order.orderId)&&previousIds.get(order.orderId).stoveId!==order.stoveId)return false;
    const same=old&&old.orderId===order.orderId&&old.recipeId===order.recipeId&&
      (!old.hasJob||order.hasJob&&old.startedAt===order.startedAt);
    if(old&&old.orderId===order.orderId&&!same)return false;
    if(same){
      if(['yield','experience','masteryExpPercent','masteryServingPercent','masteryRulesVersion'].some(key=>old[key]!==order[key])||
          JSON.stringify(old.masteryThresholds)!==JSON.stringify(order.masteryThresholds))return false;
    }else{
      const progress=masteryProgress(before,order.recipeId);
      if(order.masteryRulesVersion!==MASTERY_RULES_VERSION||
          order.masteryExpPercent!==masteryPercent(progress,'exp')||
          order.masteryServingPercent!==masteryPercent(progress,'serving'))return false;
    }
  }
  return true;
}
function response(record,summary=null,economicClock=false) {
  return { ok: true, serverTime:economicClock?record.snapshot.economicThrough:Date.now()/1000, sessionId: record.sessionId, revision: record.revision,
    snapshot: record.snapshot, claimedGrantIds: record.claimedGrantIds, reconciliationSummary:summary, cookingDiscardReceipts:record.cookingDiscardReceipts??[], restaurantEventSlot:record.restaurantEventSlot??-1, visitEventSlot:record.visitEventSlot??-1,
    magician:record.magician??{day:'',count:0,orderIds:[]},merchant:merchantOf(record),honors:honorsOf(record),
    eventPoints:integer(record.eventPoints)?record.eventPoints:0,gourmet:record.gourmet??null,
    preorders:preordersOf(record).orders,preorder:record.preorder??null };
}
module.exports = async ({ params, context }) => {
  const environment = ENVIRONMENTS[context.environmentId];
  if (context.projectId !== PROJECT || !environment || !context.playerId) return { ok:false, code:'WRONG_ENVIRONMENT' };
  let request;
  try { request = JSON.parse(params.request); } catch { return {ok:false,code:'INVALID_REQUEST'}; }
  if (!request || typeof request.operationId !== 'string' || !/^[a-zA-Z0-9-]{16,80}$/.test(request.operationId)) return {ok:false,code:'INVALID_REQUEST'};
  if(request.operation==='begin'&&!validTimeZone(request.timeZone))return {ok:false,code:'TIMEZONE_REQUIRED'};
  const trustedEnd=Date.now()/1000;
  const api = new DataApi(context);
  // Every retry re-reads the same item and revalidates ownership/revision. Never force overwrite.
  for (let attempt=0; attempt<4; attempt++) {
    const result = await api.getProtectedItems(context.projectId, context.playerId, [KEY]);
    const item = result.data.results.find(i => i.key === KEY);
    let record = item ? clone(item.value) : { schemaVersion:1, revision:0, sessionId:'', loginIds:[], claimedGrantIds:[], snapshot:initial(trustedEnd,request.timeZone), lastOperation:'' };
    let acceptedSummary=null;eventServingsSold=0;
    if (record.schemaVersion !== 1) return {ok:false,code:'UNSUPPORTED_SCHEMA'};
    const migrated=migrateSnapshot(record.snapshot,trustedEnd,request.timeZone);if(!migrated)return {ok:false,code:'CLIENT_UPDATE_REQUIRED'};record.snapshot=migrated;
    if((EMPLOYEE_CANDIDATE||CARE_CANDIDATE)&&record.snapshot.schemaVersion===6){
      try{reconcileEconomics(record.snapshot,trustedEnd,'employee-migration-'+request.operationId);}catch(e){return refused('ECONOMIC_RECONCILIATION_FAILED',e);}
      record.snapshot.schemaVersion=7;record.snapshot.employees=initialEmployees(context.playerId);record.snapshot.economicRulesVersion=CHRISTMAS_EMPLOYEE_VERSION;
    }
    if(CARE_CANDIDATE&&record.snapshot.schemaVersion===7){
      try{reconcileEconomics(record.snapshot,trustedEnd,'care-migration-'+request.operationId);}catch(e){return refused('ECONOMIC_RECONCILIATION_FAILED',e);}
      for(const p of record.snapshot.employees.lahms)careInitialize(p,trustedEnd);
      record.snapshot.schemaVersion=8;record.snapshot.economicRulesVersion=CARE_VERSION;
    }
    // Pre-correction saves may carry an arbitrarily long transaction list. Retain the newest
    // practical replay window before validating and persisting the canonical snapshot.
    compactLegacyReceipts(record.snapshot.profile);
    refreshPreorders(record,trustedEnd);
    if (request.operation === 'begin') {
      grantStarter(record.snapshot);
      reconcileProgression(record.snapshot);
      if(!valid(record.snapshot))return {ok:false,code:'INVALID_SNAPSHOT'};
      if (record.loginIds.includes(request.operationId))
        return record.lastLogin === request.operationId ? response(record,reconciliationReceipt(record.snapshot,request.operationId),true) : {ok:false,code:'INVALID_SESSION'};
      let summary;
      try {summary=reconcileEconomics(record.snapshot,trustedEnd,request.operationId);} catch(e){return refused('ECONOMIC_RECONCILIATION_FAILED',e);}
      migrateStarterAtSafePoint(record.snapshot);
      record.sessionId = request.operationId + '-' + (record.revision + 1); record.lastLogin = request.operationId;
      record.loginIds.push(request.operationId);
      // Keep all login operation IDs: retries of superseded logins cannot steal a newer session.
      if (record.loginIds.length > 10000) return {ok:false,code:'LOGIN_HISTORY_LIMIT'};
      acceptedSummary=summary;
    } else {
      if (request.operation === 'end' && record.sessionId === '' && record.lastOperation === request.operationId &&
          record.endedSessionId === request.sessionId) return response(record);
      if (!item || !record.sessionId || request.sessionId !== record.sessionId) return {ok:false,code:'INVALID_SESSION'};
      if (request.operation === 'heartbeat' || request.operation === 'load') return response(record);
      const discardReceipt=(record.cookingDiscardReceipts??[]).find(r=>r.operationId===request.operationId);
      if(discardReceipt)return request.operation==='discardCooking'&&discardReceipt.stoveId===request.stoveId&&discardReceipt.orderId===request.orderId
        ?response(record):{ok:false,code:'INVALID_REQUEST'};
      const priorSummary=reconciliationReceipt(record.snapshot,request.operationId);
      if(priorSummary)return response(record,priorSummary,request.operation==='reconcile');
      if(record.snapshot.farm.transactionIds.includes(request.operationId))return response(record);
      if(record.snapshot.masteryAllocationReceipts.includes(request.operationId))return response(record);
      if(record.snapshot.interiorPurchaseReceipts.includes(request.operationId))return response(record);
      if(record.snapshot.employees?.receipts.includes(request.operationId))return response(record);
      if (record.lastOperation === request.operationId) return response(record);
      if (request.revision !== record.revision) return {ok:false,code:'REVISION_CONFLICT'};
      if (request.operation === 'save') {
        if(request.snapshot?.schemaVersion!==record.snapshot.schemaVersion||request.snapshot.economicRulesVersion!==record.snapshot.economicRulesVersion)return {ok:false,code:'CLIENT_UPDATE_REQUIRED'};
        const reconciled=migrateSnapshot(request.snapshot,trustedEnd,request.timeZone);
        if (!reconciled?.profile || !integer(reconciled.profile.restaurantExp)) return {ok:false,code:'INVALID_SNAPSHOT'};
        const mealRules=ECONOMIC_RULES_BY_VERSION[reconciled.economicRulesVersion];
        for(const meal of reconciled.meals??[])
          if(mealRules?.recipes[meal.recipeId])meal.price=mealRules.recipes[meal.recipeId].sellPricePerServing;
        reconcileProgression(reconciled);
        if (!valid(reconciled)) return {ok:false,code:'INVALID_SNAPSHOT'};
        if(!employeeEqual(reconciled.employees??null,record.snapshot.employees??null))return {ok:false,code:'INVALID_EMPLOYEE_STATE'};
        if((reconciled.starterInteriorGrant??null)!==(record.snapshot.starterInteriorGrant??null))return {ok:false,code:'INVALID_INTERIOR_STATE'};
        if(JSON.stringify(reconciled.ownedInteriorIds)!==JSON.stringify(record.snapshot.ownedInteriorIds)||
           JSON.stringify(reconciled.interiorPurchaseReceipts)!==JSON.stringify(record.snapshot.interiorPurchaseReceipts))
          return {ok:false,code:'INVALID_INTERIOR_STATE'};
        if(reconciled.layoutId!==record.snapshot.layoutId &&
          (!LEGACY_INTERIORS.includes(reconciled.layoutId)||!LEGACY_INTERIORS.includes(record.snapshot.layoutId)))
          return {ok:false,code:'INTERIOR_APPLY_REQUIRED'};
        if(!masterySaveTransition(record.snapshot,reconciled))return {ok:false,code:'UNAUTHORIZED_MASTERY_MUTATION'};
        if(!masteryOrderTransition(record.snapshot,reconciled))return {ok:false,code:'UNAUTHORIZED_MASTERY_ORDER'};
        if(!masteryCollectionTransition(record.snapshot,reconciled,trustedEnd))
          return {ok:false,code:'UNAUTHORIZED_MASTERY_COLLECTION'};
        if(!foregroundPaymentTransition(record.snapshot,reconciled,trustedEnd))
          return refused('UNAUTHORIZED_CUSTOMER_PAYMENT',paymentRefusal);
        if(record.snapshot.stock.assignmentVersion===1 && request.snapshot.stock.assignmentVersion!==1)
          return {ok:false,code:'CLIENT_UPDATE_REQUIRED'};
        if(!farmEqual(reconciled.farm,record.snapshot.farm))return {ok:false,code:'UNAUTHORIZED_FARM_MUTATION'};
        if(JSON.stringify(reconciled.profile.inventoryTransactionIds)!==JSON.stringify(record.snapshot.profile.inventoryTransactionIds) ||
            !inventoryCannotIncrease(record.snapshot.profile.itemInventory,reconciled.profile.itemInventory))
          return {ok:false,code:'UNAUTHORIZED_INVENTORY_MUTATION'};
        if(reconciled.restaurantTimeZone!==record.snapshot.restaurantTimeZone||
            reconciled.economicRulesVersion!==record.snapshot.economicRulesVersion||
            reconciled.masteryRulesVersion!==record.snapshot.masteryRulesVersion||
            JSON.stringify(reconciled.masteryAllocationReceipts)!==JSON.stringify(record.snapshot.masteryAllocationReceipts)||
            JSON.stringify(reconciled.reconciliationReceipts)!==JSON.stringify(record.snapshot.reconciliationReceipts)||
            reconciled.offlineSequence!==record.snapshot.offlineSequence||
            reconciled.offlineNextDeliveryAt!==record.snapshot.offlineNextDeliveryAt||
            reconciled.offlineRatePerHour!==record.snapshot.offlineRatePerHour||
            reconciled.economicThrough<record.snapshot.economicThrough||reconciled.economicThrough>trustedEnd+1)
          return refused('INVALID_ECONOMIC_WATERMARK',watermarkRefusal(record.snapshot,reconciled,trustedEnd));
        if(reconciled.isOpen!==record.snapshot.isOpen||reconciled.layoutId!==record.snapshot.layoutId||
            reconciled.economicThrough>record.snapshot.economicThrough+1e-6) {
          // A foreground simulation or topology/open-state transition supersedes the aggregate
          // cadence. Keep the accepted economic watermark, but restart future offline delivery
          // from its canonical persisted meals so no unresolved seat time is skipped.
          reconciled.offlineNextDeliveryAt=0;reconciled.offlineRatePerHour=0;
        }
        careReconcile(reconciled,reconciled.economicThrough);
        record.snapshot = reconciled;
      } else if(request.operation==='discardCooking') {
        if(!CARE_CANDIDATE)return {ok:false,code:'DISCARD_UNAVAILABLE'};
        const order=record.snapshot.orders.find(o=>o.stoveId===request.stoveId&&o.orderId===request.orderId);
        if(!order)return {ok:false,code:'STALE_COOKING_ORDER'};
        // WaitingForPreparation/Preparing are never payable cancellation targets.
        if(!order.hasJob||trustedEnd>=order.startedAt+order.cookSeconds)return {ok:false,code:'COOKING_NOT_CANCELLABLE'};
        if(record.snapshot.profile.coins<100)return {ok:false,code:'INSUFFICIENT_COINS'};
        // Foreground command follows a serialized save. Do not run background meal
        // dispatch here: waiting/delivering customers remain in the live service.
        // Debit, exact order removal and receipt share one CAS write; the existing
        // economic watermark remains intact for a subsequent save/reconcile/login.
        record.snapshot.profile.coins-=100;
        record.snapshot.orders=record.snapshot.orders.filter(o=>o!==order);
        record.cookingDiscardReceipts??=[];
        record.cookingDiscardReceipts.push({operationId:request.operationId,stoveId:request.stoveId,orderId:request.orderId,cost:100});
        if(record.cookingDiscardReceipts.length>128)record.cookingDiscardReceipts.shift();
      } else if(request.operation==='reconcile') {
        try {acceptedSummary=reconcileEconomics(record.snapshot,trustedEnd,request.operationId);}
        catch(e){return refused('ECONOMIC_RECONCILIATION_FAILED',e);}
      } else if(request.operation==='allocateMastery') {
        const row=masteryProgress(record.snapshot,request.recipeId);
        if(!MASTERY_THRESHOLDS[request.recipeId]||!row||row.unallocated<=0||
            !['exp','coin','serving','balanced'].includes(request.masteryChoice))
          return {ok:false,code:'MASTERY_POINT_UNAVAILABLE'};
        // Reconcile all older canonical economics before this allocation becomes effective.
        try {acceptedSummary=reconcileEconomics(record.snapshot,trustedEnd,request.operationId);}
        catch(e){return refused('ECONOMIC_RECONCILIATION_FAILED',e);}
        row.unallocated--;
        if(request.masteryChoice==='balanced')row.balanced++;
        else row[`${request.masteryChoice}Focus`]++;
        record.snapshot.masteryAllocationReceipts.push(request.operationId);
        if(record.snapshot.masteryAllocationReceipts.length>MASTERY_ALLOCATION_RECEIPT_LIMIT)
          record.snapshot.masteryAllocationReceipts.shift();
      } else if(EMPLOYEE_OPERATIONS.includes(request.operation)) {
        if(!EMPLOYEE_CANDIDATE&&!CARE_CANDIDATE)return {ok:false,code:'EMPLOYEE_STATE_UNAVAILABLE'};
        // Cosmetics change only saved appearance: no payment/cadence or roster mutation.
        if(request.operation!=='appearanceLahm'){
          try {acceptedSummary=reconcileEconomics(record.snapshot,trustedEnd,request.operationId);}
          catch(e){return refused('ECONOMIC_RECONCILIATION_FAILED',e);}
        }
        const priorStaff=employeeCount(record.snapshot,trustedEnd);
        const error=employeeAction(record.snapshot,request,trustedEnd,context.playerId);
        if(error)return {ok:false,code:error};
        if(record.snapshot.schemaVersion!==8||['hireNpc','assignLahm','dismissNpc','recallLahm'].includes(request.operation)||employeeCount(record.snapshot,trustedEnd)!==priorStaff){
          record.snapshot.offlineNextDeliveryAt=0;record.snapshot.offlineRatePerHour=0;
        }
      } else if(request.operation==='purchaseInterior') {
        const rule=ORIGINAL_INTERIORS[request.interiorId];if(!rule)return {ok:false,code:'UNKNOWN_INTERIOR'};
        // Permanent ownership is also the idempotency boundary for a new button operation ID.
        if(record.snapshot.ownedInteriorIds.includes(request.interiorId))return response(record);
        if(HONOR_ROOMS.has(request.interiorId))return {ok:false,code:'INTERIOR_HONOR_REQUIRED'};
        reconcileProgression(record.snapshot);
        if(record.snapshot.profile.restaurantLevel<rule.level)return {ok:false,code:'INTERIOR_LEVEL_REQUIRED'};
        if(record.snapshot.profile.coins<rule.price)return {ok:false,code:'INSUFFICIENT_COINS'};
        record.snapshot.profile.coins-=rule.price;record.snapshot.ownedInteriorIds.push(request.interiorId);
        record.snapshot.interiorPurchaseReceipts.push(request.operationId);
        if(record.snapshot.interiorPurchaseReceipts.length>128)record.snapshot.interiorPurchaseReceipts.shift();
      } else if(request.operation==='applyInterior') {
        const rule=INTERIOR_LAYOUTS[request.interiorId];if(!rule||LEGACY_INTERIORS.includes(request.interiorId))return {ok:false,code:'UNKNOWN_INTERIOR'};
        const snap=record.snapshot;
        if(!snap.ownedInteriorIds.includes(request.interiorId))return {ok:false,code:'INTERIOR_NOT_OWNED'};
        if(snap.layoutId===request.interiorId)return response(record);
        if(snap.isOpen||snap.orders.length||snap.meals.length)return {ok:false,code:'INTERIOR_NOT_DRAINED'};
        // Match FoodStock.Remap: preserve occupied assignment order, overflow stays restaurant stock.
        const assigned=snap.stock.servingRecipeIds.slice(0,rule.plateCount);
        snap.stock.servingRecipeIds=assigned;snap.stock.assignmentVersion=1;
        snap.stock.servingSlots=Array.from({length:rule.plateCount},(_,i)=>assigned[i]??'');
        snap.layoutId=request.interiorId;snap.isOpen=false;snap.offlineNextDeliveryAt=0;snap.offlineRatePerHour=0;
      } else if (request.operation === 'purchase') {
        if(request.itemId!==undefined||request.quantity!==undefined||request.coinPrice!==undefined)
          return {ok:false,code:'INVALID_REQUEST'};
        // Old clients omit bundleCount and still purchase one authored bundle.
        const bundleCount=request.bundleCount===undefined?1:request.bundleCount;
        if(!integer(bundleCount,1)||bundleCount>99)return {ok:false,code:'INVALID_REQUEST'};
        if(record.snapshot.profile.inventoryTransactionIds.includes(request.operationId))return response(record);
        const offer=SHOP_OFFERS[request.offerId];
        if(!offer)return {ok:false,code:'UNKNOWN_OFFER'};
        if(!offer.available||offer.care&&record.snapshot.schemaVersion!==8)return {ok:false,code:'OFFER_UNAVAILABLE'};
        // The home, its field, ranch and oven are open from the first day (Owner, 2026-12-23: the Lahm live in the hut there,
        // so level six no longer gates any of it). FARM_LOCKED is no longer answered.
        const profile=record.snapshot.profile;
        const price=offer.coinPrice*bundleCount,items=offer.quantity*bundleCount;
        if(!integer(price)||!integer(items,1))return {ok:false,code:'OVERFLOW'};
        if(profile.coins<price)return {ok:false,code:'INSUFFICIENT_COINS'};
        let entry=profile.itemInventory.find(i=>i.itemId===offer.itemId);
        const quantity=(entry?.quantity??0)+items;
        if(!integer(quantity,1))return {ok:false,code:'OVERFLOW'};
        if((offer.care||offer.hut||offer.suit||offer.cloth)&&quantity>offer.maximum)return {ok:false,code:'OFFER_UNAVAILABLE'};
        profile.coins-=price;
        if(entry)entry.quantity=quantity;else profile.itemInventory.push({itemId:offer.itemId,quantity});
        recordInventoryReceipt(profile,request.operationId);
      } else if (request.operation==='purchasePlot') {
        const farm=record.snapshot.farm,index=request.plotIndex;
        if(!integer(index,4)||index>=10||index!==farm.unlockedPlots)return {ok:false,code:'PLOT_NOT_NEXT'};
        const price=FARM_UNLOCK_PRICES[index-4],profile=record.snapshot.profile;
        if(profile.coins<price)return {ok:false,code:'INSUFFICIENT_COINS'};
        profile.coins-=price;farm.unlockedPlots++;farmReceipt(farm,request.operationId);
      } else if (request.operation==='plant') {
        const farm=record.snapshot.farm,index=request.plotIndex,crop=FARM_CROPS[request.seedlingItemId];
        if(!integer(index)||index>=farm.unlockedPlots||farm.plots[index]!==null)return {ok:false,code:'PLOT_UNAVAILABLE'};
        if(!crop)return {ok:false,code:'UNKNOWN_CROP'};
        const profile=record.snapshot.profile,seed=profile.itemInventory.find(i=>i.itemId===crop.seedlingItemId);
        if(!seed||seed.quantity<1)return {ok:false,code:'INSUFFICIENT_SEEDLINGS'};
        seed.quantity--;if(seed.quantity===0)profile.itemInventory.splice(profile.itemInventory.indexOf(seed),1);
        farm.plots[index]={seedlingItemId:crop.seedlingItemId,itemId:crop.itemId,quantity:crop.quantity,
          plantedAt:trustedEnd,readyAt:trustedEnd+crop.growthSeconds,rulesVersion:FARM_RULES_VERSION};
        farmReceipt(farm,request.operationId);
      } else if (request.operation==='harvest') {
        const farm=record.snapshot.farm,index=request.plotIndex;
        if(!integer(index)||index>=farm.unlockedPlots)return {ok:false,code:'PLOT_UNAVAILABLE'};
        const job=farm.plots[index];if(!job||trustedEnd<job.readyAt)return {ok:false,code:'CROP_NOT_READY'};
        const profile=record.snapshot.profile;let entry=profile.itemInventory.find(i=>i.itemId===job.itemId);
        const quantity=(entry?.quantity??0)+job.quantity;
        if(!integer(quantity,1))return {ok:false,code:'OVERFLOW'};
        if(entry)entry.quantity=quantity;else profile.itemInventory.push({itemId:job.itemId,quantity});
        // Counted for the honours here: the client's own count is replaced by this answer (it was never counted before 2026-12-23).
        farm.plots[index]=null;profile.harvests=Math.min(2147483647,(profile.harvests??0)+1);farmReceipt(farm,request.operationId);
      } else if (request.operation==='fertilize') {
        // A bag of fertiliser on a plant that is still growing: it is ripe two hours sooner (the original's own words for
        // 初級化肥: 加快植物2小時成長時間). Both of its times move, so that it looks as far grown as it now is.
        const farm=record.snapshot.farm,index=request.plotIndex;
        if(!integer(index)||index>=farm.unlockedPlots)return {ok:false,code:'PLOT_UNAVAILABLE'};
        const job=farm.plots[index];if(!job)return {ok:false,code:'PLOT_UNAVAILABLE'};
        if(trustedEnd>=job.readyAt)return {ok:false,code:'CROP_READY'};
        const merchant=merchantOf(record);if(merchant.fertilizer<1)return {ok:false,code:'NO_FERTILIZER'};
        merchant.fertilizer--;record.merchant=merchant;job.plantedAt-=FERTILIZER_SECONDS;job.readyAt-=FERTILIZER_SECONDS;farmReceipt(farm,request.operationId);
      } else if (['ranchBuy','ranchFeed','ranchPour','ranchCollect','ranchRelease'].includes(request.operation)) {
        // The answers are the field's own, so that a client knows them already: PLOT_UNAVAILABLE no room or no such animal,
        // UNKNOWN_CROP no such kind or feed, INSUFFICIENT_SEEDLINGS no feed, CROP_NOT_READY still busy, nothing hungry or nothing to collect.
        const profile=record.snapshot.profile,farm=record.snapshot.farm;
        const animals=farm.animals??[];farm.animals=animals;
        // Whatever stood in the rack has been eaten from as the cycles ran out; then the command.
        ranchSettle(farm,trustedEnd);
        const done=a=>a.readyAt>0&&trustedEnd>=a.readyAt,hungry=a=>!RANCH_ANIMALS[a.kind].water&&(a.readyAt===0||(done(a)&&a.stage<3));
        const eat=a=>{
          const rule=RANCH_ANIMALS[a.kind],feed=profile.itemInventory.find(i=>i.itemId===rule.feed);if(!feed||feed.quantity<1)return false;
          feed.quantity--;if(feed.quantity===0)profile.itemInventory.splice(profile.itemInventory.indexOf(feed),1);
          if(done(a))a.stage++;a.fedAt=trustedEnd;a.readyAt=trustedEnd+rule.cycleSeconds;return true;};
        if(request.operation==='ranchBuy'){
          const rule=RANCH_ANIMALS[request.seedlingItemId];if(!rule)return {ok:false,code:'UNKNOWN_CROP'};
          if(ranchCount(animals,!!rule.water)>=(rule.water?RANCH_POND:RANCH_CAPACITY))return {ok:false,code:'PLOT_UNAVAILABLE'};
          if(profile.coins<rule.price)return {ok:false,code:'INSUFFICIENT_COINS'};
          profile.coins-=rule.price;
          animals.push({kind:request.seedlingItemId,stage:1,fedAt:rule.water?trustedEnd:0,readyAt:rule.water?trustedEnd+rule.cycleSeconds:0,rulesVersion:RANCH_RULES_VERSION});
        }else if(request.operation==='ranchPour'){
          // Into the rack, as much of that feed as the bag has and the rack still holds; whoever is hungry eats of it at once.
          const field=RANCH_RACK_FIELDS[request.seedlingItemId];if(!field)return {ok:false,code:'UNKNOWN_CROP'};
          const rack=farm.rack??{at:trustedEnd,carrot:0,chickenFeed:0,fireflyGrass:0};
          const held=profile.itemInventory.find(i=>i.itemId===request.seedlingItemId),room=RANCH_RACK-rack[field];
          if(room<1)return {ok:false,code:'CROP_NOT_READY'};
          if(!held||held.quantity<1)return {ok:false,code:'INSUFFICIENT_SEEDLINGS'};
          const moved=Math.min(room,held.quantity);held.quantity-=moved;if(held.quantity===0)profile.itemInventory.splice(profile.itemInventory.indexOf(held),1);
          rack[field]+=moved;rack.at=trustedEnd;farm.rack=rack;ranchSettle(farm,trustedEnd);
        }else{
          const animal=integer(request.plotIndex)?animals[request.plotIndex]:undefined;if(!animal)return {ok:false,code:'PLOT_UNAVAILABLE'};
          const rule=RANCH_ANIMALS[animal.kind];
          if(request.operation==='ranchRelease'){
            // Sent away to make room (Owner, 2026-12-24): half of what it cost comes back, whatever it was about to give is lost.
            const coins=profile.coins+Math.floor(rule.price/2);if(!integer(coins))return {ok:false,code:'OVERFLOW'};
            profile.coins=coins;animals.splice(request.plotIndex,1);
          }else if(request.operation==='ranchFeed'){
            if(!hungry(animal))return {ok:false,code:'CROP_NOT_READY'};
            if(!eat(animal))return {ok:false,code:'INSUFFICIENT_SEEDLINGS'};
          }else{
            if(!done(animal)||(!rule.water&&animal.stage<3))return {ok:false,code:'CROP_NOT_READY'};
            let entry=profile.itemInventory.find(i=>i.itemId===rule.product);const quantity=(entry?.quantity??0)+rule.quantity;
            if(!integer(quantity,1))return {ok:false,code:'OVERFLOW'};
            if(entry)entry.quantity=quantity;else profile.itemInventory.push({itemId:rule.product,quantity});
            if(rule.water)animals.splice(request.plotIndex,1);else{animal.fedAt=0;animal.readyAt=0;ranchSettle(farm,trustedEnd);}
          }
        }
        // A bought one finds the rack too.
        if(request.operation==='ranchBuy')ranchSettle(farm,trustedEnd);
        farm.animals=animals;farmReceipt(farm,request.operationId);
      } else if (request.operation === 'restaurantEvent') {
        const magician=request.eventId===MAGICIAN_ID?magicianAt(record,trustedEnd):null;
        const visit=!magician&&integer(request.eventId,1)&&request.eventId<100;
        const choices=magician?[[],[{kind:'exp',amount:MAGICIAN_EXP}]]:visit?RESTAURANT_VISIT_EVENTS[request.eventId]:RESTAURANT_EVENTS[request.eventId];
        if(!choices||!integer(request.eventChoice)||request.eventChoice>=choices.length)return {ok:false,code:'INVALID_REQUEST'};
        const current=visit?restaurantVisitEventAt(trustedEnd):restaurantEventAt(trustedEnd);
        if(magician?!magician.here:request.eventId!==current.eventId||((visit?record.visitEventSlot:record.restaurantEventSlot)??-1)>=current.slot)return {ok:false,code:'EVENT_UNAVAILABLE'};
        const profile=record.snapshot.profile,rewards=[...choices[request.eventChoice]];
        if(magician&&request.eventChoice===0)for(const order of magician.burnt){
          rewards.push({kind:'coins',amount:MASTERY_BASE_REWARDS[order.recipeId]?.coinCost??0});
          for(const [itemId,amount] of Object.entries(RECIPE_INGREDIENTS[order.recipeId]??{}))rewards.push({kind:'item',itemId,amount});
        }
        // Check every reward before changing anything, so a refusal leaves the record untouched.
        const quantities=new Map();let coins=profile.coins,exp=profile.restaurantExp;
        for(const reward of rewards){
          if(reward.kind==='coins')coins+=reward.amount;
          else if(reward.kind==='exp')exp+=reward.amount;
          else if(reward.kind==='item'&&ITEM_IDS.has(reward.itemId))
            quantities.set(reward.itemId,(quantities.get(reward.itemId)??profile.itemInventory.find(i=>i.itemId===reward.itemId)?.quantity??0)+reward.amount);
          else return {ok:false,code:'INVALID_REQUEST'};
        }
        if(!integer(coins)||!integer(exp)||[...quantities.values()].some(q=>!integer(q,1)))return {ok:false,code:'OVERFLOW'};
        profile.coins=coins;profile.restaurantExp=exp;
        for(const [itemId,quantity] of quantities){
          const entry=profile.itemInventory.find(i=>i.itemId===itemId);
          if(entry)entry.quantity=quantity;else profile.itemInventory.push({itemId,quantity});
        }
        if(quantities.size>0)recordInventoryReceipt(profile,request.operationId);
        reconcileProgression(record.snapshot);
        // Sending a visitor away empty-handed is not helping; every other answer counts towards the honours.
        if(rewards.length>0||magician){const honors=honorsOf(record);honors.events++;record.honors=honors;}
        if(magician){
          if(request.eventChoice===0)record.snapshot.orders=record.snapshot.orders.filter(o=>!magician.burnt.includes(o));
          record.magician={day:magician.day,count:magician.count+1,orderIds:request.eventChoice===0?[]:magician.burnt.map(o=>o.orderId)};
        }else if(visit){
          record.visitEventSlot=current.slot;
        }else{
          record.restaurantEventSlot=current.slot;
          if(rewards.length>0&&(Math.imul(current.slot,0x9e3779b1)>>>0)%100<MERCHANT.visitorPercent){const merchant=merchantOf(record);merchant.contracts++;merchant.fertilizer++;record.merchant=merchant;}
        }
      } else if (request.operation === 'honor') {
        const honor=HONORS.find(h=>h.id===request.eventId),honors=honorsOf(record),profile=record.snapshot.profile;
        if(!honor)return {ok:false,code:'INVALID_REQUEST'};
        if(honors.earned.includes(honor.id)||honorProgress(record,honor.kind)<honor.goal)return {ok:false,code:'HONOR_UNAVAILABLE'};
        const {coins=0,exp=0,interior}=honor.reward,owned=interior&&record.snapshot.ownedInteriorIds.includes(interior);
        if(!integer(profile.coins+coins)||!integer(profile.restaurantExp+exp))return {ok:false,code:'OVERFLOW'};
        profile.coins+=coins;profile.restaurantExp+=exp;reconcileProgression(record.snapshot);
        if(interior&&!owned)record.snapshot.ownedInteriorIds.push(interior);
        const contracts=honor.reward.contracts??(owned?HONOR_ROOM_CONTRACTS:0);
        if(contracts>0){const merchant=merchantOf(record);merchant.contracts+=contracts;record.merchant=merchant;}
        honors.earned.push(honor.id);record.honors=honors;
      } else if (request.operation === 'eventShop') {
        // eventChoice 0: a 貴客券 for 300 points.
        const points=integer(record.eventPoints)?record.eventPoints:0,profile=record.snapshot.profile;
        if(request.eventChoice!==0)return {ok:false,code:'INVALID_REQUEST'};
        if(points<GOURMET.price)return {ok:false,code:'NOT_ENOUGH_POINTS'};
        const entry=profile.itemInventory.find(i=>i.itemId===GOURMET.item),quantity=(entry?.quantity??0)+1;
        if(!integer(quantity,1))return {ok:false,code:'OVERFLOW'};
        if(entry)entry.quantity=quantity;else profile.itemInventory.push({itemId:GOURMET.item,quantity});
        recordInventoryReceipt(profile,request.operationId);record.eventPoints=points-GOURMET.price;
      } else if (request.operation === 'gourmet') {
        // A 貴客券 used: the gourmet eats the dearest dish on the counter now, as the merchant buys.
        const snapshot=record.snapshot,profile=snapshot.profile,entry=profile.itemInventory.find(i=>i.itemId===GOURMET.item);
        if(!entry||entry.quantity<1)return {ok:false,code:'NO_GOURMET_PASS'};
        if(!snapshot.isOpen)return {ok:false,code:'RESTAURANT_CLOSED'};
        const rules=ECONOMIC_RULES_BY_VERSION[snapshot.economicRulesVersion]??ECONOMIC_RULES;
        const priceOf=id=>rules.recipes[id].sellPricePerServing*(100+coinPercent(masteryProgress(snapshot,id)))/100;
        const dishes=[...new Set(assignedRecipeIds(snapshot))].filter(id=>rules.recipes[id]&&(stockEntry(snapshot,id)?.servings??0)>0);
        if(dishes.length===0)return {ok:false,code:'GOURMET_NO_FOOD'};
        const recipeId=dishes.reduce((best,id)=>priceOf(id)>priceOf(best)?id:best);
        const taken=Math.min(GOURMET.servings,stockEntry(snapshot,recipeId).servings),paid=Math.ceil(taken*priceOf(recipeId)*GOURMET.times);
        if(!integer(profile.coins+paid)||!integer(snapshot.revenue+paid))return {ok:false,code:'OVERFLOW'};
        consumeServingBatch(snapshot,recipeId,taken);profile.coins+=paid;snapshot.revenue+=paid;
        snapshot.reputationTenths=Math.min(1000,snapshot.reputationTenths+GOURMET.reputation);
        entry.quantity--;if(entry.quantity===0)profile.itemInventory.splice(profile.itemInventory.indexOf(entry),1);
        recordInventoryReceipt(profile,request.operationId);
        record.gourmet={operationId:request.operationId,recipeId,servings:taken,paid,at:trustedEnd};
      } else if (request.operation === 'preorder') {
        // eventId: the pre-order delivered, all of it at once, from the stock.
        const state=preordersOf(record),order=state.orders.find(o=>o.id===request.eventId),snapshot=record.snapshot;
        if(!order)return {ok:false,code:'PREORDER_UNAVAILABLE'};
        if((stockEntry(snapshot,order.recipeId)?.servings??0)<order.servings)return {ok:false,code:'PREORDER_SHORT'};
        const rules=ECONOMIC_RULES_BY_VERSION[snapshot.economicRulesVersion]??ECONOMIC_RULES;
        const paid=order.servings*rules.recipes[order.recipeId].sellPricePerServing*PREORDER.times;
        if(!integer(paid)||!integer(snapshot.profile.coins+paid)||!integer(snapshot.revenue+paid))return {ok:false,code:'OVERFLOW'};
        consumeServingBatch(snapshot,order.recipeId,order.servings);snapshot.profile.coins+=paid;snapshot.revenue+=paid;
        eventServingsSold+=order.servings;
        record.preorders={orders:state.orders.filter(o=>o!==order),issued:state.issued};
        record.preorder={operationId:request.operationId,recipeId:order.recipeId,servings:order.servings,paid,customer:order.customer};
      } else if (request.operation === 'merchant') {
        // 0 calls him, 1 asks for another price, 2 sells, 3 sends him away.
        const merchant=merchantOf(record),snapshot=record.snapshot,action=request.eventChoice;
        if(![0,1,2,3].includes(action))return {ok:false,code:'INVALID_REQUEST'};
        if(action===0?merchant.contracts<1||merchant.offer:!merchant.offer)return {ok:false,code:'MERCHANT_UNAVAILABLE'};
        if(action===0||action===1){
          if(action===1&&merchant.offer.turn>=MERCHANT.offers)return {ok:false,code:'MERCHANT_UNAVAILABLE'};
          const offer=merchantOffer(snapshot,action===0?1:merchant.offer.turn+1);
          if(!offer)return {ok:false,code:'MERCHANT_NO_FOOD'};
          if(action===0)merchant.contracts--;
          merchant.offer=offer;
        }else{
          if(action===2){
            // Guests may have eaten some since he named the price: he takes what is left at the same rate.
            const {recipeId,count,price}=merchant.offer,taken=Math.min(count,stockEntry(snapshot,recipeId)?.servings??0);
            if(taken<1)return {ok:false,code:'MERCHANT_NO_FOOD'};
            const paid=Math.ceil(price*taken/count);
            if(!integer(snapshot.profile.coins+paid)||!integer(snapshot.revenue+paid))return {ok:false,code:'OVERFLOW'};
            consumeServingBatch(snapshot,recipeId,taken);snapshot.profile.coins+=paid;snapshot.revenue+=paid;
          }
          merchant.offer=null;
        }
        record.merchant=merchant;
      } else if (request.operation === 'bake') {
        // eventId: the fire. eventChoice: the three ingredients, six bits each, as places in BAKE_INGREDIENTS.
        // As in the original the ingredients are gone whatever comes out, and a mixture no recipe knows gives nothing.
        const profile=record.snapshot.profile,fire=request.eventId,code=request.eventChoice;
        if(record.snapshot.schemaVersion!==8)return {ok:false,code:'INVALID_OPERATION'};
        if(!integer(fire,1)||fire>3||!integer(code)||code>>18)return {ok:false,code:'INVALID_REQUEST'};
        const parts=[code&63,(code>>6)&63,(code>>12)&63].map(i=>BAKE_INGREDIENTS[i]); // six bits each since 2026-12-25: more than thirty-two ingredients
        if(parts.some(part=>!part))return {ok:false,code:'INVALID_REQUEST'};
        const need=new Map();for(const part of parts)need.set(part,(need.get(part)??0)+1);
        for(const [id,count] of need)if((profile.itemInventory.find(i=>i.itemId===id)?.quantity??0)<count)return {ok:false,code:'BAKE_SHORT'};
        const recipe=BAKE_RECIPES.find(r=>r.fire===fire&&r.key===[...parts].sort().join('+'));
        const made=recipe?'lahm-care-'+recipe.item:null,entry=made&&profile.itemInventory.find(i=>i.itemId===made);
        if(entry&&entry.quantity>=99999)return {ok:false,code:'OVERFLOW'};
        for(const [id,count] of need){const held=profile.itemInventory.find(i=>i.itemId===id);held.quantity-=count;if(held.quantity===0)profile.itemInventory.splice(profile.itemInventory.indexOf(held),1);}
        if(entry)entry.quantity++;else if(made)profile.itemInventory.push({itemId:made,quantity:1});
      } else if (request.operation === 'dumplings') {
        // The dumpling game (Owner, 2026-12-18). eventId 0 begins a game for one flour, never given back. eventId 1 ends it:
        // as many of the Lahm's dumplings as eventChoice says were good, one at least, as the original gave.
        const profile=record.snapshot.profile;
        if(record.snapshot.schemaVersion!==8)return {ok:false,code:'INVALID_OPERATION'};
        if(request.eventId===0){
          const flour=profile.itemInventory.find(i=>i.itemId==='flour');
          if(!flour||flour.quantity<1)return {ok:false,code:'NO_FLOUR'};
          flour.quantity--;if(flour.quantity===0)profile.itemInventory.splice(profile.itemInventory.indexOf(flour),1);
          record.dumplingGame=true;
        }else if(request.eventId===1){
          if(!record.dumplingGame||!integer(request.eventChoice)||request.eventChoice>10)return {ok:false,code:'INVALID_REQUEST'};
          const entry=profile.itemInventory.find(i=>i.itemId==='lahm-care-180042');
          const quantity=Math.min(99999,(entry?.quantity??0)+Math.max(1,request.eventChoice));
          if(entry)entry.quantity=quantity;else profile.itemInventory.push({itemId:'lahm-care-180042',quantity});
          record.dumplingGame=false;const honors=honorsOf(record);honors.dumplings++;record.honors=honors;
        }else return {ok:false,code:'INVALID_REQUEST'};
        recordInventoryReceipt(profile,request.operationId);
      } else if (request.operation === 'cotton') {
        // 飄飄棉花糖 (Owner, 2026-12-24). eventId 0 begins a game for one cotton candy from the field, never given back.
        // eventId 1 ends it: eventChoice is the flavour that was caught in time (1 strawberry, 2 banana, 3 cream), and one
        // of that cotton candy for the Lahm is the prize; 0 says the time ran out, and nothing is won.
        const profile=record.snapshot.profile;
        if(record.snapshot.schemaVersion!==8)return {ok:false,code:'INVALID_OPERATION'};
        if(request.eventId===0){
          const raw=profile.itemInventory.find(i=>i.itemId==='cotton-candy');
          if(!raw||raw.quantity<1)return {ok:false,code:'NO_COTTON'};
          raw.quantity--;if(raw.quantity===0)profile.itemInventory.splice(profile.itemInventory.indexOf(raw),1);
          record.cottonGame=true;
        }else if(request.eventId===1){
          if(!record.cottonGame||!integer(request.eventChoice)||request.eventChoice>3)return {ok:false,code:'INVALID_REQUEST'};
          if(request.eventChoice>0){
            const id='lahm-care-'+['180089','180088','180087'][request.eventChoice-1],entry=profile.itemInventory.find(i=>i.itemId===id);
            const quantity=Math.min(99999,(entry?.quantity??0)+1);
            if(entry)entry.quantity=quantity;else profile.itemInventory.push({itemId:id,quantity});
          }
          record.cottonGame=false;
        }else return {ok:false,code:'INVALID_REQUEST'};
        recordInventoryReceipt(profile,request.operationId);
      } else if (request.operation === 'fruit') {
        // 摘果實 (Owner, 2026-12-25). eventId 0 begins a game for FRUIT_GAME.price beans, never given back. eventId 1 ends it:
        // eventChoice is how many good fruit were picked, and every FRUIT_GAME.each of them is one edible berry, FRUIT_GAME.most
        // at the most; none picked, none won.
        const profile=record.snapshot.profile;
        if(record.snapshot.schemaVersion!==8)return {ok:false,code:'INVALID_OPERATION'};
        if(request.eventId===0){
          if(profile.coins<FRUIT_GAME.price)return {ok:false,code:'INSUFFICIENT_COINS'};
          profile.coins-=FRUIT_GAME.price;record.fruitGame=true;
        }else if(request.eventId===1){
          if(!record.fruitGame||!integer(request.eventChoice)||request.eventChoice>FRUIT_GAME.picked)return {ok:false,code:'INVALID_REQUEST'};
          const won=Math.min(FRUIT_GAME.most,Math.floor(request.eventChoice/FRUIT_GAME.each));
          if(won>0){
            const entry=profile.itemInventory.find(i=>i.itemId==='edible-berry'),quantity=Math.min(99999,(entry?.quantity??0)+won);
            if(entry)entry.quantity=quantity;else profile.itemInventory.push({itemId:'edible-berry',quantity});
          }
          record.fruitGame=false;
        }else return {ok:false,code:'INVALID_REQUEST'};
        recordInventoryReceipt(profile,request.operationId);
      } else if (request.operation === 'icecream') {
        // 冰淇淋小屋 (Owner, 2026-12-27; the original's ICStore.swf). eventId 0 opens the stall, which costs nothing. eventId 1 closes
        // it: eventChoice is the takings of the game, and each is ICE_CREAM_GAME.rate beans, ICE_CREAM_GAME.most at the most.
        const profile=record.snapshot.profile;
        if(record.snapshot.schemaVersion!==8)return {ok:false,code:'INVALID_OPERATION'};
        if(request.eventId===0)record.iceCreamGame=true;
        else if(request.eventId===1){
          if(!record.iceCreamGame||!integer(request.eventChoice)||request.eventChoice>ICE_CREAM_GAME.most)return {ok:false,code:'INVALID_REQUEST'};
          profile.coins+=request.eventChoice*ICE_CREAM_GAME.rate;record.iceCreamGame=false;
        }else return {ok:false,code:'INVALID_REQUEST'};
        recordInventoryReceipt(profile,request.operationId);
      } else if (request.operation === 'grant') {
        if(request.itemId!==undefined||request.quantity!==undefined)return {ok:false,code:'INVALID_REQUEST'};
        if(/^first_release_stage_[234]$/.test(request.grantId)){
          if(record.claimedGrantIds.includes(request.grantId))return response(record);
          const stage=Number(request.grantId.slice(-1)),pet=record.snapshot.employees.lahms.find(p=>p.stage===stage-1);
          if(!pet)return {ok:false,code:'QA_STAGE_PRECONDITION'};
          if(stage===2)pet.acquiredAt=trustedEnd-86401;
          else pet.stageSince=trustedEnd-(stage===3?172801:518401);
          // The stage4 QA time fixture also exercises care rest/recovery through normal supplies.
          // Only this owned pet's care anchor moves; contract deadlines and the server clock do not.
          if(stage===4)pet.lastCareReconciledAt=trustedEnd-518400;
          // A time fixture unlocks the normal growth button; it does not grow/assign a pet.
          record.claimedGrantIds.push(request.grantId);
        } else {
        const rewards = environment.grants[request.grantId];
        if (!rewards) return {ok:false,code:'UNKNOWN_GRANT'};
        if (record.claimedGrantIds.includes(request.grantId)) return response(record);
        let grantedItem=false;
        for (const reward of rewards) {
          if(reward.kind==='coins'){
            if(!integer(record.snapshot.profile.coins+reward.amount))return {ok:false,code:'OVERFLOW'};
            record.snapshot.profile.coins+=reward.amount;
          }else if(reward.kind==='item'&&ITEM_IDS.has(reward.itemId)&&integer(reward.amount,1)){
            let entry=record.snapshot.profile.itemInventory.find(i=>i.itemId===reward.itemId);
            const quantity=(entry?.quantity??0)+reward.amount;if(!integer(quantity,1))return {ok:false,code:'OVERFLOW'};
            if(entry)entry.quantity=quantity;else record.snapshot.profile.itemInventory.push({itemId:reward.itemId,quantity});
            grantedItem=true;
          }else return {ok:false,code:'INVALID_GRANT'};
        }
        if(grantedItem)recordInventoryReceipt(record.snapshot.profile,request.operationId);
        record.claimedGrantIds.push(request.grantId);
        }
      } else if (request.operation === 'end') { record.endedSessionId=record.sessionId;record.sessionId = ''; }
      else return {ok:false,code:'INVALID_OPERATION'};
    }
    creditLevels(record);
    // What the festivals sold in this request, paid by the rules here or replayed from the game's save, becomes points.
    if(eventServingsSold>0)record.eventPoints=(integer(record.eventPoints)?record.eventPoints:0)+eventServingsSold;
    record.revision++; record.lastOperation = request.operationId;
    try {
      // Empty write lock is intentional create-if-absent; integration tests must verify service semantics.
      await api.setProtectedItem(context.projectId, context.playerId, {key:KEY,value:record,writeLock:item ? item.writeLock : ''});
      return response(record,acceptedSummary,request.operation==='begin'||request.operation==='reconcile');
    } catch (error) {
      if (error.response?.status === 409) continue;
      throw error;
    }
  }
  return {ok:false,code:'REVISION_CONFLICT'};
};
module.exports.params = { request: { type:'String', required:true } };
module.exports.shopOffers = SHOP_OFFERS;
module.exports.farmRules = {crops:FARM_CROPS,unlockPrices:FARM_UNLOCK_PRICES,version:FARM_RULES_VERSION};
module.exports.masteryRules = {thresholds:MASTERY_THRESHOLDS,baseRewards:MASTERY_BASE_REWARDS,version:MASTERY_RULES_VERSION};
module.exports.offlineModel = {christmas:CHRISTMAS_EVENT,seasonal:SEASONAL_EVENTS,christmasCount,rules:ECONOMIC_RULES,rulesByVersion:ECONOMIC_RULES_BY_VERSION,reconcileEconomics,trafficRateAt,nextTrafficBoundary,validTimeZone};

module.exports.baking={ingredients:BAKE_INGREDIENTS,recipes:BAKE_RECIPES};
module.exports.ranch={animals:RANCH_ANIMALS,capacity:RANCH_CAPACITY,pond:RANCH_POND,rack:RANCH_RACK,settle:ranchSettle};
module.exports.hutModel={rooms:HUT_ROOMS,furniture:HUT_FURNITURE};
module.exports.suitModel={suits:MOLE_SUITS,clothes:MOLE_CLOTHES,suitPieces:MOLE_SUIT_PIECES};
module.exports.giftModel={lahmTag,servings:GIFT_SERVINGS,atOnce:GIFTS_AT_ONCE};
module.exports.careModel={items:CARE_ITEMS,careValues,careRest,careBoundary,careReconcile,careInitialize,careValid,employeeCount,employeeBoundary,version:CARE_VERSION};
module.exports.restaurantVisitEvents={events:RESTAURANT_VISIT_EVENTS,order:RESTAURANT_VISIT_EVENT_ORDER,at:restaurantVisitEventAt};
module.exports.restaurantEvents={events:RESTAURANT_EVENTS,order:RESTAURANT_EVENT_ORDER,seconds:RESTAURANT_EVENT_SECONDS,percent:RESTAURANT_EVENT_PERCENT,at:restaurantEventAt};
module.exports.recipeIngredients=RECIPE_INGREDIENTS;
module.exports.honors={rows:HONORS,roomContracts:HONOR_ROOM_CONTRACTS,star:HONOR_STAR};
module.exports.merchantRules={...MERCHANT,portionCost};
module.exports.interiorCatalog=ORIGINAL_INTERIORS;
module.exports.interiorLayouts=INTERIOR_LAYOUTS;
