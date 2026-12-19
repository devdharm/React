const assetUrls = Object.fromEntries(
  Object.entries(import.meta.glob('./assets/*.{png,jpg,jpeg}', { eager: true, import: 'default' }))
    .map(([path, url]) => [path.slice('./assets/'.length), url]),
)

export const products = [
  {
    id: 'diffuser-oil', name: 'Unique Diffuser Oil', category: 'Fragrance Solutions',
    badge: '60+ Fragrance Options', image: 'Diffuser oil.png', color: '#D97706',
    description: 'Specially formulated fragrance oil designed to create a pleasant and inviting atmosphere with a consistent, long-lasting aroma.',
    usage: 'Add 5–10 ml of diffuser oil, adjusting the quantity according to diffuser capacity.',
    packs: ['500 ml', '1 Litre', '5 Litres', 'Bulk Custom'],
  },
  {
    id: 'room-freshener', name: 'Unique Room Freshener', category: 'Fragrance Solutions',
    badge: '60+ Fragrance Options', image: 'Room Freshener showcase .png', color: '#E11D48',
    description: 'An elegant room freshener formulated to neutralize odors and enhance every space with long-lasting freshness.',
    usage: 'Spray into the air as required. Ideal for rooms, lobbies, washrooms, and reception areas.',
    packs: ['500 ml Spray', '5 Litres Refill', 'Bulk 50L'],
  },
  {
    id: 'floor-cleaner', name: 'Unique Floor Cleaner', category: 'Housekeeping & Facility Care',
    badge: '20–25 ml / 5L Dilution', image: 'Floor cleaner green.png', color: '#10B981',
    description: 'Advanced floor cleaner that removes dirt while enhancing tile shine and maintaining clean, fresh, hygienic surfaces.',
    usage: 'Dilute 20–25 ml in 5 Litres of water for daily mopping.',
    packs: ['1 Litre', '5 Litres', 'Bulk 50L'],
  },
  {
    id: 'glass-cleaner', name: 'Unique Glass Cleaner', category: 'Housekeeping & Facility Care',
    badge: 'Streak-Free Shine', image: 'Glass cleaner .png', color: '#0284C7',
    description: 'Removes fingerprints, dust, and stains while delivering a crystal-clear, streak-free shine on glass and mirrors.',
    usage: 'Spray onto the glass surface and wipe with a clean microfiber cloth.',
    packs: ['500 ml Spray', '5 Litres Refill', 'Bulk 50L'],
  },
  {
    id: 'toilet-cleaner', name: 'Unique Toilet Cleaner', category: 'Housekeeping & Facility Care',
    badge: '10x Stain Removal', image: 'Toilet cleaner .png', color: '#1D4ED8',
    description: 'Powerful toilet cleaner formulated to remove stubborn stains, limescale, and odor-causing germs.',
    usage: 'Apply under the rim and around the bowl. Leave for a few minutes, scrub, and flush.',
    packs: ['500 ml', '1 Litre', '5 Litres'],
  },
  {
    id: 'liquid-detergent', name: 'Unique Liquid Detergent', category: 'Housekeeping & Facility Care',
    badge: 'Front & Top Load', image: 'Liquid detergent .png', color: '#4F46E5',
    description: 'Professional-grade detergent that removes tough stains, dirt, and odors while helping maintain fabric softness.',
    usage: 'Use approximately 50 ml for a standard washing machine load; adjust for load size and stain intensity.',
    packs: ['1 Litre', '5 Litres', 'Bulk 50L'],
  },
  {
    id: 'bathroom-cleaner', name: 'Unique Bathroom Cleaner', category: 'Housekeeping & Facility Care',
    badge: '10x Stain Removal', image: 'Bathroom cleaner .png', color: '#0D9488',
    description: 'Removes hard water stains, soap scum, dirt, and odors from bathroom floors, wall tiles, washbasins, and showers.',
    usage: 'Apply to the surface, leave for a few minutes, wipe with a clean cloth or sponge, and rinse.',
    packs: ['500 ml', '5 Litres', 'Bulk 50L'],
  },
  {
    id: 'multi-cleaner', name: 'Unique Multi Cleaner', category: 'Housekeeping & Facility Care',
    badge: 'Multi-Purpose', image: 'Multi cleaner .png', color: '#059669',
    description: 'High-performance multi-purpose cleanser for routine floor cleaning and hard stain removal across common surfaces.',
    usage: 'Dilute 20–25 ml in 5 litres of water for routine cleaning. Apply directly to hard stains, then rinse.',
    packs: ['1 Litre', '5 Litres', 'Bulk 50L'],
  },
  {
    id: 'dishwash-gel', name: 'Unique Dishwash Gel', category: 'Housekeeping & Facility Care',
    badge: 'Lemon Concentrate', image: 'Dishwash Gel.png', color: '#CA8A04',
    description: 'Concentrated utensil cleaner that removes tough grease and food stains, leaving dishes sparkling clean.',
    usage: 'Add a few drops to water or a wet sponge. For tough grease, apply directly to a wet sponge.',
    packs: ['500 ml', '5 Litres', 'Bulk 50L'],
  },
  {
    id: 'wood-polish', name: 'Unique Wood Polish', category: 'Housekeeping & Facility Care',
    badge: 'Ready to Use', image: 'Wood polish .png', color: '#92400E',
    description: 'Enhances the natural beauty of wooden furniture and interior surfaces with a smooth, streak-free finish.',
    usage: 'Ready to use. Apply a few drops to a soft sponge or cloth and wipe evenly across wooden surfaces.',
    packs: ['500 ml', '5 Litres'],
  },
  {
    id: 'tap-cleaner', name: 'Unique Tap Cleaner', category: 'Housekeeping & Facility Care',
    badge: 'Limescale Destroyer', image: 'Tap cleaner .png', color: '#EA580C',
    description: 'Removes hard water stains, limescale deposits, and dullness from taps and compatible metal fittings.',
    usage: 'Wet the tap, apply with a sponge, leave for a few minutes, then rinse thoroughly.',
    packs: ['500 ml', '5 Litres'],
  },
  {
    id: 'phenyl-cleaner', name: 'Unique Phenyl Floor Cleaner', category: 'Housekeeping & Facility Care',
    badge: 'Disinfectant Grade', image: 'Phenyl green.png', color: '#EC4899',
    description: 'Disinfectant floor-cleaning formulation for homes, hospitals, offices, and commercial spaces.',
    usage: 'Mix 30 ml in 5 litres of water for regular cleaning; use 50 ml per litre for intensive cleaning.',
    packs: ['1 Litre', '5 Litres', 'Bulk 50L'],
  },
  {
    id: 'hand-wash', name: 'Unique Hand Wash', category: 'Personal Care & Spa',
    badge: 'Gentle & Hygienic', image: 'Handwash showcase .png', color: '#DB2777',
    description: 'Cleanses effectively while keeping hands refreshed and soft. Suitable for daily use in homes and commercial washrooms.',
    usage: 'Apply a small amount to wet hands, lather thoroughly, and rinse with clean water.',
    packs: ['500 ml Pump', '5 Litres Refill', 'Bulk 50L'],
  },
  {
    id: 'hair-shampoo', name: 'Unique Hair Shampoo', category: 'Personal Care & Spa',
    badge: 'Hotel & Spa Range', image: 'Hair shampoo.png', color: '#0D9488',
    description: 'Gentle cleansing removes everyday dirt and excess oil, leaving hair soft, smooth, and refreshed.',
    usage: 'Apply to wet hair, gently massage into the scalp to lather, and rinse thoroughly.',
    packs: ['5 Litres Institutional', 'Custom Amenities'],
  },
  {
    id: 'shower-gel', name: 'Unique Shower Gel', category: 'Personal Care & Spa',
    badge: 'Revitalizing Care', image: 'Shower gel.png', color: '#D97706',
    description: 'Gently cleanses skin and leaves it feeling fresh, soft, and revitalized with a pleasant fragrance.',
    usage: 'Pour onto wet hands or a loofah, work into a lather, and rinse clean.',
    packs: ['5 Litres Institutional', 'Custom Amenities'],
  },
  {
    id: 'body-lotion', name: 'Unique Body Lotion', category: 'Personal Care & Spa',
    badge: 'Deep Nourishment', image: 'Body lotion .png', color: '#B45309',
    description: 'Rich, creamy formulation designed to moisturize and nourish skin with a silky-smooth finish.',
    usage: 'Apply generously to clean, dry skin and massage gently until absorbed.',
    packs: ['5 Litres Institutional', 'Custom Amenities'],
  },
  {
    id: 'massage-oil', name: 'Unique Massage Oil', category: 'Personal Care & Spa',
    badge: 'Calming Spa Blend', image: 'Massage Oil .png', color: '#78716C',
    description: 'A lightweight, non-sticky massage oil designed to nourish and soften skin with a calming aroma.',
    usage: 'Warm a small amount between palms and massage smoothly across skin.',
    packs: ['5 Litres Institutional', 'Bulk Spa Pack'],
  },
  {
    id: 'snow-foam', name: 'Unique Snow Foam Car Shampoo', category: 'Automotive Care',
    badge: 'Foam Cannon Ready', image: 'Snow Foam Car Shampoo.png', color: '#DC2626',
    description: 'Ultra-concentrated snow foam creates dense foam that loosens road dirt, dust, grime, and surface residues.',
    usage: 'Dilute according to foam cannon requirements, apply evenly, allow foam to loosen dirt, then rinse thoroughly.',
    packs: ['1 Litre', '5 Litres', 'Bulk 20L / 50L'],
  },
  {
    id: 'auto-shampoo', name: 'Unique Automobile Shampoo', category: 'Automotive Care',
    badge: 'High-Gloss Wash', image: 'Automobile Shampoo .png', color: '#EAB308',
    description: 'High-performance exterior shampoo removes everyday dirt and grime, leaving vehicles clean and glossy.',
    usage: 'Dilute in water, wash gently with a soft sponge or mitt, rinse thoroughly, and dry with a microfiber cloth.',
    packs: ['1 Litre', '5 Litres', 'Bulk 50L'],
  },
  {
    id: 'dashboard-polish', name: 'Unique Dashboard Polish', category: 'Automotive Care',
    badge: 'White & Triplicate Variants', image: 'Dashboard polish white.png', color: '#9333EA',
    description: 'Cleans and refreshes vehicle interior surfaces. Available in White and Triplicate variants.',
    usage: 'Ready to use. Apply to a clean sponge or soft cloth, spread evenly, and wipe gently.',
    packs: ['500 ml', '5 Litres', 'Bulk 20L'],
  },
  {
    id: 'tyre-polish', name: 'Unique Tyre Polish', category: 'Automotive Care',
    badge: 'Deep Black Shine', image: 'Tyre polish .png', color: '#0284C7',
    description: 'Enhances tyre appearance with a rich, deep-black shine and a clean, long-lasting finish.',
    usage: 'After cleaning the tyre, apply polish to a sponge and gently wipe the tyre sidewall.',
    packs: ['500 ml', '5 Litres', 'Bulk 20L'],
  },
]

export const essentials = [
  ['Wet Mops', 'Heavy-duty institutional cotton and microfiber wet mops'],
  ['Dry Mops', 'Dust-control flat dry mops for lobbies and halls'],
  ['Soft Brooms', 'Fine-bristle brooms for smooth indoor tile and marble'],
  ['Hard Brooms', 'Stiff-bristle outdoor and rough-surface brooms'],
  ['Floor Dusters', 'High-absorbency cotton and microfiber floor dusters'],
  ['Wipers', 'Streak-free rubber floor and glass squeegee wipers'],
  ['Garbage Bags', 'Heavy-duty commercial waste liners in multiple sizes'],
  ['Housekeeping Supplies', 'Buckets, caddies, gloves, scrub pads, and dispensers'],
].map(([name, description]) => ({ name, description }))

export const fragranceMoods = [
  { id: 'floral', label: 'Floral', notes: 'Jasmine, Rose Petal, Lavender & White Blossom', spaces: 'Hotel Guest Rooms, Boutique Spas & Banquet Halls', tone: 'Warm, inviting, and timelessly fresh.' },
  { id: 'citrus', label: 'Citrus', notes: 'Zesty Lemon, Mandarin, Bergamot & Lemongrass', spaces: 'Restaurants, Cafés, Washrooms & Kitchens', tone: 'Crisp odor-neutralizing energy that feels spotless.' },
  { id: 'woody', label: 'Woody', notes: 'Sandalwood, Cedarwood, Warm Amber & Oud', spaces: '5-Star Hotel Lobbies, Executive Lounges & Reception', tone: 'Rich, grounding, and unmistakably premium.' },
  { id: 'aqua', label: 'Aqua', notes: 'Ocean Breeze, Fresh Linen & Cool Mint', spaces: 'Corporate Offices, Healthcare Clinics & Malls', tone: 'Airy, clean, and universally refreshing.' },
  { id: 'spa', label: 'Spa Calming', notes: 'Eucalyptus, Green Tea, Chamomile & Herbal Mist', spaces: 'Wellness Centres, Massage Rooms & Resorts', tone: 'Soothing botanical calm for complete relaxation.' },
]

export function getProductImage(product) {
  return assetUrls[product.image] || assetUrls['hero.png']
}
