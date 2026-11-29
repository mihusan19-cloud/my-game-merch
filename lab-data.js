// 所有數值皆為原型假設，不是麥當勞實際成本、供應或食安認證。
export const ingredients=[
 ['sesame','bun','芝麻漢堡麵包',8,3,'小麥、芝麻'],['plain','bun','原味漢堡麵包',7,3,'小麥'],
 ['beef','protein','牛肉排',27,36,'待規格確認'],['chicken','protein','麥香雞排',23,42,'小麥等，待確認'],['spicy','protein','勁辣雞腿排',35,48,'小麥等，待確認'],
 ['lettuce','veg','生菜',4,4,'待確認'],['onion','veg','洋蔥',3,3,'待確認'],['pickle','veg','酸黃瓜',3,3,'待確認'],
 ['cheese','extra','起司',7,3,'乳類'],['egg','extra','雞蛋',9,20,'蛋'],
 ['ketchup','sauce','番茄醬',2,3,'待確認'],['mayo','sauce','美乃滋風味醬',3,3,'蛋等，待確認'],['burger','sauce','漢堡風味醬',4,3,'蛋等，待確認'],
 ['avocado','extra','酪梨切片',16,15,'待確認',true],['mushroom','extra','烤蘑菇',12,20,'待確認',true]
].map(([id,group,name,cost,seconds,allergens,held=false])=>({id,group,name,cost,seconds,allergens,held}));
export const groups=[['bun','麵包',1,true],['protein','主食',1,true],['veg','蔬菜',2,false],['extra','配料',1,false],['sauce','醬料',1,false]];
export const rules={packaging:6,overhead:10,foodCostMax:0.45,maxSeconds:100,maxExtras:3,minDemand:3,minTrial:5,minRating:4,minBuy:0.6};
export const checkpoints=[['supply','供應商、規格與供貨量'],['trace','原料來源與批次溯源'],['cold','冷鏈、保存及效期'],['allergy','過敏原與交叉接觸'],['hygiene','生熟分離、清潔及製備衛生'],['process','製作時間及溫度驗證'],['staff','門市設備、人力及尖峰負荷']];
export const pilotStores=['測試餐廳 A・台中市區','測試餐廳 B・商圈店','測試餐廳 C・得來速店'];
