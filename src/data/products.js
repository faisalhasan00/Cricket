import batHero from '../assets/bat_hero.png';
import batPro from '../assets/bat_pro.png';
import glovesImg from '../assets/gloves.png';
import padsImg from '../assets/pads.png';
import helmetImg from '../assets/helmet.png';
import ballsImg from '../assets/balls.png';
import kitbagImg from '../assets/kitbag.png';

export const CATEGORIES = [
  { id: 'all', name: 'All Products' },
  { id: 'english-willow', name: 'English Willow Bats' },
  { id: 'kashmir-willow', name: 'Kashmir Willow Bats' },
  { id: 'protective', name: 'Protective Gear' },
  { id: 'balls-acc', name: 'Balls & Accessories' },
  { id: 'kitbags', name: 'Pro Kitbags' },
];

export const PRODUCTS = [
  {
    id: 'bat-001',
    name: 'Apex Sovereign Player Edition Grade 1+ English Willow Bat',
    category: 'english-willow',
    brand: 'Apex Crown',
    price: 39999,
    originalPrice: 48000,
    rating: 4.9,
    reviewsCount: 128,
    image: batHero,
    badge: 'PLAYER SPEC',
    isNew: true,
    isBestseller: true,
    description: 'Hand-crafted from selected Grade 1+ unbleached English Willow. Features 9-12 straight, even grains with massive 40mm edges and an extended spine for explosive power on all turf pitches.',
    specs: {
      willow: 'Grade 1+ English Willow',
      weight: '2.8 lbs - 2.9 lbs (1160g - 1190g)',
      grains: '10-12 Straight Clean Grains',
      sweetSpot: 'Mid to Low (Subcontinent & Flat Pitches)',
      handle: 'Semi-Oval 12-Piece Singapore Cane',
      edges: '39-41mm Thick Edges',
      spine: '65mm Pronounced Spine'
    },
    inStock: true
  },
  {
    id: 'bat-002',
    name: 'Apex Stealth Pro Carbon Grade 1 English Willow Bat',
    category: 'english-willow',
    brand: 'Apex Crown',
    price: 24999,
    originalPrice: 29999,
    rating: 4.8,
    reviewsCount: 94,
    image: batPro,
    badge: 'BESTSELLER',
    isNew: false,
    isBestseller: true,
    description: 'Designed for aggressive stroke play. Engineered with a feather-light pickup and mid-to-high sweet spot tailored for fast, bouncy pitches.',
    specs: {
      willow: 'Grade 1 English Willow',
      weight: '2.7 lbs - 2.8 lbs (1140g - 1170g)',
      grains: '7-9 Grains',
      sweetSpot: 'Mid to High (Bouncy Pitches)',
      handle: 'Round 9-Piece Cane Handle',
      edges: '38mm Full Profile',
      spine: '62mm High Spine'
    },
    inStock: true
  },
  {
    id: 'gloves-001',
    name: 'Apex Matrix Pro Pittard Leather Batting Gloves',
    category: 'protective',
    brand: 'Apex Crown',
    price: 4999,
    originalPrice: 6200,
    rating: 4.9,
    reviewsCount: 76,
    image: glovesImg,
    badge: 'PRO PROTECTION',
    isNew: true,
    isBestseller: true,
    description: 'Constructed with premium Pittards leather palm for maximum grip, ventilation channels, and high-density sausage split fingers with fiber insert protection.',
    specs: {
      material: 'Pittards English Leather Palm',
      protection: 'HD Foam + Carbon Split Fingers',
      wristBand: 'Double-Sided Sweat Towel Hook & Loop',
      ventilation: 'Airflow Mesh Gussets'
    },
    inStock: true
  },
  {
    id: 'pads-001',
    name: 'Apex Ultra-Lite Pro Batting Leg Guards (Pads)',
    category: 'protective',
    brand: 'Apex Crown',
    price: 7999,
    originalPrice: 9500,
    rating: 4.8,
    reviewsCount: 62,
    image: padsImg,
    badge: 'LIGHTWEIGHT',
    isNew: false,
    isBestseller: false,
    description: 'Ultralight high-density cane construction with 3D gel knee bolsters and padded wings for international level impact absorption without weight penalties.',
    specs: {
      facing: 'Premium PU Easy-Clean Facing',
      kneeBolster: '3D Molded Gel + Memory Foam',
      weightPerPair: 'Only 780 grams',
      straps: '2-Inch Padded Straps'
    },
    inStock: true
  },
  {
    id: 'helmet-001',
    name: 'Apex Titan-V Airflow Titanium Grille Cricket Helmet',
    category: 'protective',
    brand: 'Apex Shield',
    price: 9999,
    originalPrice: 12000,
    rating: 5.0,
    reviewsCount: 45,
    image: helmetImg,
    badge: 'SAFETY CERTIFIED',
    isNew: true,
    isBestseller: true,
    description: 'BS6371 safety certified helmet with ultra-light grade-5 titanium grille, dual-density EPS impact liner, and rear dial adjustment wheel for custom security.',
    specs: {
      grille: 'Grade 5 Titanium (Rust-Proof)',
      shell: 'Impact Resistant Outer Polycarbonate',
      ventilation: '12 Dynamic Vents',
      certification: 'BSI Safety Standard Certified'
    },
    inStock: true
  },
  {
    id: 'balls-001',
    name: 'Apex Test Match 4-Piece Alum Leather Red Balls (Pack of 6)',
    category: 'balls-acc',
    brand: 'Apex Crown',
    price: 5999,
    originalPrice: 7500,
    rating: 4.9,
    reviewsCount: 110,
    image: ballsImg,
    badge: 'OFFICIAL MATCH',
    isNew: false,
    isBestseller: true,
    description: 'Hand-stitched 4-piece premium alum-tanned UK leather balls designed for 80+ overs of shape retention, seam bounce, and true swing response.',
    specs: {
      leather: 'Top Grain Alum Tanned UK Leather',
      stitching: '80-84 Hand-Stitched Linen Seams',
      core: 'Portuguese Cork + Layered Wool',
      oversDuration: 'Guaranteed 80+ Overs'
    },
    inStock: true
  },
  {
    id: 'kitbag-001',
    name: 'Apex Pro Command Heavy-Duty Wheelie Cricket Kitbag',
    category: 'kitbags',
    brand: 'Apex Crown',
    price: 9999,
    originalPrice: 12500,
    rating: 4.9,
    reviewsCount: 54,
    image: kitbagImg,
    badge: 'PRO TOURER',
    isNew: true,
    isBestseller: false,
    description: 'Massive capacity wheelie kitbag featuring 3 internal padded bat sleeves, isolated damp shoe compartment, tractor-style wheels, and heavy-duty 1680D nylon shell.',
    specs: {
      material: '1680D Ballistic Waterproof Nylon',
      capacity: '140 Liters (Fits Full Kit + 3 Bats)',
      wheels: 'Heavy-Duty All-Terrain Wheels',
      compartments: 'Separated Helmet, Shoe & Bat Sections'
    },
    inStock: true
  },
  {
    id: 'bat-003',
    name: 'Apex Thunder Kashmir Willow Tournament Cricket Bat',
    category: 'kashmir-willow',
    brand: 'Apex Crown',
    price: 8999,
    originalPrice: 11000,
    rating: 4.7,
    reviewsCount: 88,
    image: batPro,
    badge: 'VALUE CHOICE',
    isNew: false,
    isBestseller: true,
    description: 'Top-grade seasoned Kashmir Willow bat, hand-pressed for great balance and durable performance. Ideal for club matches, leather-ball tournaments, and practice nets.',
    specs: {
      willow: 'Grade 1 Hand-Selected Kashmir Willow',
      weight: '2.9 lbs - 2.10 lbs (1180g - 1210g)',
      grains: '6-8 Grains',
      sweetSpot: 'Mid Sweet Spot',
      handle: 'Cane Handle with Rubber Insert',
      edges: '36-38mm Edges',
      spine: '60mm Spine'
    },
    inStock: true
  }
];

export const PROMO_CODES = {
  'CRICKET20': 0.20,
  'WELCOME10': 0.10,
  'PROPLAYER': 0.15
};
