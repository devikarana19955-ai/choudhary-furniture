const products = [
  {
    id: 'AS-101',
    name: 'Luxury Sofa',
    category: 'Living Room',
    brand: 'Choudhary',
    material: 'Italian Velvet',
    woodType: 'Oak',
    color: 'Champagne',
    dimensions: '220 x 96 x 82 cm',
    weight: '48 kg',
    warranty: '10 Years',
    stock: 'In Stock',
    quantity: 12,
    price: 2800,
    discountPrice: 2450,
    offer: 12,
    rating: 4.9,
    reviews: 184,
    description: 'A sculptural statement sofa upholstered in plush velvet with hand-finished brass detailing.',
    features: ['Handcrafted frame', 'Premium cushioning', 'Custom upholstery'],
    delivery: '6-8 weeks',
    installation: 'Free',
    policy: '30-day returns',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Champagne', 'Ivory', 'Graphite'],
    sizes: ['Standard', 'Queen', 'King'],
    finish: 'Satin Walnut',
    care: 'Vacuum weekly and rotate cushions',
    assembly: 'Professional installation included',
    shipping: 'Worldwide shipping available',
    reviewsList: ['Impeccable craftsmanship.', 'Elegant and comfortable.']
  },
  {
    id: 'WS-205',
    name: 'Wooden Sofa',
    category: 'Living Room',
    brand: 'Choudhary',
    material: 'Solid Ash Wood',
    woodType: 'Ash',
    color: 'Honey Oak',
    dimensions: '210 x 90 x 79 cm',
    weight: '41 kg',
    warranty: '8 Years',
    stock: 'In Stock',
    quantity: 8,
    price: 2200,
    discountPrice: 1980,
    offer: 10,
    rating: 4.7,
    reviews: 124,
    description: 'A warm and welcoming wooden sofa with soft curves and minimalist proportions.',
    features: ['Solid wood base', 'Comfort-textile seating', 'Rounded edges'],
    delivery: '5-7 weeks',
    installation: 'Free',
    policy: '45-day returns',
    image: 'https://images.unsplash.com/photo-1472224371017-08207f84aaae?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1472224371017-08207f84aaae?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Honey Oak', 'Walnut', 'Stone'],
    sizes: ['Standard', 'Compact'],
    finish: 'Natural Oil',
    care: 'Use mild wood polish monthly',
    assembly: 'Assembly kit included',
    shipping: 'Free insured delivery',
    reviewsList: ['Classic and sturdy.', 'Beautiful grain.']
  },
  {
    id: 'LB-310',
    name: 'Luxury Bed',
    category: 'Bedroom',
    brand: 'Choudhary',
    material: 'Velvet & Walnut',
    woodType: 'Walnut',
    color: 'Mocha',
    dimensions: '220 x 210 x 140 cm',
    weight: '76 kg',
    warranty: '12 Years',
    stock: 'Limited',
    quantity: 5,
    price: 3600,
    discountPrice: 3240,
    offer: 10,
    rating: 4.9,
    reviews: 221,
    description: 'A contemporary upholstered bed with a softly sculpted headboard and premium finish.',
    features: ['Storage drawers', 'Linen upholstery', 'Hand-finished wood'],
    delivery: '7-9 weeks',
    installation: 'Free',
    policy: '60-day returns',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Mocha', 'Ivory', 'Black'],
    sizes: ['Queen', 'King'],
    finish: 'Matte Walnut',
    care: 'Dust weekly and use a soft cloth',
    assembly: 'White-glove installation',
    shipping: 'Express international shipping',
    reviewsList: ['Luxury feel.', 'Perfect centerpiece.']
  },
  {
    id: 'KS-410',
    name: 'King Size Bed',
    category: 'Bedroom',
    brand: 'Choudhary',
    material: 'Solid Oak',
    woodType: 'Oak',
    color: 'Cream',
    dimensions: '240 x 220 x 145 cm',
    weight: '82 kg',
    warranty: '12 Years',
    stock: 'In Stock',
    quantity: 9,
    price: 3300,
    discountPrice: 2970,
    offer: 10,
    rating: 4.8,
    reviews: 156,
    description: 'A grand bed frame with sculptural legs and a calm, refined silhouette.',
    features: ['Luxury finish', 'Sturdy support', 'Premium craftsmanship'],
    delivery: '6-8 weeks',
    installation: 'Free',
    policy: '30-day returns',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Cream', 'Walnut', 'Sand'],
    sizes: ['King'],
    finish: 'Hand-Sanded Oak',
    care: 'Keep away from direct sunlight',
    assembly: 'Included',
    shipping: 'Premium delivery',
    reviewsList: ['Excellent craftsmanship.', 'Beautifully made.']
  },
  {
    id: 'DT-520',
    name: 'Dining Table',
    category: 'Dining',
    brand: 'Choudhary',
    material: 'Marble & Oak',
    woodType: 'Oak',
    color: 'Ivory',
    dimensions: '220 x 100 x 75 cm',
    weight: '64 kg',
    warranty: '10 Years',
    stock: 'In Stock',
    quantity: 14,
    price: 2400,
    discountPrice: 2160,
    offer: 10,
    rating: 4.7,
    reviews: 112,
    description: 'A sculptural dining table with a marble top and rich oak frame.',
    features: ['Marble top', 'Solid oak base', 'Seat for 8'],
    delivery: '4-6 weeks',
    installation: 'Free',
    policy: '45-day returns',
    image: 'https://images.unsplash.com/photo-1519947486511-46149fa0a254?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1519947486511-46149fa0a254?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Ivory', 'Black', 'Rose'],
    sizes: ['6 Seater', '8 Seater'],
    finish: 'Polished Marble',
    care: 'Clean with gentle stone cleaner',
    assembly: 'Assisted setup',
    shipping: 'Insured freight',
    reviewsList: ['Perfect for entertaining.', 'Refined finish.']
  },
  {
    id: 'CT-620',
    name: 'Coffee Table',
    category: 'Living Room',
    brand: 'Choudhary',
    material: 'Travertine',
    woodType: 'No Wood',
    color: 'Sand',
    dimensions: '120 x 60 x 40 cm',
    weight: '29 kg',
    warranty: '7 Years',
    stock: 'In Stock',
    quantity: 16,
    price: 980,
    discountPrice: 830,
    offer: 15,
    rating: 4.6,
    reviews: 96,
    description: 'A contemporary coffee table designed with airy geometry and rich texture.',
    features: ['Stone top', 'Floating base', 'Minimal silhouette'],
    delivery: '3-4 weeks',
    installation: 'Free',
    policy: '30-day returns',
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Sand', 'Pearl', 'Slate'],
    sizes: ['Standard'],
    finish: 'Polished Travertine',
    care: 'Seal regularly',
    assembly: 'Ready to use',
    shipping: 'Standard delivery',
    reviewsList: ['Great centerpiece.', 'Looks more expensive than expected.']
  },
  {
    id: 'TV-730',
    name: 'TV Unit',
    category: 'Entertainment',
    brand: 'Choudhary',
    material: 'Engineered Wood',
    woodType: 'Engineered',
    color: 'Graphite',
    dimensions: '220 x 45 x 48 cm',
    weight: '57 kg',
    warranty: '8 Years',
    stock: 'In Stock',
    quantity: 10,
    price: 1750,
    discountPrice: 1540,
    offer: 12,
    rating: 4.8,
    reviews: 133,
    description: 'A premium media unit with integrated cable management and refined finishes.',
    features: ['Hidden storage', 'Cable management', 'Soft-close drawers'],
    delivery: '4-6 weeks',
    installation: 'Free',
    policy: '30-day returns',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Graphite', 'Oak', 'White'],
    sizes: ['Standard', 'Wide'],
    finish: 'Glossy Graphite',
    care: 'Wipe with microfiber cloth',
    assembly: 'Included',
    shipping: 'Express delivery',
    reviewsList: ['Clean and sleek.', 'Excellent storage.']
  },
  {
    id: 'WR-840',
    name: 'Wardrobe',
    category: 'Storage',
    brand: 'Choudhary',
    material: 'Solid Walnut',
    woodType: 'Walnut',
    color: 'Chocolate',
    dimensions: '260 x 60 x 220 cm',
    weight: '95 kg',
    warranty: '10 Years',
    stock: 'In Stock',
    quantity: 7,
    price: 3100,
    discountPrice: 2790,
    offer: 10,
    rating: 4.9,
    reviews: 142,
    description: 'A tall wardrobe that unifies storage elegance with visual calm.',
    features: ['Soft-close doors', 'Shelving', 'Mirror finish'],
    delivery: '6-8 weeks',
    installation: 'Free',
    policy: '45-day returns',
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Chocolate', 'Cream', 'Walnut'],
    sizes: ['Standard'],
    finish: 'Satin Walnut',
    care: 'Dust regularly',
    assembly: 'White-glove setup',
    shipping: 'Global shipping',
    reviewsList: ['Perfectly finished.', 'Huge storage.']
  },
  {
    id: 'BS-950',
    name: 'Bookshelf',
    category: 'Storage',
    brand: 'Choudhary',
    material: 'Oak Veneer',
    woodType: 'Oak',
    color: 'Natural',
    dimensions: '180 x 35 x 220 cm',
    weight: '52 kg',
    warranty: '7 Years',
    stock: 'In Stock',
    quantity: 13,
    price: 1450,
    discountPrice: 1305,
    offer: 10,
    rating: 4.7,
    reviews: 109,
    description: 'An architectural bookshelf combining open display with hidden storage.',
    features: ['Open shelving', 'Ambient lighting', 'Solid frame'],
    delivery: '3-5 weeks',
    installation: 'Free',
    policy: '30-day returns',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Natural', 'Ash', 'Grey'],
    sizes: ['Standard', 'Tall'],
    finish: 'Natural Oak',
    care: 'Wipe with dry cloth',
    assembly: 'Ready to assemble',
    shipping: 'Insured shipping',
    reviewsList: ['Lovely design.', 'Very elegant.']
  },
  {
    id: 'OC-110',
    name: 'Office Chair',
    category: 'Office',
    brand: 'Choudhary',
    material: 'Leather',
    woodType: 'No Wood',
    color: 'Black',
    dimensions: '62 x 67 x 120 cm',
    weight: '24 kg',
    warranty: '5 Years',
    stock: 'In Stock',
    quantity: 25,
    price: 950,
    discountPrice: 760,
    offer: 20,
    rating: 4.8,
    reviews: 87,
    description: 'A premium ergonomic office chair balanced for comfort and posture.',
    features: ['Lumbar support', 'Adjustable headrest', 'Tilt mechanism'],
    delivery: '2-3 weeks',
    installation: 'Free',
    policy: '30-day returns',
    image: 'https://images.unsplash.com/photo-1519947486511-46149fa0a254?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1519947486511-46149fa0a254?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Black', 'Camel', 'White'],
    sizes: ['Standard'],
    finish: 'Smooth Leather',
    care: 'Condition regularly',
    assembly: 'No assembly',
    shipping: 'Fast shipping',
    reviewsList: ['Comfortable all day.', 'Looks premium.']
  },
  {
    id: 'OT-220',
    name: 'Office Table',
    category: 'Office',
    brand: 'Choudhary',
    material: 'Oak Veneer',
    woodType: 'Oak',
    color: 'Warm White',
    dimensions: '180 x 75 x 74 cm',
    weight: '39 kg',
    warranty: '8 Years',
    stock: 'In Stock',
    quantity: 11,
    price: 1500,
    discountPrice: 1350,
    offer: 10,
    rating: 4.7,
    reviews: 74,
    description: 'An executive office table that elevates home and corporate workspaces.',
    features: ['Cable tray', 'Storage drawer', 'Elegant finish'],
    delivery: '4-5 weeks',
    installation: 'Free',
    policy: '30-day returns',
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Warm White', 'Walnut', 'Grey'],
    sizes: ['Standard', 'Executive'],
    finish: 'Brushed Oak',
    care: 'Use gentle polish',
    assembly: 'Included',
    shipping: 'Priority freight',
    reviewsList: ['Very sleek.', 'Excellent value.']
  },
  {
    id: 'CD-330',
    name: 'Computer Desk',
    category: 'Office',
    brand: 'Choudhary',
    material: 'Ash Wood',
    woodType: 'Ash',
    color: 'Stone',
    dimensions: '140 x 60 x 75 cm',
    weight: '31 kg',
    warranty: '7 Years',
    stock: 'In Stock',
    quantity: 18,
    price: 1200,
    discountPrice: 1080,
    offer: 10,
    rating: 4.6,
    reviews: 68,
    description: 'A refined computer desk perfect for focused work and clean living spaces.',
    features: ['Minimal design', 'Storage compartment', 'Cable access'],
    delivery: '3-4 weeks',
    installation: 'Free',
    policy: '30-day returns',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Stone', 'Oak', 'Black'],
    sizes: ['Standard'],
    finish: 'Natural Ash',
    care: 'Use soft cloth',
    assembly: 'Quick assembly',
    shipping: 'Standard',
    reviewsList: ['Compact and elegant.', 'Very sturdy.']
  },
  {
    id: 'ST-440',
    name: 'Study Table',
    category: 'Office',
    brand: 'Choudhary',
    material: 'Solid Oak',
    woodType: 'Oak',
    color: 'Light Oak',
    dimensions: '160 x 70 x 76 cm',
    weight: '36 kg',
    warranty: '8 Years',
    stock: 'In Stock',
    quantity: 12,
    price: 1350,
    discountPrice: 1215,
    offer: 10,
    rating: 4.8,
    reviews: 91,
    description: 'A warm study table crafted for quiet concentration and refined interiors.',
    features: ['Open shelf', 'Solid construction', 'Compact footprint'],
    delivery: '4-5 weeks',
    installation: 'Free',
    policy: '30-day returns',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Light Oak', 'Sage', 'White'],
    sizes: ['Standard'],
    finish: 'Smooth Oak',
    care: 'Use furniture wax',
    assembly: 'Included',
    shipping: 'Priority delivery',
    reviewsList: ['Excellent for study.', 'Very premium feel.']
  },
  {
    id: 'RC-550',
    name: 'Recliner',
    category: 'Living Room',
    brand: 'Choudhary',
    material: 'Italian Leather',
    woodType: 'No Wood',
    color: 'Camel',
    dimensions: '90 x 90 x 105 cm',
    weight: '34 kg',
    warranty: '5 Years',
    stock: 'In Stock',
    quantity: 19,
    price: 1400,
    discountPrice: 1260,
    offer: 10,
    rating: 4.7,
    reviews: 77,
    description: 'A lounge recliner designed for relaxation with modern lines and comfort.',
    features: ['Comfort recline', 'Footrest', 'Premium leather'],
    delivery: '3-4 weeks',
    installation: 'Free',
    policy: '30-day returns',
    image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Camel', 'Black', 'Cream'],
    sizes: ['Standard'],
    finish: 'Soft Leather',
    care: 'Condition occasionally',
    assembly: 'No assembly',
    shipping: 'Expedited',
    reviewsList: ['So comfortable.', 'Excellent quality.']
  },
  {
    id: 'LC-660',
    name: 'Luxury Chair',
    category: 'Accent',
    brand: 'Choudhary',
    material: 'Velvet',
    woodType: 'Walnut',
    color: 'Pearl',
    dimensions: '70 x 76 x 85 cm',
    weight: '18 kg',
    warranty: '6 Years',
    stock: 'In Stock',
    quantity: 22,
    price: 720,
    discountPrice: 648,
    offer: 10,
    rating: 4.8,
    reviews: 65,
    description: 'An accent chair with sculptural lacquered legs and plush upholstery.',
    features: ['Curved back', 'Premium velvet', 'Fine detailing'],
    delivery: '2-3 weeks',
    installation: 'Free',
    policy: '30-day returns',
    image: 'https://images.unsplash.com/photo-1519947486511-46149fa0a254?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1519947486511-46149fa0a254?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Pearl', 'Sage', 'Chocolate'],
    sizes: ['Single'],
    finish: 'Matt Lacquer',
    care: 'Vacuum regularly',
    assembly: 'No assembly',
    shipping: 'Fast',
    reviewsList: ['Lovely accent piece.', 'Very chic.']
  },
  {
    id: 'MC-770',
    name: 'Modern Chair',
    category: 'Accent',
    brand: 'Choudhary',
    material: 'Fabric',
    woodType: 'Ash',
    color: 'Sage',
    dimensions: '59 x 55 x 80 cm',
    weight: '13 kg',
    warranty: '5 Years',
    stock: 'In Stock',
    quantity: 28,
    price: 510,
    discountPrice: 459,
    offer: 10,
    rating: 4.6,
    reviews: 53,
    description: 'An elegant dining or lounge chair featuring a pared-back shape.',
    features: ['Lightweight', 'Comfortable seating', 'Soft curve'],
    delivery: '2-3 weeks',
    installation: 'Free',
    policy: '30-day returns',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Sage', 'Cream', 'Wine'],
    sizes: ['Single'],
    finish: 'Matte Ash',
    care: 'Spot clean only',
    assembly: 'No assembly',
    shipping: 'Quick',
    reviewsList: ['Perfect for dining.', 'Modern and comfy.']
  },
  {
    id: 'CT-880',
    name: 'Center Table',
    category: 'Living Room',
    brand: 'Choudhary',
    material: 'Stone & Brass',
    woodType: 'No Wood',
    color: 'Pearl',
    dimensions: '140 x 70 x 45 cm',
    weight: '33 kg',
    warranty: '7 Years',
    stock: 'In Stock',
    quantity: 15,
    price: 1180,
    discountPrice: 1062,
    offer: 10,
    rating: 4.7,
    reviews: 80,
    description: 'A sculptural center table with quiet luxury and balanced proportions.',
    features: ['Brass detailing', 'Stone top', 'Compact form'],
    delivery: '3-4 weeks',
    installation: 'Free',
    policy: '30-day returns',
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1519947486511-46149fa0a254?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Pearl', 'Silver', 'Black'],
    sizes: ['Standard'],
    finish: 'Brushed Brass',
    care: 'Avoid abrasive cleaners',
    assembly: 'Included',
    shipping: 'Express',
    reviewsList: ['Elegant centerpiece.', 'High-end finishes.']
  },
  {
    id: 'CB-990',
    name: 'Cabinet',
    category: 'Storage',
    brand: 'Choudhary',
    material: 'Solid Ash',
    woodType: 'Ash',
    color: 'Smoke',
    dimensions: '180 x 45 x 180 cm',
    weight: '58 kg',
    warranty: '9 Years',
    stock: 'In Stock',
    quantity: 9,
    price: 2050,
    discountPrice: 1845,
    offer: 10,
    rating: 4.8,
    reviews: 98,
    description: 'A beautifully understated cabinet for storage with a polished silhouette.',
    features: ['Hidden shelves', 'Solid joinery', 'Quiet-close doors'],
    delivery: '5-6 weeks',
    installation: 'Free',
    policy: '45-day returns',
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Smoke', 'Walnut', 'Ivory'],
    sizes: ['Standard', 'Tall'],
    finish: 'Satin Ash',
    care: 'Dust weekly',
    assembly: 'Included',
    shipping: 'Premium',
    reviewsList: ['Excellent storage solution.', 'Looks expensive.']
  },
  {
    id: 'ST-101',
    name: 'Side Table',
    category: 'Accent',
    brand: 'Choudhary',
    material: 'Travertine',
    woodType: 'No Wood',
    color: 'Warm Beige',
    dimensions: '60 x 45 x 55 cm',
    weight: '14 kg',
    warranty: '6 Years',
    stock: 'In Stock',
    quantity: 20,
    price: 650,
    discountPrice: 585,
    offer: 10,
    rating: 4.6,
    reviews: 46,
    description: 'A refined side table with airy proportions and rich materiality.',
    features: ['Compact design', 'Stone top', 'Easy mobility'],
    delivery: '2-3 weeks',
    installation: 'Free',
    policy: '30-day returns',
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Warm Beige', 'Stone', 'Black'],
    sizes: ['Standard'],
    finish: 'Polished Stone',
    care: 'Avoid acidic cleaners',
    assembly: 'No assembly',
    shipping: 'Fast',
    reviewsList: ['Perfect side table.', 'Looks lovely.']
  },
  {
    id: 'DT-202',
    name: 'Dressing Table',
    category: 'Bedroom',
    brand: 'Choudhary',
    material: 'Walnut & Mirror',
    woodType: 'Walnut',
    color: 'Walnut',
    dimensions: '140 x 45 x 150 cm',
    weight: '42 kg',
    warranty: '8 Years',
    stock: 'In Stock',
    quantity: 10,
    price: 1700,
    discountPrice: 1530,
    offer: 10,
    rating: 4.8,
    reviews: 88,
    description: 'An elegant dressing table that balances storage and soft glamour.',
    features: ['Mirror panel', 'Storage drawers', 'Soft-close doors'],
    delivery: '4-6 weeks',
    installation: 'Free',
    policy: '30-day returns',
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Walnut', 'Ivory', 'Black'],
    sizes: ['Standard'],
    finish: 'Matte Walnut',
    care: 'Regular polishing',
    assembly: 'Included',
    shipping: 'Standard',
    reviewsList: ['Beautifully made.', 'Feels luxurious.']
  },
  {
    id: 'LC-303',
    name: 'Luxury Cupboard',
    category: 'Storage',
    brand: 'Choudhary',
    material: 'Solid Oak',
    woodType: 'Oak',
    color: 'Champagne',
    dimensions: '220 x 60 x 200 cm',
    weight: '88 kg',
    warranty: '10 Years',
    stock: 'Limited',
    quantity: 6,
    price: 2950,
    discountPrice: 2655,
    offer: 10,
    rating: 4.9,
    reviews: 104,
    description: 'A statement cupboard crafted for elegant storage and visual impact.',
    features: ['Hand-built doors', 'Interior lighting', 'Premium finish'],
    delivery: '6-8 weeks',
    installation: 'Free',
    policy: '45-day returns',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Champagne', 'Walnut', 'Grey'],
    sizes: ['Standard'],
    finish: 'Brushed Oak',
    care: 'Use wood conditioner',
    assembly: 'White-glove',
    shipping: 'Expedited',
    reviewsList: ['So elegant.', 'Amazing craftsmanship.']
  },
  {
    id: 'MK-404',
    name: 'Modular Kitchen',
    category: 'Kitchen',
    brand: 'Choudhary',
    material: 'Quartz & Oak',
    woodType: 'Oak',
    color: 'Alabaster',
    dimensions: '360 x 60 x 220 cm',
    weight: '120 kg',
    warranty: '12 Years',
    stock: 'In Stock',
    quantity: 4,
    price: 5200,
    discountPrice: 4680,
    offer: 10,
    rating: 4.9,
    reviews: 168,
    description: 'A modular kitchen concept designed for seamless luxury living.',
    features: ['Quartz countertop', 'Integrated storage', 'Soft-close drawers'],
    delivery: '8-10 weeks',
    installation: 'Free',
    policy: '60-day returns',
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Alabaster', 'Greige', 'Black'],
    sizes: ['Standard', 'Extended'],
    finish: 'Polished Quartz',
    care: 'Clean with mild soap',
    assembly: 'Professional installation',
    shipping: 'Worldwide freight',
    reviewsList: ['Perfect for high-end homes.', 'Excellent finish.']
  },
  {
    id: 'OC-505',
    name: 'Outdoor Chair',
    category: 'Outdoor',
    brand: 'Choudhary',
    material: 'Powder-Coated Aluminum',
    woodType: 'No Wood',
    color: 'Sand',
    dimensions: '58 x 62 x 84 cm',
    weight: '11 kg',
    warranty: '5 Years',
    stock: 'In Stock',
    quantity: 24,
    price: 690,
    discountPrice: 621,
    offer: 10,
    rating: 4.5,
    reviews: 41,
    description: 'Weather-resistant outdoor seating with architectural simplicity.',
    features: ['Weatherproof', 'UV resistant', 'Lightweight'],
    delivery: '2-3 weeks',
    installation: 'Free',
    policy: '30-day returns',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Sand', 'Grey', 'Black'],
    sizes: ['Standard'],
    finish: 'Powder Coat',
    care: 'Wipe with damp cloth',
    assembly: 'No assembly',
    shipping: 'Delivered',
    reviewsList: ['Great for terraces.', 'Light and elegant.']
  },
  {
    id: 'SC-606',
    name: 'Swing Chair',
    category: 'Outdoor',
    brand: 'Choudhary',
    material: 'Rattan & Metal',
    woodType: 'No Wood',
    color: 'Natural',
    dimensions: '90 x 100 x 180 cm',
    weight: '20 kg',
    warranty: '6 Years',
    stock: 'In Stock',
    quantity: 8,
    price: 860,
    discountPrice: 774,
    offer: 10,
    rating: 4.7,
    reviews: 59,
    description: 'A hanging indoor-outdoor chair made for calm corners and luxury terraces.',
    features: ['Suspension frame', 'Handwoven weave', 'Comfort cushion'],
    delivery: '3-4 weeks',
    installation: 'Free',
    policy: '30-day returns',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Natural', 'Black', 'Ivory'],
    sizes: ['Standard'],
    finish: 'Natural Rattan',
    care: 'Store dry in off-season',
    assembly: 'Included',
    shipping: 'Fast',
    reviewsList: ['Feels luxurious.', 'Beautiful for patios.']
  },
  {
    id: 'LL-707',
    name: 'Luxury Lighting',
    category: 'Lighting',
    brand: 'Choudhary',
    material: 'Brass',
    woodType: 'No Wood',
    color: 'Gold',
    dimensions: '70 x 70 x 180 cm',
    weight: '9 kg',
    warranty: '5 Years',
    stock: 'In Stock',
    quantity: 16,
    price: 640,
    discountPrice: 576,
    offer: 10,
    rating: 4.8,
    reviews: 72,
    description: 'A sculptural lighting fixture that adds warmth to any interior.',
    features: ['Brass body', 'Ambient glow', 'Dimmable'],
    delivery: '2-3 weeks',
    installation: 'Free',
    policy: '30-day returns',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Gold', 'Silver', 'Black'],
    sizes: ['Standard'],
    finish: 'Brushed Brass',
    care: 'Dust gently',
    assembly: 'No assembly',
    shipping: 'Fast',
    reviewsList: ['Perfect lighting.', 'Lovely craftsmanship.']
  },
  {
    id: 'FA-808',
    name: 'Furniture Accessories',
    category: 'Accessories',
    brand: 'Choudhary',
    material: 'Leather & Brass',
    woodType: 'No Wood',
    color: 'Oxidized',
    dimensions: '35 x 35 x 14 cm',
    weight: '4 kg',
    warranty: '3 Years',
    stock: 'In Stock',
    quantity: 30,
    price: 220,
    discountPrice: 198,
    offer: 10,
    rating: 4.7,
    reviews: 33,
    description: 'Fine accessories that finalize a luxe interior with detail and polish.',
    features: ['Premium finish', 'Decorative detail', 'Gift-worthy'],
    delivery: '1-2 weeks',
    installation: 'Free',
    policy: '30-day returns',
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80'
    ],
    colors: ['Oxidized', 'Gold', 'Black'],
    sizes: ['Standard'],
    finish: 'Brushed Brass',
    care: 'Store away from moisture',
    assembly: 'No assembly',
    shipping: 'Fast',
    reviewsList: ['So refined.', 'Lovely finishing touch.']
  }
];

const extraCatalog = Array.from({ length: 24 }, (_, index) => {
  const names = ['Velvet Lounge Suite', 'Oak Display Cabinet', 'Sculptural Dining Bench', 'Panel Bed Frame', 'Minimalist Media Wall', 'Signature Ottoman', 'Linen Corner Banquette', 'Marble Console Table', 'Art Deco Mirror', 'Round Nesting Table', 'Textured Reading Chair', 'Executive Bar Cabinet', 'Bespoke Entry Unit', 'Contemporary Credenza', 'Calm Nightstand', 'Luxury Dining Stool', 'Brass Floor Lamp', 'Stone Sideboard', 'Warm Library Chair', 'Soft Lounge Rug', 'Modern Dressing Bench', 'Island Pantry Cabinet', 'Quiet Study Chair', 'Private Lounge Footstool'];
  const categories = ['Living Room', 'Storage', 'Dining', 'Bedroom', 'Entertainment', 'Accent', 'Dining', 'Living Room', 'Bedroom', 'Living Room', 'Reading', 'Dining', 'Entryway', 'Storage', 'Bedroom', 'Dining', 'Lighting', 'Storage', 'Office', 'Decor', 'Bedroom', 'Kitchen', 'Office', 'Accent'];
  const materials = ['Italian Velvet', 'Solid Oak', 'Ash Wood', 'Walnut', 'Oak Veneer', 'Bouclé', 'Linen', 'Travertine', 'Mirror Glass', 'Marble', 'Fabric', 'Walnut', 'Oak', 'Ash Wood', 'Walnut', 'Leather', 'Brass', 'Stone', 'Leather', 'Wool', 'Velvet', 'Oak', 'Fabric', 'Bouclé'];
  const woodTypes = ['Oak', 'Oak', 'Ash', 'Walnut', 'Oak', 'No Wood', 'Walnut', 'No Wood', 'No Wood', 'No Wood', 'No Wood', 'Walnut', 'Oak', 'Ash', 'Walnut', 'No Wood', 'No Wood', 'No Wood', 'No Wood', 'No Wood', 'Walnut', 'Oak', 'Ash', 'No Wood'];
  const colors = ['Champagne', 'Natural', 'Honey', 'Mocha', 'Smoke', 'Sand', 'Ecru', 'Pearl', 'Silver', 'Ivory', 'Sage', 'Cocoa', 'Ash', 'Stone', 'Cream', 'Chocolate', 'Gold', 'Stone', 'Camel', 'Taupe', 'Blush', 'Alabaster', 'Slate', 'Mink'];
  const sizes = ['Standard', 'Compact', 'Tall', 'Wide', 'Extended', 'Classic'];
  const finish = ['Satin Velvet', 'Natural Oil', 'Matte Walnut', 'Soft Linen', 'Brushed Oak', 'Polished Travertine', 'Soft Fabric', 'Brushed Brass', 'Mirror Finish', 'Polished Marble', 'Textured Fabric', 'Matte Oak', 'Satin Ash', 'Smooth Finish', 'Warm Walnut', 'Leather Finish', 'Brushed Brass', 'Stone Polish', 'Smooth Leather', 'Premium Weave', 'Velvet Plush', 'Oak Satin', 'Woven Fabric', 'Soft Bouclé'];
  const features = [
    ['Tailored comfort', 'Premium stitching', 'Quiet luxury'],
    ['Display shelves', 'Solid joinery', 'Soft-close doors'],
    ['Rounded corners', 'Compact profile', 'Warm texture'],
    ['Headboard detail', 'Refined silhouette', 'Sturdy frame'],
    ['Hidden cable storage', 'Integrated lighting', 'Minimal lines'],
    ['Plush top', 'Fine upholstery', 'Comfort focus'],
    ['Curved back', 'Textile comfort', 'Architectural form'],
    ['Stone top', 'Metal base', 'Light footprint'],
    ['Reflective finish', 'Soft glow', 'Decorative frame'],
    ['Nested design', 'Versatile usage', 'Refined edges'],
    ['Reading support', 'Small footprint', 'Contemporary detail'],
    ['Bottle storage', 'Drawer system', 'Elegant hardware'],
    ['Slim profile', 'Entry storage', 'Clean finish'],
    ['Side storage', 'Low profile', 'Calm detailing'],
    ['Drawer storage', 'Compact scale', 'Understated elegance'],
    ['Comfort seat', 'Balanced legs', 'Soft upholstery'],
    ['Ambient glow', 'Brass frame', 'Statement silhouette'],
    ['Generous storage', 'Quiet doors', 'Structured lines'],
    ['Soft seating', 'Premium leather', 'Executive styling'],
    ['Textured weave', 'Decorative comfort', 'Warm palette'],
    ['Cushioned top', 'Practical storage', 'Quiet luxury'],
    ['Pantry depth', 'Integrated handles', 'Refined finish'],
    ['Ergonomic structure', 'Task comfort', 'Streamlined form'],
    ['Soft fill', 'Low profile', 'Decorative charm']
  ][index];
  const price = 720 + index * 85;
  return {
    id: `EX-${1000 + index}`,
    name: names[index],
    category: categories[index],
    brand: 'Choudhary',
    material: materials[index],
    woodType: woodTypes[index],
    color: colors[index],
    dimensions: `${140 + (index % 5) * 10} x ${45 + (index % 4) * 10} x ${60 + (index % 6) * 8} cm`,
    weight: `${10 + index * 2} kg`,
    warranty: `${index % 2 === 0 ? 7 : 8} Years`,
    stock: index % 3 === 0 ? 'Limited' : 'In Stock',
    quantity: 6 + (index % 8),
    price,
    discountPrice: Math.round(price * 0.9),
    offer: 10,
    rating: 4.6 + (index % 4) * 0.1,
    reviews: 30 + index * 4,
    description: 'An exclusive piece that brings sculptural comfort and polished materiality into refined interiors.',
    features,
    delivery: `${index % 3 + 2}-${index % 3 + 5} weeks`,
    installation: 'Free',
    policy: '30-day returns',
    image: `https://images.unsplash.com/photo-${['1505693416388-ac5ce068fe85', '1484154218962-a197022b5858', '1513694203232-719a280e022f', '1494526585095-c41746248156', '1472224371017-08207f84aaae', '1484101403633-562f891dc89a'][index % 6]}?auto=format&fit=crop&w=1200&q=80`,
    gallery: [
      `https://images.unsplash.com/photo-${['1505693416388-ac5ce068fe85', '1484154218962-a197022b5858', '1513694203232-719a280e022f', '1494526585095-c41746248156', '1472224371017-08207f84aaae', '1484101403633-562f891dc89a'][index % 6]}?auto=format&fit=crop&w=1200&q=80`,
      `https://images.unsplash.com/photo-${['1519947486511-46149fa0a254', '1505693416388-ac5ce068fe85', '1494526585095-c41746248156', '1472224371017-08207f84aaae', '1484101403633-562f891dc89a', '1484154218962-a197022b5858'][(index + 2) % 6]}?auto=format&fit=crop&w=1200&q=80`
    ],
    colors: [colors[index], colors[(index + 1) % colors.length], colors[(index + 2) % colors.length]],
    sizes: [sizes[index % sizes.length], sizes[(index + 1) % sizes.length]],
    finish: finish[index],
    care: 'Clean gently and protect from direct heat',
    assembly: index % 2 === 0 ? 'Included' : 'White-glove',
    shipping: 'Premium delivery',
    reviewsList: ['Exceptional detail.', 'A beautiful centerpiece.']
  };
});

products.push(...extraCatalog);

const premiumWoodImages = [
  'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1472224371017-08207f84aaae?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1519947486511-46149fa0a254?auto=format&fit=crop&w=1200&q=80'
];

products.forEach((product, index) => {
  const image = premiumWoodImages[index % premiumWoodImages.length];
  product.image = image;
  product.gallery = [image, premiumWoodImages[(index + 2) % premiumWoodImages.length]];
});

let lastAdminProductSignature = '';
const syncChannel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('choudhary-furniture-sync') : null;

const getStoredAdminState = () => {
  try {
    const fromLocal = localStorage.getItem('choudhary-admin-state');
    if (fromLocal) return JSON.parse(fromLocal);
  } catch (error) {
    console.warn('Unable to read admin state from localStorage', error);
  }

  const cookieValue = document.cookie
    .split(';')
    .map((entry) => entry.trim())
    .find((entry) => entry.startsWith('choudhary-admin-state='));

  if (!cookieValue) return null;

  try {
    return JSON.parse(decodeURIComponent(cookieValue.split('=').slice(1).join('=')));
  } catch (error) {
    console.warn('Unable to parse admin state from cookie', error);
    return null;
  }
};

const syncProductsFromAdmin = () => {
  try {
    const saved = getStoredAdminState();
    const productsFromAdmin = Array.isArray(saved?.products) ? saved.products : [];
    const signature = JSON.stringify(productsFromAdmin);
    if (signature !== lastAdminProductSignature) {
      lastAdminProductSignature = signature;
      renderProducts();
    }
  } catch (error) {
    console.warn('Unable to sync admin products', error);
  }
};

const getCatalogProducts = () => {
  try {
    const saved = getStoredAdminState();
    const adminProducts = Array.isArray(saved?.products) ? saved.products : [];
    if (adminProducts.length) {
      const mappedAdmin = adminProducts.map((product, index) => ({
        ...product,
        brand: 'Choudhary',
        material: product.material || 'Solid Wood',
        woodType: product.woodType || 'Oak',
        color: product.color || 'Natural',
        dimensions: product.dimensions || 'Custom',
        weight: product.weight || 'Custom',
        warranty: product.warranty || '10 Years',
        stock: Number(product.stock) > 0 ? 'In Stock' : 'Limited',
        quantity: Number(product.stock) || 0,
        price: Number(product.price) || 0,
        discountPrice: Math.round(Number(product.price) * (1 - (Number(product.discount) || 0) / 100)),
        offer: Number(product.discount) || 0,
        rating: 4.7,
        reviews: 42 + index,
        description: product.description || 'Crafted to elevate contemporary living.',
        features: product.features || ['Premium finish', 'Bespoke detailing'],
        delivery: '4-6 weeks',
        installation: 'Free',
        policy: '30-day returns',
        image: product.image || premiumWoodImages[index % premiumWoodImages.length],
        gallery: product.image
          ? [product.image]
          : [
              premiumWoodImages[index % premiumWoodImages.length],
              premiumWoodImages[(index + 1) % premiumWoodImages.length]
            ],
        colors: ['Natural', 'Walnut', 'Oak'],
        sizes: ['Standard'],
        finish: 'Fine Finish',
        care: 'Maintain with gentle care',
        assembly: 'Included',
        shipping: 'Premium delivery',
        reviewsList: ['Beautifully made.', 'Elegant and refined.']
      }));
      // Merge admin products with static catalog products (admin products come first)
      const adminIds = new Set(mappedAdmin.map(p => p.id));
      const staticProducts = products.filter(p => !adminIds.has(p.id));
      return [...mappedAdmin, ...staticProducts];
    }
  } catch (error) {
    console.warn('Unable to load admin products', error);
  }

  return products;
};

const showToast = (message) => {
  let toast = document.getElementById('action-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'action-toast';
    toast.style.cssText = 'position:fixed;right:1rem;bottom:1rem;z-index:2000;background:#161616;color:#fff;padding:0.9rem 1rem;border-radius:999px;box-shadow:0 12px 30px rgba(0,0,0,0.2);opacity:0;transform:translateY(10px);transition:all 0.25s ease;max-width:min(320px, calc(100% - 2rem));';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
  }, 2200);
};

const handleProductAction = async (button) => {
  const id = button.getAttribute('data-id');
  const product = getCatalogProducts().find((item) => item.id === id);
  if (!product) return;

  const action = button.getAttribute('data-action');
  if (action === 'wishlist') {
    button.textContent = '♥ Added';
    button.classList.add('active');
    showToast(`${product.name} added to your wishlist.`);
    return;
  }

  if (action === 'share') {
    const shareText = `${product.name} — ${product.material} • ${product.woodType}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: shareText,
          url: window.location.href
        });
        showToast(`Shared ${product.name}.`);
      } catch {
        showToast('Sharing cancelled.');
      }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(shareText);
      showToast(`Details copied for ${product.name}.`);
    } else {
      showToast('Sharing is not available in this browser.');
    }
    return;
  }

  if (action === 'enquiry') {
    window.location.href = 'contact.html';
  }
};

const renderProducts = () => {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  const catalogProducts = getCatalogProducts();
  grid.innerHTML = catalogProducts.map((product) => `
    <article class="product-card glass-card">
      <img src="${product.image}" alt="${product.name}" />
      <div class="product-meta">
        <div class="offer-pill">${product.offer}% Off</div>
        <div class="product-title">${product.name}</div>
        <div class="product-id">Product ID: ${product.id}</div>
        <div class="product-row">Category: ${product.category}</div>
        <div class="product-row">Brand: ${product.brand}</div>
        <div class="product-row">Material: ${product.material}</div>
        <div class="product-row">Wood Type: ${product.woodType}</div>
        <div class="product-row">Color: ${product.color}</div>
        <div class="product-row">Dimensions: ${product.dimensions}</div>
        <div class="product-row">Weight: ${product.weight}</div>
        <div class="product-row">Warranty: ${product.warranty}</div>
        <div class="product-row">Stock: ${product.stock}</div>
        <div class="product-row">Qty: ${product.quantity}</div>
        <div class="product-row">Rating: ${product.rating} ★ (${product.reviews} reviews)</div>
        <div class="product-short-details">${product.material} • ${product.woodType} • ${product.warranty}</div>
        <div class="product-short-details">${product.color} finish • ${product.stock}</div>
        <div class="product-desc">${product.description}</div>
        <div class="product-features">Features: ${product.features.join(', ')}</div>
        <div class="product-row">Delivery: ${product.delivery}</div>
        <div class="product-row">Free Installation: ${product.installation}</div>
        <div class="product-row">Return Policy: ${product.policy}</div>
      </div>
      <div class="actions-row">
        <button class="action-btn" data-action="wishlist" data-id="${product.id}">♡ Wishlist</button>
        <button class="action-btn" data-action="share" data-id="${product.id}">↗ Share</button>
        <button class="action-btn" data-action="enquiry" data-id="${product.id}">✉ Enquiry</button>
      </div>
      <div class="product-footer">
        <button class="btn btn-secondary" data-action="details" data-id="${product.id}">View Details</button>
      </div>
    </article>
  `).join('');
};

const openModal = (productId) => {
  const catalogProducts = getCatalogProducts();
  const product = catalogProducts.find((item) => item.id === productId);
  const modal = document.getElementById('product-modal');
  const body = document.getElementById('modal-body');
  if (!modal || !body || !product) return;

  body.innerHTML = `
    <div class="modal-gallery">
      <img id="main-image" src="${product.gallery[0]}" alt="${product.name}" />
      <div class="gallery-thumbs">
        ${product.gallery.map((img, index) => `<img class="${index === 0 ? 'active' : ''}" src="${img}" alt="${product.name} ${index + 1}" />`).join('')}
      </div>
    </div>
    <div>
      <p class="eyebrow">Premium Product Details</p>
      <h2>${product.name}</h2>
      <p>${product.description}</p>
      <div class="modal-specs">
        <div><strong>Product ID:</strong> ${product.id}</div>
        <div><strong>Category:</strong> ${product.category}</div>
        <div><strong>Brand:</strong> ${product.brand}</div>
        <div><strong>Material:</strong> ${product.material}</div>
        <div><strong>Wood Type:</strong> ${product.woodType}</div>
        <div><strong>Color:</strong> ${product.color}</div>
        <div><strong>Dimensions:</strong> ${product.dimensions}</div>
        <div><strong>Weight:</strong> ${product.weight}</div>
        <div><strong>Warranty:</strong> ${product.warranty}</div>
        <div><strong>Stock:</strong> ${product.stock}</div>
        <div><strong>Delivery:</strong> ${product.delivery}</div>
        <div><strong>Installation:</strong> ${product.installation}</div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-secondary" data-action="wishlist" data-id="${product.id}">Add to Wishlist</button>
      </div>
      <h3>Specifications</h3>
      <p>${product.features.join(' • ')}</p>
      <h3>Available Colors</h3>
      <p>${product.colors.join(', ')}</p>
      <h3>Available Sizes</h3>
      <p>${product.sizes.join(', ')}</p>
      <h3>Material Information</h3>
      <p>${product.material} with ${product.finish} finish</p>
      <h3>Care</h3>
      <p>${product.care}</p>
      <h3>Warranty</h3>
      <p>${product.warranty}</p>
      <h3>Shipping</h3>
      <p>${product.shipping}</p>
      <h3>Customer Reviews</h3>
      <p>${product.reviewsList.join(' | ')}</p>
    </div>
  `;
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
};

const applyAdminSettings = () => {
  try {
    const saved = getStoredAdminState();
    const settings = saved?.settings;
    if (!settings) return;

    // Update page title
    if (settings.siteTitle) {
      document.title = document.title.replace(/^[^|]+/, settings.siteTitle);
    }

    // Update hero headline
    const heroHeadline = document.querySelector('.hero h1');
    if (heroHeadline && settings.heroHeadline) {
      heroHeadline.textContent = settings.heroHeadline;
    }

    // Update hero highlight text
    const heroHighlight = document.querySelector('.hero-highlight');
    if (heroHighlight && settings.siteTitle && settings.heroHeadline) {
      heroHighlight.textContent = `${settings.siteTitle} — ${settings.heroHeadline.toLowerCase()}.`;
    }

    // Update footer contact info
    const footerLists = document.querySelectorAll('.site-footer ul');
    footerLists.forEach((list) => {
      const items = list.querySelectorAll('li');
      if (items.length >= 3) {
        if (settings.email) items[0].textContent = settings.email;
        if (settings.phone) items[1].textContent = settings.phone;
        if (settings.address) items[2].textContent = settings.address;
      }
    });

    // Update contact page info
    const contactPoints = document.querySelectorAll('.contact-points p');
    contactPoints.forEach((p) => {
      if (p.textContent.startsWith('Address:') && settings.address) {
        p.innerHTML = `<strong>Address:</strong> ${settings.address}, Dubai, UAE`;
      }
      if (p.textContent.startsWith('Phone:') && settings.phone) {
        p.innerHTML = `<strong>Phone:</strong> ${settings.phone}`;
      }
      if (p.textContent.startsWith('Email:') && settings.email) {
        p.innerHTML = `<strong>Email:</strong> ${settings.email}`;
      }
    });

    // Update WhatsApp links dynamically
    const whatsapp = settings.whatsapp || '9217637199';
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    whatsappLinks.forEach((link) => {
      link.href = `https://wa.me/${whatsapp}`;
    });

    // Update address highlight card on contact page
    const addressDisplay = document.getElementById('contact-address-display');
    if (addressDisplay && settings.address) {
      addressDisplay.textContent = settings.address;
    }
    const phoneDisplay = document.getElementById('contact-phone-display');
    if (phoneDisplay && settings.phone) {
      phoneDisplay.textContent = settings.phone;
    }
    const emailDisplay = document.getElementById('contact-email-display');
    if (emailDisplay && settings.email) {
      emailDisplay.textContent = settings.email;
    }
  } catch (error) {
    console.warn('Unable to apply admin settings', error);
  }
};

window.addEventListener('storage', (event) => {
  if (event.key === 'choudhary-admin-state') {
    syncProductsFromAdmin();
    applyAdminSettings();
  }
});

window.addEventListener('choudhary-admin-state-updated', () => {
  syncProductsFromAdmin();
  applyAdminSettings();
});

if (syncChannel) {
  syncChannel.addEventListener('message', (event) => {
    if (event.data?.type === 'state-updated') {
      syncProductsFromAdmin();
      applyAdminSettings();
    }
  });
}

window.addEventListener('focus', () => {
  syncProductsFromAdmin();
  applyAdminSettings();
});
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    syncProductsFromAdmin();
    applyAdminSettings();
  }
});

const init = () => {
  syncProductsFromAdmin();
  applyAdminSettings();
  setInterval(syncProductsFromAdmin, 800);
  // Re-apply settings periodically in case admin updates them
  setInterval(applyAdminSettings, 1000);

  const loader = document.querySelector('.page-loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 500);
    });
  }

  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
  }

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (target instanceof HTMLElement) {
      if (target.classList.contains('back-to-top')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      if (target.matches('[data-action="details"]')) {
        const id = target.getAttribute('data-id');
        if (id) openModal(id);
      }

      if (target.matches('[data-action="wishlist"], [data-action="share"], [data-action="enquiry"]')) {
        handleProductAction(target);
      }

      if (target.id === 'modal-close' || target.classList.contains('modal')) {
        const modal = document.getElementById('product-modal');
        if (modal) {
          modal.classList.remove('show');
          modal.setAttribute('aria-hidden', 'true');
        }
      }

      if (target.matches('.gallery-thumbs img')) {
        const main = document.getElementById('main-image');
        if (main) main.src = target.src;
        Array.from(document.querySelectorAll('.gallery-thumbs img')).forEach((img) => img.classList.remove('active'));
        target.classList.add('active');
      }
    }
  });

  const backToTop = document.querySelector('.back-to-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTop.style.display = 'grid';
      backToTop.style.placeItems = 'center';
    } else {
      backToTop.style.display = 'none';
    }
  });

  document.querySelectorAll('.faq-question').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      if (item) item.classList.toggle('active');
    });
  });

  document.querySelectorAll('form').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      
      // Capture form data for admin messages
      const formData = new FormData(form);
      const name = formData.get('name') || form.querySelector('input[placeholder*="Name"]')?.value || '';
      const email = formData.get('email') || form.querySelector('input[placeholder*="Email"]')?.value || '';
      const phone = formData.get('phone') || form.querySelector('input[placeholder*="Phone"]')?.value || '';
      const projectType = formData.get('project') || form.querySelector('input[placeholder*="Project"]')?.value || '';
      const messageText = form.querySelector('textarea')?.value || '';
      
      // Build a detailed message
      const details = [messageText];
      if (phone) details.push(`Phone: ${phone}`);
      if (projectType) details.push(`Project: ${projectType}`);
      
      // Save to admin messages
      try {
        const stored = localStorage.getItem('choudhary-admin-state');
        const adminState = stored ? JSON.parse(stored) : null;
        if (adminState && Array.isArray(adminState.messages)) {
          adminState.messages.unshift({
            id: `MSG-${Date.now().toString().slice(-4)}`,
            name: name || 'Anonymous',
            email: email || '',
            message: details.join(' | '),
            read: false
          });
          localStorage.setItem('choudhary-admin-state', JSON.stringify(adminState));
          document.cookie = `choudhary-admin-state=${encodeURIComponent(JSON.stringify(adminState))}; path=/; max-age=31536000; SameSite=Lax`;
          window.dispatchEvent(new CustomEvent('choudhary-admin-state-updated', { detail: adminState }));
        }
      } catch (error) {
        console.warn('Unable to save enquiry to admin messages', error);
      }
      
      alert('Thank you for your enquiry. Our luxury concierge will contact you shortly.');
    });
  });
};

init();
