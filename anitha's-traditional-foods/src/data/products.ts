import { Product } from '../types';

import wildHoneyImg from '../assets/images/wild_honey_peppercorn_1788089608205.jpg';
import sunCuredCitronImg from '../assets/images/sun_cured_citron_1788089631555.jpg';
import lakadongTurmericImg from '../assets/images/lakadong_turmeric_1788089657273.jpg';
import soapstoneKalchattiImg from '../assets/images/soapstone_kalchatti_1788089688163.jpg';
import greenCardamomImg from '../assets/images/green_cardamom_reserve_1788089704622.jpg';
import vathaKuzhambuImg from '../assets/images/vatha_kuzhambu_paste_1788089729502.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'heirloom-mango',
    number: 'No. 01',
    name: 'Heirloom Mango',
    category: 'Preserves',
    provenance: 'ANCIENT RECIPE PRESERVE',
    subtitle: 'Steeped in earthen vats for 18 lunar cycles',
    description: 'Sun-dried and steeped in cold-pressed sesame oil, aged in earthen vats for profound depth.',
    detailedDescription: [
      'Sun-dried and steeped in cold-pressed sesame oil, aged in earthen vats for profound depth and complex umami notes.',
      'Crafted from native wild mango varietals hand-harvested in Thanjavur orchards, paired with wood-smoked mustard seeds and hand-pounded sea salt.'
    ],
    notes: 'Aged in earthen vats under sun and shadow',
    basePrice: 3750,
    weightOptions: [
      { weight: '350g', price: 3750 },
      { weight: '700g', price: 6800 },
    ],
    batchNo: '019-TNJ',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCE_rqArA5rWCCOhVlN28A0vrQ8sVsC8kXGx0nI7_No9nCmLwchPUfvHEGYddudSnOl0Z_qwSk7YkM507gF6wDMoo4WNZ_11vZ_KajaaiUnL4UhW-3nGuw4fJhosRPqN1Y-1CPILmPvM8J_3bj3N31WSSxpmyR_vUbhx3MAa4rJKOFzs5UH9kitvdg8kiLsM27NabpjnxHWfwC5vn09-bE12Gymgbv9zyzHwmuhpP-i28PBGq73EMl5vA',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB_R8wrcpy4CaFaw9GdcQ7y_MMdrCFrnSbn8TY-uflluAxbwnQeYTBM3n5NVCGr2Yd8OF6PEHBB8xqD-iReN34JalOF7hGktwwDYoloVT_YzFRwt-3JnXUStpiffY7nPsGEhfK740F2SLdEQnojQBXO6BTUOhgbYWXVSQh4wXMe1hLpHtDteYMPkjqkZYTHG_bx15nH7rnuJ7IYe3Sd06-z4io11v_ipCCgk6JZpM_92g3ci0EZCj5oUQ'
    ],
    tastingNotes: 'Intense tangy brightness balanced with fermented funk, warm toasted fenugreek, and lingering sesame warmth.',
    provenanceDetails: 'Thanjavur Delta, Tamil Nadu. Fermented according to 19th-century royal household manuscripts.',
    processDetails: '18-month slow fermentation sealed in unglazed terracotta jars buried partially in clay hearths.',
    originDistrict: 'Thanjavur, Tamil Nadu',
    isOrganic: true
  },
  {
    id: 'wild-honey-peppercorn',
    number: 'No. 02',
    name: 'Wild Honey & Tellicherry Peppercorns',
    category: 'Elixirs',
    provenance: 'RAW FOREST APICULTURE',
    subtitle: 'Harvested from sheer Nilgiri rock cliffs',
    description: 'Raw multifloral cliff honey steeped with cracked sun-cured Tellicherry bold black peppercorns for a warm, spicy nectar.',
    detailedDescription: [
      'Harvested by indigenous Kurumba gatherers from the sheer cliffs of the Nilgiri Biosphere Reserve, this raw honey captures the nectar of hundreds of wild medicinal forest blooms.',
      'We infuse whole cracked Tellicherry bold peppercorns over four weeks, allowing their sharp volatile piperine to dissolve into the dense, floral liquid gold.'
    ],
    notes: 'Wild cliff apiculture infused with single-estate black pepper',
    basePrice: 3200,
    weightOptions: [
      { weight: '350g', price: 3200 },
      { weight: '750g', price: 5900 }
    ],
    batchNo: '011-NIL',
    images: [
      wildHoneyImg,
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDMFA1c_yv18ani9UNhbbl_r72iGKiye7M4IgeuVZSLNVRc6bSRD1DlRrJlMOYFmeFmXSE6stWUV7iSWcDPIaQYL8hmpTgdl7gy7_zngwH_MHHoWOcCCM8drHVjVGOpTSitgsK5DwtgIUnALqu7Vyh8xgbH2HSlP4zMH7fAgtkf6fc3MAD0ult2Evg1L-amVgDroKBGeCJVGprHErttKFRNtiullgzu59Ok3fzkcPbbc-oJDEtrUucpxw'
    ],
    tastingNotes: 'Resinous floral bouquet upfront transitioning to sweet caramelized notes with an invigorating, fiery black pepper finish.',
    provenanceDetails: 'Nilgiri Biosphere Reserve, Western Ghats. Harvested during the post-monsoon flowering cycle.',
    processDetails: 'Raw, unpasteurized cold gravity filtration without heat treatment or micro-filtration.',
    originDistrict: 'Nilgiris, Tamil Nadu & Malabar, Kerala',
    isOrganic: true
  },
  {
    id: 'sun-cured-citron',
    number: 'No. 03',
    name: 'Sun-Cured Narthangai (Wild Citron)',
    category: 'Preserves',
    provenance: 'SOLAR-SALT FERMENTATION',
    subtitle: 'Medicinal wild citron cured in porcelain martabans',
    description: 'Bitter-sour heritage wild citrons cured in coarse sea salt under the blazing sun, drenched in wood-pressed gingelly oil.',
    detailedDescription: [
      'Narthangai (wild bitter orange citron) is celebrated in ancient Ayurvedic treatises for its digestive restorative properties.',
      'Each fruit is quartered, salted by hand, and placed on rooftop terraces in glazed martaban jars for 12 months, developing a rich dark mahogany color and profound digestive complexity.'
    ],
    notes: 'Cured through four seasons of solar exposure',
    basePrice: 2450,
    weightOptions: [
      { weight: '300g', price: 2450 },
      { weight: '650g', price: 4600 }
    ],
    batchNo: '033-POL',
    images: [
      sunCuredCitronImg,
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCE_rqArA5rWCCOhVlN28A0vrQ8sVsC8kXGx0nI7_No9nCmLwchPUfvHEGYddudSnOl0Z_qwSk7YkM507gF6wDMoo4WNZ_11vZ_KajaaiUnL4UhW-3nGuw4fJhosRPqN1Y-1CPILmPvM8J_3bj3N31WSSxpmyR_vUbhx3MAa4rJKOFzs5UH9kitvdg8kiLsM27NabpjnxHWfwC5vn09-bE12Gymgbv9zyzHwmuhpP-i28PBGq73EMl5vA'
    ],
    tastingNotes: 'Deep citrus bitterness that blossoms into savoury saltiness, warm roasted asafoetida, and lingering tangy brightness.',
    provenanceDetails: 'Pollachi Foothills, Anamalai Range. Grown organically on shade-grown polyculture farms.',
    processDetails: '100% solar curing without artificial preservatives or synthetic vinegar.',
    originDistrict: 'Pollachi, Tamil Nadu',
    isOrganic: true
  },
  {
    id: 'ghee-saffron',
    number: 'No. 04',
    name: 'Ghee & Saffron',
    category: 'Elixirs',
    provenance: 'MEDICINAL & CULINARY ELIXIR',
    subtitle: 'Infused over slow hardwood embers',
    description: 'Clarified butter infused with Kashmiri saffron strands, slow-simmered over a wood fire.',
    detailedDescription: [
      'Clarified butter infused with Kashmiri saffron strands, slow-simmered over a wood fire for aromatic supremacy.',
      'Extracted from grass-fed indigenous Kangayam cow milk, churned with bilona wooden sticks before slow gold simmering.'
    ],
    notes: 'Kashmir Mogra saffron infused in bilona ghee',
    basePrice: 7100,
    weightOptions: [
      { weight: '250ml', price: 7100 },
      { weight: '500ml', price: 13200 },
    ],
    batchNo: '007-KSH',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDMFA1c_yv18ani9UNhbbl_r72iGKiye7M4IgeuVZSLNVRc6bSRD1DlRrJlMOYFmeFmXSE6stWUV7iSWcDPIaQYL8hmpTgdl7gy7_zngwH_MHHoWOcCCM8drHVjVGOpTSitgsK5DwtgIUnALqu7Vyh8xgbH2HSlP4zMH7fAgtkf6fc3MAD0ult2Evg1L-amVgDroKBGeCJVGprHErttKFRNtiullgzu59Ok3fzkcPbbc-oJDEtrUucpxw',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCMm8ZMB0QgK6gLxMRhPQA7VdfB9SVj3njMp9OvCjQm4WxSTU06OXr-85m8rEs_p2QelZT7cXF8nbmLKF5l2nkeyCiyHMmfbXaZH607CIvPAioN84Hvakm4A6-ZUd3QAt0deuGV9xGgn0prCFudq_PTfoPVoBALmWLCX2iO8_oZhnGFAcDR4LCO24GY0KyNNgf5YuKVSUBG75ACGWThJaDLCUBOcqHzqw4aEXJNmlSse3J4mcNg1wNRTQ'
    ],
    tastingNotes: 'Velvety, nutty brown-butter base with sweet floral saffron and honeyed afterglow.',
    provenanceDetails: 'Pampore, Kashmir & Kangayam pasture lands. Small seasonal batch released twice annually.',
    processDetails: 'Simmered over aged tamarind wood coals in heavy tin-lined bronze cauldrons.',
    originDistrict: 'Pampore, Kashmir & Kangayam, Tamil Nadu',
    isOrganic: true
  },
  {
    id: 'virgin-sesame-palm',
    number: 'No. 05',
    name: 'Wood-Pressed Gingelly & Palm Nectar',
    category: 'Elixirs',
    provenance: 'VAAGAI WOOD CHEKKU OIL',
    subtitle: 'Cold-crushed with dark Karupatti palm jaggery',
    description: 'Black sesame seeds slow-pressed in vaagai timber mortars with unrefined crystalline palm jaggery for smoky velvet smoothness.',
    detailedDescription: [
      'Extracted using slow-moving ancestral vaagai (Albizia lebbeck) wood presses that never exceed 38°C during crushing.',
      'Blended during extraction with pure Udanangudi palm jaggery, creating a nutty, naturally sweet oil essential for traditional rasams, chutneys, and idli pairings.'
    ],
    notes: 'Zero-heat stone and timber extraction',
    basePrice: 2800,
    weightOptions: [
      { weight: '500ml', price: 2800 },
      { weight: '1000ml', price: 5200 }
    ],
    batchNo: '028-SLM',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCMm8ZMB0QgK6gLxMRhPQA7VdfB9SVj3njMp9OvCjQm4WxSTU06OXr-85m8rEs_p2QelZT7cXF8nbmLKF5l2nkeyCiyHMmfbXaZH607CIvPAioN84Hvakm4A6-ZUd3QAt0deuGV9xGgn0prCFudq_PTfoPVoBALmWLCX2iO8_oZhnGFAcDR4LCO24GY0KyNNgf5YuKVSUBG75ACGWThJaDLCUBOcqHzqw4aEXJNmlSse3J4mcNg1wNRTQ',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDMFA1c_yv18ani9UNhbbl_r72iGKiye7M4IgeuVZSLNVRc6bSRD1DlRrJlMOYFmeFmXSE6stWUV7iSWcDPIaQYL8hmpTgdl7gy7_zngwH_MHHoWOcCCM8drHVjVGOpTSitgsK5DwtgIUnALqu7Vyh8xgbH2HSlP4zMH7fAgtkf6fc3MAD0ult2Evg1L-amVgDroKBGeCJVGprHErttKFRNtiullgzu59Ok3fzkcPbbc-oJDEtrUucpxw'
    ],
    tastingNotes: 'Intense roasted sesame aroma, earthy molasses undertone, and silky mouthfeel with no astringency.',
    provenanceDetails: 'Salem & Tuticorin agricultural belts. Sourced from organic black sesame seed growers.',
    processDetails: 'Cold-pressed in traditional wooden rotaries operated below 14 RPM.',
    originDistrict: 'Salem & Tirunelveli, Tamil Nadu',
    isOrganic: true
  },
  {
    id: 'slow-cooked-curry',
    number: 'No. 06',
    name: 'Slow-Cooked Chettinad Reserve',
    category: 'Preserves',
    provenance: 'COPPER HEARTH REDUCTION',
    subtitle: 'Prepared over hardwood embers in hammered copper',
    description: 'Prepared over hardwood embers for unmatched depth of flavor and rich caramelized spice reduction.',
    detailedDescription: [
      'Prepared over hardwood embers in hammered copper for unmatched depth of flavor and slow-reduced caramelization.',
      'A dense paste base made of shallots, roasted fennel, stone flower (kalpasi), and marathi mokku cooked down for 14 hours.'
    ],
    notes: '14-hour reduction in hand-beaten bronze and copper',
    basePrice: 5400,
    weightOptions: [
      { weight: '450g', price: 5400 },
      { weight: '900g', price: 9800 },
    ],
    batchNo: '051-CKD',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCzCHIYb9UAyxU6hQXp0O6LJ3nav52sqcFiAMvdlrcDZwl7AynYjZ2R2rKmWxjKZIqFyIhPa6vOKq9OmuxMDTXq1yqA9GZ7fS7cO5dOKDSgHyNgzsOfsZPFyg0EbM-OfHZ8fPvddMvgwjNj9GkCqTHDmpwjMfSuamBul_wkfdQ7RSJOjdbwawXISm7BMylud5w7_PGFtqxljlhPzXQz6BnFjr6yUoFWlh9ozarzXGcePYQ7DXh1PSOHCA',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB_R8wrcpy4CaFaw9GdcQ7y_MMdrCFrnSbn8TY-uflluAxbwnQeYTBM3n5NVCGr2Yd8OF6PEHBB8xqD-iReN34JalOF7hGktwwDYoloVT_YzFRwt-3JnXUStpiffY7nPsGEhfK740F2SLdEQnojQBXO6BTUOhgbYWXVSQh4wXMe1hLpHtDteYMPkjqkZYTHG_bx15nH7rnuJ7IYe3Sd06-z4io11v_ipCCgk6JZpM_92g3ci0EZCj5oUQ'
    ],
    tastingNotes: 'Dark cocoa undertones, black pepper sting, roasted coconut sweetness, and smoky charred crust finish.',
    provenanceDetails: 'Karaikudi, Chettinad, Tamil Nadu. Traditional merchant family ancestral recipe.',
    processDetails: 'Wood embers monitored at precisely 85°C to avoid scorching the delicate essential oils.',
    originDistrict: 'Chettinad, Tamil Nadu',
    isOrganic: true
  },
  {
    id: 'byadgi-reserve-chili',
    number: 'No. 07',
    name: 'Byadgi Reserve Chili Powder',
    category: 'Spices',
    provenance: 'SINGLE-ORIGIN SPICE BLEND',
    subtitle: 'Ground in small batches in Madurai',
    description: 'Sourced exclusively from generational family farms in the heart of Karnataka, our Byadgi Reserve is characterized by its deep, resonant crimson hue and mild, complex heat profile.',
    detailedDescription: [
      "Sourced exclusively from generational family farms in the heart of Karnataka, our Byadgi Reserve is characterized by its deep, resonant crimson hue and mild, complex heat profile. This isn't merely a spice; it's a foundational element of authentic Southern Indian cuisine, cultivated with reverence for the soil and the sun.",
      "We employ traditional stone-grinding techniques, moving slowly to ensure the volatile oils remain intact. This meticulous, time-honored process results in a powder that imparts an unparalleled depth of flavor and a rich, glowing color to your dishes, without overwhelming heat."
    ],
    notes: 'Ground in small batches in Madurai',
    basePrice: 850,
    weightOptions: [
      { weight: '250g', price: 850 },
      { weight: '500g', price: 1550 },
      { weight: '1kg', price: 2900 },
    ],
    batchNo: '042-MDU',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBjwMrqhAkAFWFBwSV97kplxsGBDjHADicR3M5Keq-QhoIvEks4nvXjg0BjvIN2O5qF41PlRHTtg198wKhId7we-pej3HloNqQHHDUpcIKrQr8qrfEzoY8qfcTr33pyxsJBdESfElNcUTku2NMzLlpS0laFIdxqT1jdweAw60OIbItJCICV6WjYqwZ9RmvBDz2uAatK9l1jrnlkcyLaqyR2Os52vxaRMyxSEgTodQT1zbWNDEszJAItDw',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDfKCVV9mrTMiwK5dNTf4MEJ1Kpqro1KgxJqrJpLFOz2L-KRUWwpdljmFDn-8R0NfY8_yuYgtnyw9UWvoipVg3TBsLhre35lDX7Ezdge7r-xfavv6l1GBhYEfKothlkibKkG3fbyG8ZMkDMWhjLPNDkx5l88wRBQ23NxhT3GIa8n9b0PKZhUiJWO26nUUW-sUQ8kpaJJrTxeafZg5K94gIAEcJgYr-dvIFelirWNe1tJewwd8hKHQZfCg',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCxjCuy9Uq-PlDzn_VQDKbb6enWUCzLHG350KC1DTPiMuzPdrFO82HJZQwM6URHNKcxAsxcYv2mL9S-Uc_p2gqBZIjLHQBuBUfL5iCquwnOz8ksokLaSNl4DjU_WMzxdLgfDGM_iHDVhMf_1mJ5qlGkL7j7BmUj8IAMl7V6hlUPN4QiDOtw5e6smMxVuJA_yBaElz4DpHU8AUhhyCklp6HkRw50jpFh1XsDTXyNZZcG7VzCDAZMF7PHjw'
    ],
    tastingNotes: 'Expect notes of sun-dried tomato, smoked paprika, and a subtle earthy sweetness. Ideal for enriching gravies, marinades, and traditional sambars where vibrant color and nuanced flavor are paramount over pure piquancy.',
    provenanceDetails: 'Cultivated in the Dharwad district. Harvested during the peak dry season to ensure optimal moisture content before slow stone-milling in our Madurai facility.',
    processDetails: 'Cold-milled in hand-carved black granite mortars with zero thermal degradation of aromatic capsaicinoids.',
    originDistrict: 'Dharwad, Karnataka & Madurai, Tamil Nadu',
    isOrganic: true
  },
  {
    id: 'lakadong-gold-turmeric',
    number: 'No. 08',
    name: 'Lakadong Gold & Black Turmeric',
    category: 'Spices',
    provenance: 'HIGH-CURCUMIN RHIZOMES',
    subtitle: 'Tested at 9.4% active natural curcumin content',
    description: 'Rare mountain turmeric grown in organic Meghalaya hills, stone-pulverized with rare medicinal black turmeric.',
    detailedDescription: [
      'Heirloom Lakadong turmeric is famed worldwide for having the highest naturally occurring curcumin percentage (over 9%).',
      'We combine it with forest-foraged Karumanjal (black turmeric), stone-milling them at cold temperatures to retain therapeutic volatile turmerones.'
    ],
    notes: 'High-altitude rain-fed organic rhizomes',
    basePrice: 1650,
    weightOptions: [
      { weight: '200g', price: 1650 },
      { weight: '450g', price: 3100 },
      { weight: '1kg', price: 5800 }
    ],
    batchNo: '054-LKD',
    images: [
      lakadongTurmericImg,
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCxjCuy9Uq-PlDzn_VQDKbb6enWUCzLHG350KC1DTPiMuzPdrFO82HJZQwM6URHNKcxAsxcYv2mL9S-Uc_p2gqBZIjLHQBuBUfL5iCquwnOz8ksokLaSNl4DjU_WMzxdLgfDGM_iHDVhMf_1mJ5qlGkL7j7BmUj8IAMl7V6hlUPN4QiDOtw5e6smMxVuJA_yBaElz4DpHU8AUhhyCklp6HkRw50jpFh1XsDTXyNZZcG7VzCDAZMF7PHjw'
    ],
    tastingNotes: 'Vibrant saffron-golden tone with ginger warmth, earthy pine undertones, and clean, lingering astringency.',
    provenanceDetails: 'Jaintia Hills, Meghalaya & Kolli Hills, Tamil Nadu.',
    processDetails: 'Washed in mountain spring water, solar sliced, and slow stone-pulverized.',
    originDistrict: 'Jaintia Hills & Kolli Hills',
    isOrganic: true
  },
  {
    id: 'smoked-podi',
    number: 'No. 09',
    name: 'Smoked Podi',
    category: 'Spices',
    provenance: 'ARTISANAL GUNPOWDER BLEND',
    subtitle: 'Stone-ground on ancient granite mortars',
    description: 'Lentils and fiery red chilies, dry-roasted and stone-ground to a coarse, smoky finish.',
    detailedDescription: [
      'Lentils and fiery red chilies, dry-roasted over coconut husk embers and stone-ground to a coarse, smoky finish.',
      'Blended with roasted garlic, curry leaves, hing, and unrefined mineral salt for the iconic idli and rice accompaniment.'
    ],
    notes: 'Hardwood smoked lentils and Guntur chilies',
    basePrice: 2650,
    weightOptions: [
      { weight: '200g', price: 2650 },
      { weight: '400g', price: 4800 },
    ],
    batchNo: '088-CBE',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCXkDSLCgnm8gIai8xPtB1DTZ3Uy8jGSREVmvbh4uhe7aVB9_psGXAqPc_EqXUE3bI0x1y7wISg97URyyuwCTic9S5l3Q2H-rpXePUW2AVTTlt8PnFo9bORi_u7jZ_fxneQGmKoi8JqF-cVWyyxtHQF9Ilr95IICanXPyabjnkFcLcpnwRII7oI41nS4730JbK5ZECe5Uim_xg-_d27KmYfXd7GqgdHgRkBeJSoQyy8cOhqMyoHiGEr4A',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCYiDAMyJVDVqENwZ_uBdUaAr6ljsmI8aOsYQ2-bM7upb8V61PZGXqNNHW7cWIpOmR-4mPWiQF1bpeRHksHx9-fKSUB9ZMQj_1b2QEw_Yh5Ynhl7MVAuWODu2GLe1s2Q2yfwBdwm873hOnUYYUlpsJNPEqeyHPLuc73KECLHtxwadZ0mlUs3p20n_mSuv5Zmgkaaes3AsowiJ5LvYHJy7JaikqYuzS3VChf60DrN64yOIlp9vSpjdoVRQ'
    ],
    tastingNotes: 'Nutty roast forward with intense smoky punch, balanced by savoury umami and crackling crisp lentil granules.',
    provenanceDetails: 'Coimbatore black-soil farming belts. Hand-crushed to preserve grain architecture.',
    processDetails: 'Wood-fired iron wok roasting followed by manual granitic stone grinding.',
    originDistrict: 'Coimbatore, Tamil Nadu',
    isOrganic: true
  },
  {
    id: 'earthen-soapstone-kalchatti',
    number: 'No. 10',
    name: 'Seasoned Soapstone Kalchatti Uruli',
    category: 'Utensils',
    provenance: 'NATURAL STEATITE HEIRLOOM',
    subtitle: 'Hand-chiselled and 40-day milk seasoned',
    description: 'Heavy natural steatite (soapstone) cooking vessel quarried in Salem, cured by hand for 40 days to withstand direct flame.',
    detailedDescription: [
      'Kalchatti is the crown jewel of traditional South Indian culinary metallurgy and masonry. Mined from dense metamorphic soapstone veins in Salem.',
      'Pre-seasoned with raw milk, turmeric, and gingelly oil over forty consecutive days, this vessel distributes heat evenly, stays warm for hours after flame shutdown, and enriches curries with alkaline mineral sweetness.'
    ],
    notes: 'Pre-seasoned and ready for direct stove cookery',
    basePrice: 7800,
    weightOptions: [
      { weight: '1.5L Small Uruli', price: 7800 },
      { weight: '3.0L Feast Pot', price: 12400 }
    ],
    batchNo: '017-SLM',
    images: [
      soapstoneKalchattiImg,
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBs7pRFDPcJGhdmTWJADoC2fX_rQk42U1qwfYizhPse5REQy12xZR9WLju_yaPMGqybhgbQmfeVzHFdrp2CqdlDyAGWOLZSrcDFRs7hJlTNwpbbeN4QhjoL3D_j2nKgP_FDOl-YgMAJ88MLfAtxa0DqNecI-7VWzAqko_X0V_N5hbssNkFPnFzB3STQb6zqY0Ai1_ld4wf257td3TrzrYDX0KPxIhDen9vmzajfixzCnVPF0capxDxTiw'
    ],
    tastingNotes: 'Nutritive mineral retention that mellows sharp tamarind acids into silky, deeply round savory notes.',
    provenanceDetails: 'Salem Hills, Tamil Nadu. Hand-turned on slow foot-pedal lathes by 4th generation stone artisans.',
    processDetails: '40-day generational curing using turmeric baths and cold-pressed sesame oil saturations.',
    originDistrict: 'Salem, Tamil Nadu',
    isOrganic: false
  },
  {
    id: 'chettinad-vatha-kuzhambu',
    number: 'No. 11',
    name: 'Sundakkai Vatha Kuzhambu Reserve',
    category: 'Preserves',
    provenance: 'TAMARIND & BERRY CONCENTRATE',
    subtitle: 'Slow-simmered wild turkey berry concentrate',
    description: 'Wild sundakkai and manathakkali nightshade berries simmered in 5-year aged tamarind pulp and sesame oil.',
    detailedDescription: [
      'An opulent concentrate of sun-dried turkey berries (sundakkai) and black nightshade berries (manathakkali) sautéed in hot gingelly oil.',
      'Reduced with hand-ground coriander, roasted red chili, fenugreek, and aged sour tamarind into a thick, jewel-like sauce ready to be mixed with hot ghee and parboiled rice.'
    ],
    notes: 'Concentrated paste for instant feast preparation',
    basePrice: 3400,
    weightOptions: [
      { weight: '350g', price: 3400 },
      { weight: '750g', price: 6200 }
    ],
    batchNo: '062-KKD',
    images: [
      vathaKuzhambuImg,
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCzCHIYb9UAyxU6hQXp0O6LJ3nav52sqcFiAMvdlrcDZwl7AynYjZ2R2rKmWxjKZIqFyIhPa6vOKq9OmuxMDTXq1yqA9GZ7fS7cO5dOKDSgHyNgzsOfsZPFyg0EbM-OfHZ8fPvddMvgwjNj9GkCqTHDmpwjMfSuamBul_wkfdQ7RSJOjdbwawXISm7BMylud5w7_PGFtqxljlhPzXQz6BnFjr6yUoFWlh9ozarzXGcePYQ7DXh1PSOHCA'
    ],
    tastingNotes: 'Sharp tangy tamarind punch balanced by bittersweet berry crunch and warm, toasted fenugreek aromatics.',
    provenanceDetails: 'Chettinad region, Tamil Nadu. Traditional royal lineage culinary formulation.',
    processDetails: 'Cooked in tinned brass urulis over tamarind hardwood fires.',
    originDistrict: 'Karaikudi, Tamil Nadu',
    isOrganic: true
  },
  {
    id: 'ancestral-spices-box',
    number: 'No. 12',
    name: 'Ancestral Spices Vault',
    category: 'Spices',
    provenance: 'WHOLE & RAW ANCIENT VARIETALS',
    subtitle: 'Generational forest-harvested spices',
    description: 'Sourced directly from generational farmers maintaining ancient varietals of cinnamon, star anise, and dark cardamom.',
    detailedDescription: [
      'Sourced directly from generational farmers maintaining ancient varietals of Malabar black pepper, Ceylon true quills, and wild Wayanad cardamom.',
      'Packaged in light-shielded glass jars to preserve the essential monoterpenes and spicy warmth.'
    ],
    notes: 'High-altitude Western Ghats forest spices',
    basePrice: 4200,
    weightOptions: [
      { weight: '300g Set', price: 4200 },
      { weight: '600g Vault', price: 7800 },
    ],
    batchNo: '014-WYN',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCZo9igFftpqpKxZUelDNEDGTPDJ0TEBJsAgDCMCwuXiRi5QHyIjFwcnNGcndbNqK94EE_Jh97VFIz1CM0MnVSiNpLcag147yN5pVVwxzgoZECFJZ7q9QsmzQO7GtBu5KgwJOsIRls_6Rzs2EERq5jZMUd00SL6BoJQbH3p-KrOAKBpPrwIEJqLH9TxLrUm-yupx60XxMco0hPOA-z5Zx1gyJBe9TkNjuRKRIeaR3Sp83gFvNOk9x1sZg',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCJmkJuYMm_Lal1g26ReSR4rTlvHCDKM030JemzuIOEZ5l1bTUdJim8KcHgznYSHnHB3kmX2aOAYlgQClFLG2e_bYNDzO0QIEBUCOwq7hXykVI6AVRPwvuz-63XtZz4vuQBtWSVUpbxMUfiiOnbIf7uve6L0OQ6C9uOR4nlsMwT0L7W-smRqmy5iyKLXxkKAgQUzdbON8tZBlTLMaNGzwn6IKXBdzcfLIcf4NvW7EDzwlIG6FI_gv-IBw'
    ],
    tastingNotes: 'Sharp woodsy clove-sweetness, floral camphor, and profound lingering tingling warmth.',
    provenanceDetails: 'Wayanad High Ranges, Kerala. Rain-fed shaded plantations beneath ancient teak canopies.',
    processDetails: 'Sun-cured on woven bamboo mats and sorted by hand without machine vibration.',
    originDistrict: 'Wayanad, Kerala',
    isOrganic: true
  },
  {
    id: 'green-pearl-cardamom',
    number: 'No. 14',
    name: 'Cardamom Hills Green Pearl Pods',
    category: 'Spices',
    provenance: 'ESTATE BOLD 8MM+ PODS',
    subtitle: 'Hand-picked at dawn mist in Idukki',
    description: 'Extra-bold 8mm+ vibrant emerald cardamom pods from high-altitude misty rainforest plantations in Idukki.',
    detailedDescription: [
      'Only the top 3% of the harvest qualifies for our Green Pearl allocation. Hand-picked when the morning dew is still clinging to the fruit stalks.',
      'Cured inside wood-fired drying chambers using aged eucalyptus logs to lock in the intense sweet cineole and terpene oils.'
    ],
    notes: '8mm+ jumbo pods bursting with aromatic black seeds',
    basePrice: 3900,
    weightOptions: [
      { weight: '150g', price: 3900 },
      { weight: '350g', price: 7400 }
    ],
    batchNo: '081-IDK',
    images: [
      greenCardamomImg,
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCZo9igFftpqpKxZUelDNEDGTPDJ0TEBJsAgDCMCwuXiRi5QHyIjFwcnNGcndbNqK94EE_Jh97VFIz1CM0MnVSiNpLcag147yN5pVVwxzgoZECFJZ7q9QsmzQO7GtBu5KgwJOsIRls_6Rzs2EERq5jZMUd00SL6BoJQbH3p-KrOAKBpPrwIEJqLH9TxLrUm-yupx60XxMco0hPOA-z5Zx1gyJBe9TkNjuRKRIeaR3Sp83gFvNOk9x1sZg'
    ],
    tastingNotes: 'Explosive menthol eucalyptus rush, citrus zest, and sweet floral warmth with lingering balsamic notes.',
    provenanceDetails: 'Idukki Misty Slopes, Cardamom Hills, Kerala (elevation 1,200m).',
    processDetails: 'Hand-graded on fine bamboo screens and sealed in hermetic moisture-proof containers.',
    originDistrict: 'Idukki, Kerala',
    isOrganic: true
  },
  {
    id: 'crafted-utensils-set',
    number: 'No. 18',
    name: 'Crafted Brass & Iron Utensils',
    category: 'Utensils',
    provenance: 'MASTER METALLURGY',
    subtitle: 'Hand-hammered by generational craftsmen',
    description: 'Tools forged by master craftsmen to honor the cooking process and retain thermal mass.',
    detailedDescription: [
      'Hand-hammered heavy brass spoons, ladles, and cast-iron karahi pans forged by fifth-generation metalsmiths in Kumbakonam.',
      'Pre-seasoned with gingelly oil and temple wood embers to create an unyielding natural patina.'
    ],
    notes: 'Cast in heavy bell metal and antique brass',
    basePrice: 8900,
    weightOptions: [
      { weight: '2-Piece Set', price: 8900 },
      { weight: '4-Piece Master Set', price: 16500 },
    ],
    batchNo: '023-KMB',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBs7pRFDPcJGhdmTWJADoC2fX_rQk42U1qwfYizhPse5REQy12xZR9WLju_yaPMGqybhgbQmfeVzHFdrp2CqdlDyAGWOLZSrcDFRs7hJlTNwpbbeN4QhjoL3D_j2nKgP_FDOl-YgMAJ88MLfAtxa0DqNecI-7VWzAqko_X0V_N5hbssNkFPnFzB3STQb6zqY0Ai1_ld4wf257td3TrzrYDX0KPxIhDen9vmzajfixzCnVPF0capxDxTiw',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDfKCVV9mrTMiwK5dNTf4MEJ1Kpqro1KgxJqrJpLFOz2L-KRUWwpdljmFDn-8R0NfY8_yuYgtnyw9UWvoipVg3TBsLhre35lDX7Ezdge7r-xfavv6l1GBhYEfKothlkibKkG3fbyG8ZMkDMWhjLPNDkx5l88wRBQ23NxhT3GIa8n9b0PKZhUiJWO26nUUW-sUQ8kpaJJrTxeafZg5K94gIAEcJgYr-dvIFelirWNe1tJewwd8hKHQZfCg'
    ],
    tastingNotes: 'Imparts trace mineral richness and optimal heat conduction across slow braises and flame roasts.',
    provenanceDetails: 'Kumbakonam, Tamil Nadu. Hand-beaten using sand-casting and traditional bellows.',
    processDetails: 'Heated to 900°C over hardwood charcoal and hammer-shaped with 4,000 deliberate strikes.',
    originDistrict: 'Kumbakonam, Tamil Nadu',
    isOrganic: false
  }
];

