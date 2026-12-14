/* Kinky Apothecary 2.0 catalogue data (sourced from kinkyapothecary.com) */
const CDN = 'https://cdn.shopify.com/s/files/1/0300/7433/9427/';

const RITUALS = {
  cleanse:   { name: 'Cleanse',    step: 1, color: '#CFB0DD', ink: '#3B2350', line: 'Lift buildup, keep the moisture.' },
  treat:     { name: 'Treat',      step: 2, color: '#F7B6D2', ink: '#5A0F33', line: 'Masks and deep conditioners that rebuild.' },
  moisturise:{ name: 'Moisturise', step: 3, color: '#D3E36A', ink: '#2E3A07', line: 'Water first leave ins and milks.' },
  seal:      { name: 'Seal',       step: 4, color: '#FFC24D', ink: '#4A2C00', line: 'Oils and butters that lock it all in.' },
  style:     { name: 'Style',      step: 5, color: '#FF8A5C', ink: '#4D1300', line: 'Definition, hold and edges.' },
  body:      { name: 'Skin & body',      color: '#A9E3C4', ink: '#0F3B24', line: 'Glow oils, balms and scrubs.' },
  oils:      { name: 'Apothecary oils',  color: '#E9DCC4', ink: '#3A2A10', line: 'Pure essential and carrier oils.' },
  tools:     { name: 'Tools & extras',   color: '#BFD0F2', ink: '#14295A', line: 'The kit every naturalista needs.' }
};

// [handle, title, brand, ritual, price ₦, inStock, image path, description]
const RAW = [
['coconut-cowash','Coconut Cowash','As I Am','cleanse',13500,1,'products/36-AsIAmCoconutCowash.jpg?v=1611052403','A gentle cleansing conditioner that lifts product residue without stripping. The easiest way to keep coils soft between full washes.'],
['moisture-rich-shampoo','Moisture Rich Sulfate Free Shampoo','TGIN','cleanse',24000,1,'products/TGINMoisturerichsulphatefreeshampoo.png?v=1611074445','Coconut oil enriched shampoo that cleans thoroughly and leaves hair feeling hydrated, not squeaky.'],
['rose-water-shampoo','Rose Water Sulfate Free Hydrating Shampoo','TGIN','cleanse',24000,1,'files/TGINRose_Water_Sulfate_Free_Hydrating_Shampoo.webp?v=1764341125','A soft rose water cleanse that leaves hair moisturised with no greasy finish.'],
['black-soap-wash','African Black Soap Hair & Body Wash','Namaste Organics','cleanse',8000,0,'products/118-NamasteOrganicsAfricanBlackSoapEucalyptus.jpg?v=1608711491','Traditional African black soap with eucalyptus oil. Mild enough for scalp and skin, revered for centuries.'],
['bentonite-clay','Pure Bentonite Clay Hair & Skin Mask','Namaste Organics','cleanse',3500,1,'products/121-NamasteOrganicsBentoniteClay.png?v=1611406700','Detoxifying clay for hair and skin. We mix it into a paste with aloe juice and our favourite oils.'],
['fresh-rinse','FRESH RINSE Moisturizing Conditioner','The Doux','cleanse',26000,1,'files/02_TheDoux_Amazon_FreshRinse_ProductsProductFront_720x_8ba390ab-dcbe-4cf4-b0b3-bc92a329cb82.webp?v=1796473635','Shea butter and sea silk conditioner for the deep moisture your hair has been asking for.'],

['honey-miracle-mask','Honey Miracle Hair Mask','TGIN','treat',28500,1,'products/112-TGINHoneyMiracleHairMask.jpg?v=1608711010','Raw honey deep conditioner that turns dry, damaged or colour treated hair around in one session.'],
['repairx-masque','Miracle RepaiRx Deep Hydrating Masque','TGIN','treat',28500,1,'products/114-TGINMiracleRepairxDeepHydratingMasque.jpg?v=1611355361','Black honey and rich butters restore life to dry or damaged strands.'],
['algae-chebe-mask','Algae & Chebe Hair Repair Treatment Mask','Namaste Organics','treat',12500,1,'products/111-NamasteOrganicsAlgaeChebeMask.jpg?v=1611352689','Protein rich algae, chebe oil, marine collagen and oat protein to repair dry, brittle hair.'],
['namaste-deep-conditioner','Deep Conditioner','Namaste Organics','treat',16000,1,'products/124-NamasteOrganicsDeepConditioner.jpg?v=1611407155','Marshmallow root, nettle and yarrow masque that strengthens, softens and makes detangling easier.'],
['babassu-mint','Babassu & Mint Deep Conditioner','Mielle Organics','treat',19500,1,'products/46-MielleBabassuMintDeepConditioner.jpg?v=1610988421','Replenishing conditioner that reduces frizz and infuses hair with protein and moisture.'],

['aloe-water-elixir','Aloe Water Hair Hydration Elixir','Namaste Organics','moisturise',14300,1,'files/NamasteOrganicsAloeWaterHairInfusion.png?v=1710853834','An aloe vera infusion to refresh hair and scalp between washes. Our most reached for spritz.'],
['green-tea-leave-in','Green Tea Super Moist Leave In Conditioner','TGIN','moisturise',24000,1,'files/TGINGREEN-TEA-EDIT-2_a5d1d4af-5665-4d55-a15a-b232e28621cf.webp?v=1764339439','Green tea and shea butter leave in for soft, moisturised curls.'],
['avocado-coconut-leave-in','Avocado & Coconut Leave In Conditioner','Namaste Organics','moisturise',13500,1,'products/119-NamasteOrganicsAvocadoCoconutLeaveIN.png?v=1611362354','A daily leave-in that keeps afros, locs, braids and curls in excellent condition.'],
['butter-cream','Butter Cream Daily Moisturizer','TGIN','moisturise',24000,1,'files/TGINBUTTER-CREAM-EDIT-02.webp?v=1764338411','Shea butter, cocoa butter and vitamin E for strands that stay soft and shiny all day.'],
['fresh-to-def','FRESH TO DEF Leave In Curl Refresher','The Doux','moisturise',26000,1,'files/Fresh_to_Def_1_720x_b8e481d3-a6f0-4b65-af07-670150dd1237.webp?v=1796473934','Detangles, defrizzes and wakes up day three curls with instant bounce.'],
['curl-love-milk','Curl Love Moisture Milk','Camille Rose Naturals','moisturise',28000,0,'products/CamilleRoseCurlLoveMoistureMilk.png?v=1611008274','Rice milk thickened with avocado, castor and macadamia oils.'],
['pom-honey-leave-in','Pomegranate & Honey Leave In Conditioner','Mielle Organics','moisturise',19500,0,'products/24MiellePomegranateHoneyLeaveInConditioner.png?v=1610985122','Lightweight Type 4 leave in that adds shine and prevents frizz.'],

['whipped-batter','Whipped Batter','Kinky Apothecary','seal',12200,0,'products/WhippedBatter_bfa41f6d-8b50-4f94-b11d-27ec74ccb96d.png?v=1611171047','Our own top to toe favourite. Shea butter, aloe vera and selected oils whipped into something you will want to eat.'],
['jbco-extra-dark','Jamaican Black Castor Oil (Extra Dark)','Sunny Isle','seal',10600,0,'products/SunnyIsleJamaicanBlackCastorOilExtraDark.png?v=1611146134','The highest ash content, thick and rich. Roasted and ground the traditional way.'],
['jbco-regular','Jamaican Black Castor Oil (Regular)','Sunny Isle','seal',10600,0,'products/SunnyIsleJamaicanBlackCastorOil.png?v=1611148734','Traditionally processed from organic seeds roasted and hand ground.'],
['tgin-jbco-serum','Jamaican Black Castor Oil Growth Serum','TGIN','seal',18000,1,'files/TGINJamaican_Black_Castor_Oil_Serum.webp?v=1764611676','Restores life to dry, damaged hair and supports stronger regrowth along edges and ends.'],
['rosemary-mint-oil','Rosemary Mint Scalp & Hair Strengthening Oil','Mielle Organics','seal',20500,1,'products/18-MielleOrganicsRosemaryMintScalpStrengtheningOil.png?v=1610981764','More than 30 essential oils and biotin for longer, stronger, healthier hair.'],
['rosemary-mint-light','Rosemary Mint (Light) Scalp Oil','Mielle Organics','seal',20500,1,'files/MielleRosemaryMintScalpStrengtheningOil.webp?v=1706168512','The lighter version of the cult oil for fine strands and low porosity hair.'],
['almond-jai','Almond Jai Twisting Butter','Camille Rose Naturals','seal',25500,1,'products/27-CamilleRoseAlmondJaiTwistingButter.jpg?v=1611008634','Pumpkin, macadamia and olive oils churned into almond milk with a drizzle of honey.'],

['curl-maker','Curl Maker','Camille Rose Naturals','style',28000,1,'products/32-CamilleRoseCurlMaker.jpg?v=1611011947','A defining jelly with marshmallow and agave for glossy, touchable curls.'],
['coil-custard','Pomegranate & Honey Coil Sculpting Custard','Mielle Organics','style',19500,0,'products/19MiellePomegranateHoneyCoilSculptingCustard.jpg?v=1610979957','Moisturising custard gel for deep coil definition.'],
['curl-smoothie','Pomegranate & Honey Curl Smoothie','Mielle Organics','style',19500,1,'products/MiellePomegranateHoneyCurlSmoothie.png?v=1611007159','Soft definition with long lasting moisture, made for Type 4 hair.'],
['twisting-souffle','Pomegranate & Honey Twisting Soufflé','Mielle Organics','style',19500,1,'products/17-MiellePomegranateHoneyTwistingSouffle.jpg?v=1610975993','Conditions while you twist for plump, defined twist outs.'],
['twist-define','Twist and Define Cream','TGIN','style',19500,1,'products/113-twist_define_tgin.jpg?v=1608711156','Coconut and vitamin E for smooth, shiny twists with lasting definition.'],
['curl-bomb','Curl Bomb Moisturizing Styling Gel','TGIN','style',24000,1,'files/TGINCurl_Bomb_Moisturizing_Styling_Gel.webp?v=1764338997','Soft, touchable curls without the crunch.'],
['pop-lock','POP LOCK 5 Day Curl Forming Glaze','The Doux','style',26000,1,'files/PopLock1_720x_e4ce5bd2-1508-44df-9d9b-d30778420873.webp?v=1796474078','Set your wash and go with one styler. Firm hold, high shine, humidity proof.'],
['mousse-def','Mousse Def Texture Foam','The Doux','style',26000,1,'files/Screenshot2026-12-11at13.47.54.png?v=1796993493','The foam that put The Doux on the map. Lightweight, medium to firm hold.'],
['blueberry-bliss','Blueberry Bliss Control Jelly','CURLS','style',26150,1,'products/CURLSblueberryblisscurlcontroljelly.png?v=1611145454','Define, defrizz and hold in one step with blueberry extract and raw castor oil.'],
['twist-curl-jelly','Twist & Curl Jelly with Aloe and Flaxseed','Namaste Organics','style',8000,1,'products/NamasteOrganicsTwistCurlJelly.png?v=1613486254','Organic aloe and flaxseed gel for gentle hold and natural shine.'],
['shea-coco-cream','Shea Coco Natural Hair Style Cream','Taliah Waajid','style',8000,1,'products/56-Taliah_Waajid_Shea_Coco_Style_Cream__20465.1488912133.1280.1280.jpg?v=1608708177','Shea, castor and coconut oils soften even the toughest coils.'],
['pom-edge-gel','Pomegranate & Honey Super Hold Edge Gel','Mielle Organics','style',12000,1,'files/MiellePomegranateHoneyEdgeGel.png?v=1796474399','Sleek, shiny edges with biotin to support healthy growth.'],
['smooth-hold-edge','Smooth & Hold Edge Control','TGIN','style',15000,1,'files/tgin-smooth-hold-edge-control-4oz-black-owned-coconut-free-colour-safe-cruelty-gel-naturalistic-products-385.webp?v=1764598880','Nettle leaf and castor oil hold edges in place without flaking.'],
['wax-stick','Miracle Styling Smooth & Sleek Wax Stick','TGIN','style',27000,1,'files/TGIN-Smooth-and-Sleek-Wax-Stick-front.webp?v=1764337476','Castor oil and squalane for sleek, polished styles with ease.'],

['ever-balm','Ever Balm','Arami Essentials','body',8500,1,'files/arami-ever-balm-scaled-1-1536x1536-1-1.jpg?v=1730465706','An ultra healing multi use balm for dry skin, texture and uneven tone.'],
['joy-oil','Joy Oil','Arami Essentials','body',11500,1,'files/Arami-Essentials-Joy-Oil-scaled-2-1536x1536.jpg?v=1690907180','An infused oil for face and hair.'],
['onyx-light','Onyx Light','Arami Essentials','body',11000,1,'products/AramiEssentialsOnyxLight.jpg?v=1633612381','Raw African black soap made from the ash of plants found in the lushest regions of West Africa.'],
['glow-oil','Glow Oil (Unscented)','Arami Essentials','body',12400,0,'products/97-AramiEssentialsGlow-Oil-unscented.png?v=1611333433','One ingredient: pure cold pressed shea nut oil for soft, glowing skin.'],
['lemongrass-scrub','Lemongrass & Bergamot Brightening Sugar Scrub','Namaste Organics','body',9000,1,'products/NamasteLemongrassBergamotScrub.png?v=1613149108','Gently exfoliates dry, flaky skin and hydrates without clogging.'],

['rosemary-eo','Rosemary Essential Oil','Kinky Apothecary','oils',8000,1,'files/Rosemary.jpg?v=1709213955','Stimulating and widely believed to curb hair loss. Avoid if you have high blood pressure.'],
['lavender-eo','Lavender Essential Oil','Kinky Apothecary','oils',7500,1,'files/Lavender.jpg?v=1709212992','Calming oil that stimulates circulation and helps with dandruff.'],
['tea-tree-eo','Tea Tree Essential Oil','Kinky Apothecary','oils',7000,1,'files/TeaTree.jpg?v=1709214304','Deep cleansing and antiseptic. A drop or two in a carrier oil soothes an itchy scalp.'],
['peppermint-eo','Peppermint Essential Oil','Kinky Apothecary','oils',7000,0,'files/Peppermint.jpg?v=1709213638','Refreshing and invigorating. A few drops make a great addition to shampoo.'],
['cedarwood-eo','Cedarwood Essential Oil','Kinky Apothecary','oils',6500,1,'files/Cedarwood.jpg?v=1709208942','Calming and balancing, and a classic in growth blends with thyme and rosemary.'],
['clary-sage-eo','Clary Sage Essential Oil','Kinky Apothecary','oils',8000,1,'files/ClarySage.jpg?v=1709211573','Relaxing and balancing, with a sense of wellbeing in every drop.'],
['eucalyptus-eo','Eucalyptus Essential Oil','Kinky Apothecary','oils',7000,1,'files/Eucalyptus.png?v=1710855306','Strong, fresh and cleansing for mind and body.'],
['avocado-oil','Avocado Oil','Kinky Apothecary','oils',9500,0,'files/Avocado.jpg?v=1709218762','Vitamins A, D and E in a carrier oil that sinks straight in.'],

['detangler-brush','Travel Size Detangler Brush','Felicia Leatherwood','tools',19500,1,'products/52-FeliciaLeatherwoodTravelSizeDetanglerBrush.jpg?v=1608707077','Exclusive in Nigeria to Kinky Apothecary. The brush natural hair expert Felicia Leatherwood designed for coils.'],
['microfibre-towel','Microfibre Towel','Kinky Apothecary','tools',7000,1,'files/NKScopy_3ce8849e-cea5-45b8-96a4-0d7734d84003.png?v=1709210551','Absorbs excess water fast, without breakage or frizz. 85 × 45 cm.'],
['mist-bottle','Fine Mist Spray Bottle','Kinky Apothecary','tools',8500,1,'files/NKScopy2_19065c38-ec40-4204-bd47-5d268e7fd3d9.png?v=1709210794','For water, aloe juice or your own blend between washes.'],
['water-bottle','Beach Please Insulated Water Bottle','Kinky Apothecary','tools',25000,1,'files/NKS_c6e4a4f3-a13e-4676-a543-ad90a882c12c.png?v=1709210254','Cold for 24 hours, hot for 18. Because hydration starts inside. 500 ml.'],
['gift-card','Kinky Apothecary Gift Card','Kinky Apothecary','tools',5000,1,'files/KAGiftCard.png?v=1703262316','Give the gift of fabulous hair and let them choose.']
];

const PRODUCTS = RAW.map(([handle,title,brand,ritual,price,inStock,img,desc]) => ({
  handle,title,brand,ritual,price,inStock:!!inStock,img:CDN+img,desc
}));

const BESTSELLERS = ['aloe-water-elixir','curl-maker','honey-miracle-mask','rosemary-mint-oil','coconut-cowash','detangler-brush','whipped-batter','jbco-extra-dark'];

const SERVICES = [
  { group:'Signature Washday', items:[
    ['Signature Washday (Standard)','Cleanse, treatment and quick style, the KA way.',35000,'2 to 3 hrs'],
    ["Signature Washday (Wash 'n Curl Set)",'Full washday finished with a defined curl set.',35000,'2 to 3 hrs'],
    ['Signature Washday (Kids)','The full ritual, sized for little heads.',20000,'1.5 hrs']]},
  { group:'Braids', items:[
    ['Braids Only (bra strap length or shorter)','Styling without a washday.',28000,'3 to 4 hrs'],
    ['Braids Only (longer than bra strap)','Styling without a washday.',35000,'4 to 5 hrs'],
    ['Washday Braid Add on (bra strap or shorter)','Book with a Signature Washday.',18000,'+2 hrs']]},
  { group:'Dry styling', items:[
    ['Quick Style Only','A fresh style, no wash.',25000,'1 hr'],
    ['Quick Style Only (Kids)','A fresh style, no wash.',17500,'45 min']]},
  { group:'Add ons', items:[
    ['Trim','Shape and healthy ends.',15000,'30 min'],
    ['Intricate Style Upgrade (no extensions)','For detailed styling.',10000,'+45 min'],
    ['Takedown (Basic)','Gentle removal of your existing style.',5000,'30 min'],
    ['Takedown (Detailed)','For longer or more involved styles.',7500,'1 hr']]}
];

const IMG = {
  lime: CDN+'files/slide_04.jpg',
  orange: CDN+'files/slide_05.jpg',
  yellow: CDN+'files/slide_06.jpg',
  cloud: 'https://www.kinkyapothecary.com/cdn/shop/files/header_image_2_1200x.png?v=1614331121',
  shelf1: 'https://www.kinkyapothecary.com/cdn/shop/files/fourth_1024x1024.png?v=1614333785',
  box: 'https://www.kinkyapothecary.com/cdn/shop/files/natural_1024x1024.png?v=1614333784',
  shelf2: 'https://www.kinkyapothecary.com/cdn/shop/files/africa_1024x1024.png?v=1614333785',
  shelf3: 'https://www.kinkyapothecary.com/cdn/shop/files/introduction_1024x1024.png?v=1614333816'
};

/* About us film. To use a real video instead of the photo film, set one of these:
   youtube: the video ID (e.g. 'dQw4w9WgXcQ'), or mp4: a URL or path such as 'assets/about.mp4' */
const ABOUT_VIDEO = { youtube: '', mp4: '' };

const FILM = [
  { img: CDN+'files/slide_04.jpg', pos:'center 20%', kx:'-3%', ky:'2%', tag:'Lagos, late 2000s', text:'Natural hair was rare here. Products for it were rarer.' },
  { img: CDN+'files/slide_05.jpg', pos:'center 22%', kx:'3%', ky:'-2%', tag:'Meet Nibi', text:'Nibi Lawson wore hers anyway, whatever people at work or strangers had to say.' },
  { img: 'https://www.kinkyapothecary.com/cdn/shop/files/header_image_2_1200x.png?v=1614331121', pos:'center', kx:'-2%', ky:'-2%', tag:'2010', text:'So she started Kinky Apothecary to fill the gap.' },
  { img: 'https://www.kinkyapothecary.com/cdn/shop/files/fourth_1024x1024.png?v=1614333785', pos:'center', kx:'2%', ky:'2%', tag:'Good, clean products', text:'Every brand vetted, every formula matched to real hair types.' },
  { img: 'https://www.kinkyapothecary.com/cdn/shop/files/natural_1024x1024.png?v=1614333784', pos:'center', kx:'-2%', ky:'1%', tag:'A decade of community', text:'Meetups, collaborations and advice, one naturalista at a time.' },
  { img: 'https://www.kinkyapothecary.com/cdn/shop/files/introduction_1024x1024.png?v=1614333816', pos:'center', kx:'2%', ky:'-1%', tag:'KA 2.0', text:'Rebuilt around you: regimens, quizzes and online consultations.' },
  { img: CDN+'files/slide_06.jpg', pos:'center 25%', kx:'0%', ky:'-3%', tag:'Lekki, Lagos', text:'By us, for us. Welcome to our world.' }
];

/* Hero film: focus points on the cloud group photo (fractions of the image) */
const HERO_LOOKS = [
  { fx:.282, fy:.31, name:'Long, defined curls', shop:['curl-maker','fresh-to-def'] },
  { fx:.393, fy:.45, name:'Double puffs', shop:['pom-edge-gel','shea-coco-cream'] },
  { fx:.480, fy:.255, name:'The big afro', shop:['butter-cream','almond-jai'] },
  { fx:.584, fy:.345, name:'Sleek and stretched', shop:['wax-stick','smooth-hold-edge'] },
  { fx:.630, fy:.395, name:'Blown out volume', shop:['rosemary-mint-oil','green-tea-leave-in'] },
  { fx:.704, fy:.28, name:'Short, rounded afro', shop:['mousse-def','aloe-water-elixir'] }
];

const ICON_CDN = 'https://cdn.shopify.com/s/files/1/0300/7433/9427/files/';
const WHY_US = [
  ['new_icon-4.png','By us, for us','Created by a black woman for the issues black women face. We have been there ourselves.'],
  ['new_icon-2.png','Good, clean products','A curation of top quality, clean products only. Every brand is vetted.'],
  ['new_icon-3.png','Personalisation','Hair is almost as unique as a fingerprint, so we find a solution just for you.'],
  ['new_icon-6.png','Global shipping','Get your hands on our products wherever you are in the world.'],
  ['new_icon-8.png','Online consultations','Craving the personal touch? Talk one on one with one of our expert advisers.'],
  ['new_icon-1.png','Data driven','Haircare experts, formulating chemists and our testing team, plus ten years of community insight.'],
  ['new_icon-5.png','Backed by science','Our recommendations follow your hair\'s properties, not guesswork.'],
  ['new_icon-9.png','More than hair','Skincare, bath and body, kids\' and men\'s products too.'],
  ['new_icon-10.png','Convenience','Same day delivery in some locations, and faster delivery everywhere else.'],
  ['new_icon-7.png','Doing good','We support organisations working to make the world a better place.']
];
const REVIEWS = [
  ['Obsessed with this! Absolutely in love with this Whipped Batter (I used to think it was spelt "butter" lol). It smells so yummy. It has a very nice consistency too.','Annia','14 June 2016','#F7B6D2'],
  ['I was lucky enough to get a free online consultation with Kinky Apothecary and I was very impressed. They were super knowledgeable about hair and gave me useful suggestions and tips that have done wonders for the condition of my hair!','Funmi S','2 June 2020','#D3E36A'],
  ['Fantastic range of products, great source of advice and fast delivery! Super happy customer. My curls thank you!','Fiona H','13 August 2020','#FFC24D'],
  ['Big fan. Great products, great service, cool brand. My beard and hair are always happy, especially post Kinky shea butter.','Papa O','27 August 2020','#CFB0DD'],
  ['Great products, professional service and quick delivery. I continue to be a satisfied customer!','Kofo O','17 July 2020','#FF8A5C'],
  ['Is the Whipped Batter ever coming back? I have been checking for ages! Really love it and it has been a hard long year without it!','Zika C','5 September 2019','#A9E3C4'],
  ['KA Whipped Batter is the best and only Whipped Batter worth using. Awesome all round!','Kemi O','14 December 2016','#BFD0F2']
];
