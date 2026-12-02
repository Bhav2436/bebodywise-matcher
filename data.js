/**
 * Be Bodywise Skin, Body & Scalp Match — Catalog, Questions & Matching Engine
 * All product URLs and primary image URLs are verified live on https://bebodywise.com
 */

const CATEGORIES = [
  {
    id: 'face-wash',
    title: 'Face Wash & Cleanser',
    description: 'Clear clogged pores, tame midday shine, or calm breakouts without stripping your skin.',
    tags: ['Pores & Blackheads', 'Excess Shine', 'Breakouts'],
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`
  },
  {
    id: 'face-cream',
    title: 'Face Cream & Targeted Treatment',
    description: 'Fade stubborn dark spots and post-acne marks, or shield sensitive skin from UV.',
    tags: ['Dark Spots', 'Uneven Tone', 'Daily SPF'],
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`
  },
  {
    id: 'body-lotion',
    title: 'Body Lotion',
    description: 'Repair flaky dry barriers, smooth strawberry-skin bumps, or brighten uneven body tan.',
    tags: ['Flaky Dryness', 'Strawberry Skin', 'Body Tan'],
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6"/><path d="M10 3v3l-3 3.5V19a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9.5L14 6V3"/><path d="M7 13h10"/></svg>`
  },
  {
    id: 'body-wash',
    title: 'Body Wash',
    description: 'Target back/chest acne gently, exfoliate ingrown hairs, or restore daily body glow.',
    tags: ['Back & Chest Acne', 'Ingrown Hairs', 'Dull Skin'],
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/></svg>`
  },
  {
    id: 'underarm-care',
    title: 'Underarm Care',
    description: 'Choose the right AHA/BHA strength to fade underarm darkness and control odor comfortably.',
    tags: ['Gentle 4%', 'Stubborn Darkness', 'Odor Control'],
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="8" width="10" height="13" rx="3"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><circle cx="12" cy="14" r="2"/></svg>`
  },
  {
    id: 'hair-scalp',
    title: 'Hair & Scalp Care',
    description: 'Clear sticky dandruff flakes, repair dry frizzy strands, or target hair thinning at the root.',
    tags: ['Sticky Dandruff', 'Frizz & Breakage', 'Hair Thinning'],
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c-3 3.5-5 6.5-5 10a5 5 0 0 0 10 0c0-3.5-2-6.5-5-10z"/><path d="M12 12v9"/><path d="M8.5 18.5c1 .7 2.2 1 3.5 1s2.5-.3 3.5-1"/></svg>`
  }
];

const PRODUCTS = {
  'face-salicylic-wash': {
    id: 'face-salicylic-wash',
    categoryLabel: 'Face Wash & Cleanser',
    name: '1% Salicylic Acid Face Wash',
    tagline: 'Deep-pore foaming cleanser that unclogs blackheads and clears acne-prone skin without over-drying.',
    url: 'https://bebodywise.com/product/acne-control-wash',
    imageUrl: 'https://i.mscwlns.co/media/misc/pdp_rcl/acne-control-wash/1_Product_Hero-1_5zd4hj.jpg?tr=w-800,c-at_max',
    benefits: [
      'Dissolves trapped sebum inside pores to target blackheads and whiteheads',
      'Helps calm active bumps while keeping the skin barrier balanced',
      'Soap-free formula suitable for daily morning and evening cleansing'
    ],
    actives: [
      {
        name: '1% Salicylic Acid (BHA)',
        target: 'Clogged Pores & Blackheads',
        description: 'Oil-soluble beta hydroxy acid that travels inside pores to break down excess oil and dead skin buildup.'
      },
      {
        name: 'Zinc PCA & Niacinamide Support',
        target: 'Oil Balance & Redness',
        description: 'Helps regulate excess surface sebum while calming post-breakout redness so your face does not feel tight.'
      }
    ],
    routine: {
      am: 'Massage 1–2 pumps onto damp face for 30–45 seconds, focusing on your T-zone, then rinse cool and follow with SPF.',
      pm: 'Use as your evening cleanse to remove trapped oil, sunscreen, and daily grime before applying night treatments.',
      tip: 'Give it 30 seconds on damp skin before rinsing so the 1% Salicylic Acid has time to penetrate pores.'
    }
  },
  'face-oil-control-wash': {
    id: 'face-oil-control-wash',
    categoryLabel: 'Face Wash & Cleanser',
    name: 'Oil Control Foaming Wash (1% Salicylic Foam)',
    tagline: 'Whipped foam-based oil-control wash formulated to cut midday grease and prevent active breakouts.',
    url: 'https://bebodywise.com/product/salicylic-acid-face-wash',
    imageUrl: 'https://i.mscwlns.co/media/misc/pdp/salicylic-acid-face-wash/1SAFW_UBHYBP7yM.png?tr=w-800,c-at_max',
    benefits: [
      'Self-foaming pump lifts excess surface shine immediately without harsh scrubbing',
      'Targets active breakouts and keeps midday T-zone grease under control',
      'Leaves skin matte, refreshed, and comfortable after rinsing'
    ],
    actives: [
      {
        name: '1% Salicylic Acid (Foam-Based)',
        target: 'Active Breakouts & Excess Shine',
        description: 'Penetrates congested pores to clear acne-causing buildup while gently de-greasing oily zones.'
      },
      {
        name: 'Glycerin & Soothing Surfactants',
        target: 'Zero Post-Wash Tightness',
        description: 'Delivers airy foam cleansing that prevents rebound oiliness caused by overly harsh soaps.'
      }
    ],
    routine: {
      am: 'Use 1 pump every morning on wet skin to remove overnight oil buildup and prep a clean, shine-free base.',
      pm: 'Wash gently for 30 seconds at night to clear midday sebum and help calm active breakouts overnight.',
      tip: 'Avoid washing more than twice daily—over-washing triggers your skin to produce even more oil.'
    }
  },
  'face-pigmentation-cream': {
    id: 'face-pigmentation-cream',
    categoryLabel: 'Face Cream & Targeted Treatment',
    name: 'Pigmentation Repair Cream',
    tagline: 'Targeted tone-correcting treatment that fades dark spots, melasma patches, and stubborn post-acne marks.',
    url: 'https://bebodywise.com/product/pigmentation-repair-cream',
    imageUrl: 'https://i.mscwlns.co/media/misc/pdp_rcl/pigmentation-repair-cream/Artboard%201%20%283%29_iayba9.jpg?tr=w-800,c-at_max',
    benefits: [
      'Visibly lightens post-acne dark marks and uneven pigmented patches',
      'Slows excess melanin transfer so new spots do not darken further',
      'Lightweight cream base absorbs cleanly without clogging pores'
    ],
    actives: [
      {
        name: '2% Kojic Acid Dipalmitate + Alpha Arbutin',
        target: 'Dark Spots & Post-Acne Marks',
        description: 'Targets excess pigment production at the source to gradually fade stubborn brown marks and patchy tone.'
      },
      {
        name: 'Niacinamide & Licorice Extract',
        target: 'Uneven Skin Tone',
        description: 'Calms visible inflammation and prevents dark pigment from surfacing in surrounding skin.'
      }
    ],
    routine: {
      am: 'If used during the day, apply a pea-sized layer over spots and ALWAYS follow with SPF 50+ sunscreen.',
      pm: 'Best used nightly on clean, dry skin over dark spots or full face to repair pigmentation while you sleep.',
      tip: 'Pigment repair takes consistency—pair with daily sunscreen so UV rays do not undo your progress.'
    }
  },
  'face-spf50-sunscreen': {
    id: 'face-spf50-sunscreen',
    categoryLabel: 'Face Cream & Targeted Treatment',
    name: 'Ultra Light SPF 50 PA+++ Sunscreen',
    tagline: 'Weightless, zero-white-cast broad-spectrum sun shield crafted for sensitive, easily irritated skin.',
    url: 'https://bebodywise.com/product/ultra-light-sunscreen-spf50',
    imageUrl: 'https://i.mscwlns.co/media/misc/pdp_rcl/ultra-light-sunscreen-spf50/Ultra%20Light%20Sunscreen%20SPF%2050%2B%20PDP_h5pyrr.jpg?tr=w-800,c-at_max',
    benefits: [
      'High SPF 50+ broad-spectrum UVA/UVB defense prevents tanning and sun spots',
      'Breathable, non-greasy fluid leaves zero chalky white cast on Indian skin tones',
      'Gentle, non-stinging formula designed for sensitive or active-treated skin'
    ],
    actives: [
      {
        name: 'Broad-Spectrum UV Filters (SPF 50+ PA++++)',
        target: 'UV Damage & Tanning',
        description: 'Blocks both UVA (darkening/aging) and UVB (sunburn/redness) rays to protect delicate skin.'
      },
      {
        name: 'Niacinamide & Hyaluronic Hydration',
        target: 'Sensitive Barrier Support',
        description: 'Soothes heat-triggered redness and locks in weightless moisture without feeling heavy or sticky.'
      }
    ],
    routine: {
      am: 'Apply two finger-lengths evenly over face and neck 15 minutes before stepping outdoors.',
      pm: 'Cleanse gently at night—no sunscreen needed after sunset.',
      tip: 'Reapply every 3 hours when spending extended time in direct sunlight or near bright windows.'
    }
  },
  'body-lotion-urea': {
    id: 'body-lotion-urea',
    categoryLabel: 'Body Lotion',
    name: '10% Urea Body Lotion with Ceramide',
    tagline: 'Intensive barrier-repair body lotion that melts away stubborn flakiness, tightness, and cracked dry skin.',
    url: 'https://bebodywise.com/product/10-urea-lotion-300ml',
    imageUrl: 'https://i.mscwlns.co/media/misc/pdp_rcl/10-urea-lotion-300ml/1%20%282%29_35woe0.jpg?tr=w-800,c-at_max',
    benefits: [
      'Deeply hydrates parched, flaky legs, elbows, and shins for up to 24 hours',
      'Softens thickened, rough dry patches without feeling sticky',
      'Rebuilds a compromised moisture barrier so tightness stops coming back'
    ],
    actives: [
      {
        name: '10% Urea',
        target: 'Flaky, Cracked Dry Skin',
        description: 'A powerhouse humectant and gentle keratolytic that pulls deep moisture in while softening stubborn dry scales.'
      },
      {
        name: '3% Mango & Kokum Seed Butters + Ceramide Support',
        target: 'Compromised Skin Barrier',
        description: 'Seals moisture gaps between skin cells to calm itchiness and restore supple comfort.'
      }
    ],
    routine: {
      am: 'Apply onto slightly damp skin within 3 minutes after showering to trap maximum hydration.',
      pm: 'Reapply generously on extra-dry areas like shins, knees, and elbows before bed.',
      tip: 'Use lukewarm (not hot) shower water—hot water strips natural lipids and worsens flakiness.'
    }
  },
  'body-lotion-lactic': {
    id: 'body-lotion-lactic',
    categoryLabel: 'Body Lotion',
    name: '5% Lactic Acid Body Lotion',
    tagline: 'Resurfacing daily body lotion engineered to smooth rough bumps, strawberry skin, and keratosis pilaris.',
    url: 'https://bebodywise.com/product/5-lactic-acid-body-lotion',
    imageUrl: 'https://i.mscwlns.co/media/misc/pdp_rcl/5-lactic-acid-body-lotion/IntroPage_ep3sog.jpg?tr=w-800,c-at_max',
    benefits: [
      'Gently dissolves keratin plugs causing bumpy "chicken skin" on upper arms and thighs',
      'Smooths strawberry-leg dots and prevents trapped hairs after shaving',
      'Hydrates while resurfacing so skin feels noticeably softer within weeks'
    ],
    actives: [
      {
        name: '5% Lactic Acid (AHA)',
        target: 'Rough Bumps & Strawberry Skin',
        description: 'An exfoliating alpha hydroxy acid that loosens hardened keratin plugs around hair follicles while drawing in moisture.'
      },
      {
        name: 'Niacinamide & Deep Emollients',
        target: 'Post-Bump Marks & Smoothness',
        description: 'Calms redness around hair follicles and keeps newly exfoliated skin soft and calm.'
      }
    ],
    routine: {
      am: 'If applying on exposed arms or legs during the day, follow with body sunscreen.',
      pm: 'Apply nightly on clean, dry bumpy zones (back of arms, thighs, calves) for uninterrupted smoothing.',
      tip: 'Skip physical loofahs or harsh scrubs—let the 5% Lactic Acid dissolve bumps gently without micro-tears.'
    }
  },
  'body-lotion-niacinamide': {
    id: 'body-lotion-niacinamide',
    categoryLabel: 'Body Lotion',
    name: '10% Niacinamide Brightening Body Lotion',
    tagline: 'Fast-absorbing brightening lotion that fades body tan, dark patches, and uneven tone for luminous skin.',
    url: 'https://bebodywise.com/product/niacinamide-body-lotion',
    imageUrl: 'https://i.mscwlns.co/media/misc/pdp_rcl/niacinamide-body-lotion/IntroPage_gmnyoo.jpg?tr=w-800,c-at_max',
    benefits: [
      'Targets sun tan lines, dullness, and uneven patches on arms, neck, and knees',
      'Strengthens skin radiance with high-strength 10% Niacinamide',
      'Lightweight, non-greasy finish ideal for humid weather and everyday wear'
    ],
    actives: [
      {
        name: '10% Niacinamide (Vitamin B3)',
        target: 'Dullness, Tan & Uneven Tone',
        description: 'Visibly evens out discolored body patches and boosts skin clarity without irritating normal skin.'
      },
      {
        name: 'Shea Butter & Vitamin E',
        target: 'Lightweight Daily Moisture',
        description: 'Nourishes skin smoothly with a clean, breathable feel that never sticks to clothes.'
      }
    ],
    routine: {
      am: 'Smooth evenly over arms, legs, and neck every morning after showering; pair with SPF if outdoors.',
      pm: 'Apply at night to support overnight barrier renewal and brighter, even-toned skin.',
      tip: 'Consistent daily use over 4–6 weeks delivers the clearest visible reduction in stubborn tan lines.'
    }
  },
  'body-wash-salicylic': {
    id: 'body-wash-salicylic',
    categoryLabel: 'Body Wash',
    name: '1% Salicylic Ceramide Body Wash',
    tagline: 'Balanced acne-clearing body cleanser that treats back and chest breakouts while protecting dry, sensitive skin.',
    url: 'https://bebodywise.com/product/salicylic-ceramide-bodywash',
    imageUrl: 'https://i.mscwlns.co/media/misc/pdp_rcl/salicylic-ceramide-bodywash/Hero%20%2817%29_e7ujss.jpg?tr=w-800,c-at_max',
    benefits: [
      'Clears bacne, chest pimples, and sweat-clogged pores gently',
      'Ceramide-enriched base prevents the dry, tight feeling typical of acne washes',
      'Calms sensitive, easily irritated body skin during daily showers'
    ],
    actives: [
      {
        name: '1% Salicylic Acid (BHA)',
        target: 'Back & Chest Breakouts',
        description: 'Unclogs sweat- and oil-congested pores across the upper back, shoulders, and chest.'
      },
      {
        name: 'Ceramides & Gentle Hydrators',
        target: 'Dry / Sensitive Barrier Protection',
        description: 'Replenishes skin lipids while cleansing so breakout-prone areas stay calm instead of flaking.'
      }
    ],
    routine: {
      am: 'Use in your post-workout or morning shower; leave lather on acne-prone back/chest areas for 1–2 minutes before rinsing.',
      pm: 'Ideal evening wash after sweaty commutes so pores stay clear overnight.',
      tip: 'Rinse hair conditioner BEFORE washing your back so heavy hair oils do not re-clog pores.'
    }
  },
  'body-wash-ahabha': {
    id: 'body-wash-ahabha',
    categoryLabel: 'Body Wash',
    name: '5% AHA BHA Exfoliating Body Wash',
    tagline: 'Dual-acid resurfacing shower gel that smooths rough texture, fades tan, and helps release ingrown hairs.',
    url: 'https://bebodywise.com/product/5-aha-bha-bodywash',
    imageUrl: 'https://i.mscwlns.co/media/misc/pdp_rcl/5-aha-bha-bodywash/Hero%20copy%202_bnhy07.png?tr=w-800,c-at_max',
    benefits: [
      'Sweeps away dead skin buildup responsible for rough patches and dull tan',
      'Helps prevent and release ingrown hairs on legs, arms, and bikini line',
      'De-congests body pores without scratchy physical scrub particles'
    ],
    actives: [
      {
        name: 'AHA (Glycolic & Lactic Acids) + BHA (Salicylic Acid) — 5% Total',
        target: 'Rough Texture, Tan & Ingrown Hairs',
        description: 'AHAs resurface dead surface cells and fade dull tan while BHA clears inside pores to free trapped hairs.'
      },
      {
        name: 'Soothing Humectants',
        target: 'Smooth Rinse-Off Finish',
        description: 'Keeps skin soft after exfoliation so texture feels noticeably sleeker right out of the shower.'
      }
    ],
    routine: {
      am: 'Lather onto damp skin in the shower, leave for 60 seconds on rough or ingrown-prone areas, then rinse thoroughly.',
      pm: 'Use 3–5 times weekly (or daily if tolerated) followed by a hydrating body lotion.',
      tip: 'Avoid using on freshly shaved skin the same day—wait 24 hours after shaving to prevent tingling.'
    }
  },
  'body-wash-niacinamide': {
    id: 'body-wash-niacinamide',
    categoryLabel: 'Body Wash',
    name: '5% Niacinamide Body Wash',
    tagline: 'Brightening, soap-free daily body cleanser that revives dull skin and promotes even, healthy glow.',
    url: 'https://bebodywise.com/product/5-niacinamide-body-wash',
    imageUrl: 'https://i.mscwlns.co/media/misc/pdp_rcl/5-niacinamide-body-wash/Hero%20%284%29_jtw2gy.png?tr=w-800,c-at_max',
    benefits: [
      'Gently cleanses everyday sweat and pollution without stripping moisture',
      'Helps brighten dull body skin and gradually even out mild discoloration',
      'Creamy lather leaves normal skin supple, fresh, and hydrated'
    ],
    actives: [
      {
        name: '5% Niacinamide (Vitamin B3)',
        target: 'Dullness & Uneven Tone',
        description: 'Supports brighter, smoother-looking skin tone and reinforces the natural moisture barrier.'
      },
      {
        name: 'Mild Non-Stripping Cleansers',
        target: 'Everyday Normal Skin Comfort',
        description: 'Maintains skin pH balance so you never get the tight, chalky feel of traditional bar soaps.'
      }
    ],
    routine: {
      am: 'Use daily in your morning shower for clean, bright, balanced skin all day.',
      pm: 'Pair with a daily body lotion at night to lock in smoothness and radiance.',
      tip: 'Great as your everyday wash when you want glow and comfort without strong exfoliating acids.'
    }
  },
  'underarm-4-rollon': {
    id: 'underarm-4-rollon',
    categoryLabel: 'Underarm Care',
    name: '4% AHA BHA Underarm Roll-On',
    tagline: 'Beginner-friendly gentle exfoliating roll-on that brightens mild underarm shadows and stops odor without stinging.',
    url: 'https://bebodywise.com/product/4-aha-bha-underarm-roll-on',
    imageUrl: 'https://i.mscwlns.co/media/misc/pdp_rcl/4-aha-bha-underarm-roll-on/AHA%20BHA%20UAR%20%282%29_eiyc2a.jpg?tr=w-800,c-at_max',
    benefits: [
      'Lower-strength 4% acid blend suited for sensitive skin and first-time active users',
      'Neutralizes odor-causing bacteria by gently balancing underarm pH',
      'Fades mild darkening cleanly with an aluminum-free, quick-dry roll-on'
    ],
    actives: [
      {
        name: '4% AHA + BHA Blend (Lactic, Mandelic & Salicylic)',
        target: 'Sensitive Underarms & Mild Darkness',
        description: 'Gently lifts pigmented dead skin cells and lowers skin pH so odor bacteria cannot thrive—without harsh irritation.'
      },
      {
        name: 'Soothing Botanicals & Licorice Support',
        target: 'Calm, Non-Stinging Comfort',
        description: 'Cushions delicate underarm folds prone to friction or post-shave redness.'
      }
    ],
    routine: {
      am: 'Roll a thin, even swipe onto clean, dry underarms after showering and let dry for 30 seconds before dressing.',
      pm: 'Optional if already applied in the morning; once daily is ideal for sensitive underarms.',
      tip: 'Wait at least 24 hours after shaving or waxing before applying any AHA/BHA roll-on.'
    }
  },
  'underarm-6-rollon': {
    id: 'underarm-6-rollon',
    categoryLabel: 'Underarm Care',
    name: '6% AHA BHA Underarm Roll-On',
    tagline: 'High-strength clarifying underarm roll-on engineered for stubborn darkness, persistent odor, and resilient skin.',
    url: 'https://bebodywise.com/product/6-aha-bha-underarm-roll-on',
    imageUrl: 'https://i.mscwlns.co/media/misc/pdp_rcl/6-aha-bha-underarm-roll-on/IntroPage%20copy%202_ac6g2c.jpg?tr=w-800,c-at_max',
    benefits: [
      'Concentrated 6% exfoliating strength targets long-standing dark underarm patches',
      'Delivers long-lasting odor protection without aluminum or baking soda',
      'Smooths bumpy, razor-darkened underarm texture over consistent daily use'
    ],
    actives: [
      {
        name: '6% AHA + BHA Complex',
        target: 'Stubborn Dark Underarms & Odor',
        description: 'Accelerates turnover of deeply pigmented surface cells while keeping pores clear and odor-free all day.'
      },
      {
        name: 'Brightening & Barrier-Calming Agents',
        target: 'Even Underarm Tone',
        description: 'Helps discourage friction-induced pigmentation so underarm skin looks clearer and smoother.'
      }
    ],
    routine: {
      am: 'Swipe once daily onto clean, completely dry underarms every morning; allow to dry before putting on fitted tops.',
      pm: 'Not needed twice daily unless restarting after a break—one morning swipe covers 24-hour odor control.',
      tip: 'Never apply immediately after waxing or shaving; pause 24 hours so high-strength acids never sting.'
    }
  },
  'hair-keto-shampoo': {
    id: 'hair-keto-shampoo',
    categoryLabel: 'Hair & Scalp Care',
    name: '1% Ketoconazole Dandruff Shampoo',
    tagline: 'Clinically proven antifungal scalp wash that clears sticky dandruff flakes, oil buildup, and scalp itch.',
    url: 'https://bebodywise.com/product/1-ketoconazole-dandruff-shampoo-250ml',
    imageUrl: 'https://i.mscwlns.co/media/misc/pdp_rcl/1-ketoconazole-dandruff-shampoo-250ml/1_Hero_7uyza9.jpg?tr=w-800,c-at_max',
    pairedProductId: 'hair-teatree-serum',
    benefits: [
      'Targets Malassezia fungus—the root cause of sticky, yellowish dandruff flakes',
      'Lifts excess scalp oil and relieves persistent itching from the first few washes',
      'Paired with Anti-Dandruff Tea Tree Serum to keep your scalp flake-free between washes'
    ],
    actives: [
      {
        name: '1% Ketoconazole',
        target: 'Root Cause of Sticky Dandruff',
        description: 'A dermatologist-trusted antifungal active that stops dandruff-causing yeast from multiplying on oily scalps.'
      },
      {
        name: 'Salicylic Acid & Tea Tree Support',
        target: 'Scalp Oil & Flake Removal',
        description: 'Loosens stubborn sticky flakes clinging to the scalp so they rinse away cleanly without scratching.'
      }
    ],
    routine: {
      am: 'Use 2–3 times per week on wet scalp: massage gently, leave on the scalp for 3–5 minutes, then rinse thoroughly.',
      pm: 'Follow on wash nights or between washes with a few drops of Anti-Dandruff Tea Tree Serum on the scalp.',
      tip: 'The 3–5 minute contact time is crucial—do not rinse immediately like a regular cosmetic shampoo.'
    }
  },
  'hair-teatree-serum': {
    id: 'hair-teatree-serum',
    categoryLabel: 'Paired Scalp Companion',
    name: 'Anti-Dandruff Tea Tree Serum',
    tagline: 'Leave-on soothing scalp serum with Tea Tree Oil that calms itchiness and prevents flakes from returning between washes.',
    url: 'https://bebodywise.com/product/anti-dandruff-serum',
    imageUrl: 'https://i.mscwlns.co/media/misc/pdp_rcl/anti-dandruff-serum/IntroPage_3meqvq.jpg?tr=w-800,c-at_max',
    benefits: [
      'Lightweight non-greasy leave-on formula keeps scalp balanced between wash days',
      'Tea Tree Oil soothes itching and discourages recurring fungal buildup'
    ],
    actives: [
      {
        name: 'Tea Tree Oil + Scalp Soothers',
        target: 'Between-Wash Flake & Itch Control',
        description: 'Purifies oily scalp follicles and calms irritation without weighing hair down.'
      }
    ],
    routine: {
      am: 'Apply directly to dry scalp sections if itching flares during the day.',
      pm: 'Apply a few drops along hair partings at night and massage gently—leave in overnight.',
      tip: 'Use consistently alongside 1% Ketoconazole Shampoo for complete dandruff defense.'
    }
  },
  'hair-keratin-shampoo': {
    id: 'hair-keratin-shampoo',
    categoryLabel: 'Hair & Scalp Care',
    name: 'Keratin Hair Fall Control Shampoo',
    tagline: 'Strengthening, sulfate-free cleanser that reinforces brittle strands and reduces breakage from heat and dryness.',
    url: 'https://bebodywise.com/product/hair-fall-control-shampoo',
    imageUrl: 'https://i.mscwlns.co/media/misc/pdp_rcl/hair-fall-control-shampoo/IntroPage_lh0mnp.png?tr=w-800,c-at_max',
    pairedProductId: 'hair-keratin-conditioner',
    benefits: [
      'Replenishes lost structural protein along dry, frizzy, or heat-damaged hair shafts',
      'Minimizes hair snapping and tangling while detangling wet hair',
      'Paired with Deep Moisturizing Conditioner to seal split ends and lock in sleekness'
    ],
    actives: [
      {
        name: 'Hydrolyzed Keratin Protein',
        target: 'Weak, Snapping Strands',
        description: 'Fills microscopic cracks along damaged hair cuticles to restore tensile strength and reduce breakage.'
      },
      {
        name: 'Argan Oil & Biotin Support',
        target: 'Dryness & Heat-Damaged Frizz',
        description: 'Softens coarse, heat-stressed lengths and boosts shine without heavy silicone buildup.'
      }
    ],
    routine: {
      am: 'Wash 2–3 times a week with lukewarm water, focusing lather on the scalp and letting suds glide through lengths.',
      pm: 'Follow every wash with Deep Moisturizing Conditioner on mid-lengths to ends for 2–3 minutes before rinsing.',
      tip: 'Pat hair dry with a soft T-shirt or microfiber towel instead of rubbing vigorously to cut breakage.'
    }
  },
  'hair-keratin-conditioner': {
    id: 'hair-keratin-conditioner',
    categoryLabel: 'Paired Strand Companion',
    name: 'Deep Moisturizing Conditioner',
    tagline: 'Rich keratin-infused conditioner that seals rough hair cuticles, tames frizz, and prevents combing breakage.',
    url: 'https://bebodywise.com/product/deep-moisturizing-conditioner',
    imageUrl: 'https://i.mscwlns.co/media/misc/pdp_rcl/deep-moisturizing-conditioner/IntroPage%20copy%20%282%29_iehyls.jpg?tr=w-800,c-at_max',
    benefits: [
      'Smooths raised hair cuticles caused by blow-dryers, straighteners, and coloring',
      'Delivers slip for effortless detangling so fewer strands snap on your brush'
    ],
    actives: [
      {
        name: 'Keratin + Shea & Argan Conditioning Complex',
        target: 'Frizzy, Heat-Damaged Lengths',
        description: 'Coats dry hair shafts in weightless moisture to reduce flyaways and seal split-prone ends.'
      }
    ],
    routine: {
      am: 'Apply after shampooing from mid-lengths down to ends (skip the scalp), wait 3 minutes, then rinse cool.',
      pm: 'Detangle gently with a wide-tooth comb while conditioner is in your hair.',
      tip: 'Always pair with Keratin Hair Fall Control Shampoo to protect lengths after cleansing.'
    }
  },
  'hair-rosemary-rollon': {
    id: 'hair-rosemary-rollon',
    categoryLabel: 'Hair & Scalp Care',
    name: 'Rosemary Hair Growth Serum Roll-On',
    tagline: 'Targeted water-based follicle serum with 3% Rosemary and 3% Redensyl to support thicker growth at thinning spots.',
    url: 'https://bebodywise.com/product/hair-growth-serum-roll-on',
    imageUrl: 'https://i.mscwlns.co/media/misc/pdp_rcl/hair-growth-serum-roll-on/hf_20260918_061755_bc5dc8e4-1231-4d67-bd10-64f1f576f850%20%283%29%20%281%29_evasok.png?tr=w-800,c-at_max',
    benefits: [
      'Precision roll-on applicator delivers actives straight to widening parts and receding hairlines',
      '3% Rosemary + 3% Redensyl reactivate dormant follicles and prolong the growth phase',
      'Non-greasy, oil-free water base absorbs fast with zero sticky residue on any scalp type'
    ],
    actives: [
      {
        name: '3% Rosemary + 3% Redensyl',
        target: 'Hair Thinning & Receding Hairline',
        description: 'Boosts scalp micro-circulation and signals resting hair follicles to re-enter the active growth cycle.'
      },
      {
        name: '2% Aminexil + 2% Anagain',
        target: 'Root Anchoring & Density',
        description: 'Helps prevent follicle stiffening around hair roots so strands stay anchored longer and look fuller.'
      }
    ],
    routine: {
      am: 'Can be rolled lightly onto thinning temples or crown on dry scalp—dries invisibly with no oily shine.',
      pm: 'Roll directly onto thinning areas and hair partings every night, massage for 60 seconds, and leave overnight.',
      tip: 'Hair growth cycles take patience—use daily for at least 12 weeks to see visible baby hairs and denser coverage.'
    }
  }
};

const QUESTIONS_BY_CATEGORY = {
  'face-wash': [
    {
      id: 'fw_afterwash',
      question: 'About 1 hour after washing your face with plain water, how does your skin feel?',
      helper: 'Think about a normal day without moisturizer or powder on.',
      options: [
        {
          id: 'tzone_oily',
          label: 'Oily along my nose and forehead, but normal or slightly dry on cheeks',
          subtext: 'Classic mixed zones—pores congest easily around the center',
          signTag: 'T-zone congestion with balanced cheeks',
          scores: { 'face-salicylic-wash': 3, 'face-oil-control-wash': 1 }
        },
        {
          id: 'all_shiny',
          label: 'Visibly shiny and greasy almost everywhere',
          subtext: 'Forehead, cheeks, and chin all build up oil quickly',
          signTag: 'All-over excess shine',
          scores: { 'face-oil-control-wash': 4, 'face-salicylic-wash': 1 }
        },
        {
          id: 'normal_congested',
          label: 'Comfortable overall, though pores still feel clogged in spots',
          subtext: 'Not overly greasy, just prone to bumps or blackheads',
          signTag: 'Clogged pores without heavy oiliness',
          scores: { 'face-salicylic-wash': 3 }
        }
      ]
    },
    {
      id: 'fw_mirror',
      question: 'When you look closely in the mirror, what bothers you the most?',
      helper: 'Pick the sign you notice most frequently.',
      options: [
        {
          id: 'blackheads',
          label: 'Blackheads, whiteheads, or bumpy clogged pores on my nose and chin',
          subtext: 'Stubborn congestion that sits inside pores',
          signTag: 'Blackheads & clogged pores',
          scores: { 'face-salicylic-wash': 4 }
        },
        {
          id: 'active_breakouts',
          label: 'Slick oiliness plus active red pimples that flare up quickly',
          subtext: 'Fresh breakouts paired with heavy surface shine',
          signTag: 'Active breakouts & slick oil',
          scores: { 'face-oil-control-wash': 4 }
        },
        {
          id: 'mixed_blemishes',
          label: 'Occasional pimples mixed with rough forehead texture',
          subtext: 'Small bumps and clogged T-zone pores',
          signTag: 'Occasional acne & T-zone bumps',
          scores: { 'face-salicylic-wash': 3, 'face-oil-control-wash': 1 }
        }
      ]
    },
    {
      id: 'fw_midday',
      question: 'By mid-afternoon, how does your skin usually look and feel?',
      helper: 'Picture yourself around 3 PM at work or college.',
      options: [
        {
          id: 'blotting_needed',
          label: 'Very shiny—I feel like blotting or washing my face again',
          subtext: 'Heavy midday grease across the face',
          signTag: 'Heavy midday shine',
          scores: { 'face-oil-control-wash': 4 }
        },
        {
          id: 'tzone_sheen',
          label: 'Slight shine on my nose/forehead while cheeks stay fine',
          subtext: 'Manageable oil centered on the T-zone',
          signTag: 'Mild T-zone sheen',
          scores: { 'face-salicylic-wash': 3, 'face-oil-control-wash': 1 }
        },
        {
          id: 'tight_if_harsh',
          label: 'Gets tight or dehydrated if my face wash is too strong',
          subtext: 'Needs pore-clearing without stripping moisture',
          signTag: 'Dehydration-prone around cheeks',
          scores: { 'face-salicylic-wash': 3 }
        }
      ]
    },
    {
      id: 'fw_texture_goal',
      question: 'What kind of finish do you want right after rinsing your cleanser?',
      helper: 'Your answer helps pick the gentlest effective format.',
      options: [
        {
          id: 'clean_balanced',
          label: 'Clean, clear pores without feeling tight or squeaky',
          subtext: 'Balanced comfort with steady blackhead control',
          signTag: 'Balanced pore-clearing finish',
          scores: { 'face-salicylic-wash': 3 }
        },
        {
          id: 'fresh_matte',
          label: 'Airy foam freshness that cuts excess grease right away',
          subtext: 'Crisp matte-clean feel for oily skin',
          signTag: 'Shine-cutting foaming cleanse',
          scores: { 'face-oil-control-wash': 3 }
        }
      ]
    }
  ],

  'face-cream': [
    {
      id: 'fc_goal',
      question: 'What is your main reason for looking for a face cream or treatment today?',
      helper: 'Choose what you want to tackle first.',
      options: [
        {
          id: 'fade_marks',
          label: 'Fading dark spots, stubborn sun tan, or old pimple marks',
          subtext: 'Patches or spots that linger long after breakouts heal',
          signTag: 'Dark spots & post-acne marks',
          scores: { 'face-pigmentation-cream': 4 }
        },
        {
          id: 'sun_shield',
          label: 'Daily sun protection that will not irritate or leave a white cast',
          subtext: 'Shielding skin outdoors while staying feather-light',
          signTag: 'Daily UV & sensitivity protection',
          scores: { 'face-spf50-sunscreen': 4 }
        },
        {
          id: 'prevent_tan',
          label: 'Stopping my skin from tanning, burning, or getting red in the sun',
          subtext: 'Skin darkens or flushes quickly after short sun exposure',
          signTag: 'Quick sun-darkening & sensitivity',
          scores: { 'face-spf50-sunscreen': 3, 'face-pigmentation-cream': 1 }
        }
      ]
    },
    {
      id: 'fc_spots',
      question: 'Look closely at your cheeks and forehead—how even does your skin tone look?',
      helper: 'Natural daylight works best for checking this.',
      options: [
        {
          id: 'brown_patches',
          label: 'I see distinct brown spots, patchy pigmentation, or dark acne scars',
          subtext: 'Uneven tone that stands out against surrounding skin',
          signTag: 'Visible patchy pigmentation',
          scores: { 'face-pigmentation-cream': 4 }
        },
        {
          id: 'mild_uneven',
          label: 'Mostly even, just looks slightly dull or red after sun exposure',
          subtext: 'Needs strong daily UV defense to stay clear',
          signTag: 'Sun-triggered redness & dullness',
          scores: { 'face-spf50-sunscreen': 3 }
        },
        {
          id: 'post_blemish',
          label: 'Dark marks remain every time a pimple heals',
          subtext: 'Post-inflammatory hyperpigmentation spots',
          signTag: 'Lingering post-blemish marks',
          scores: { 'face-pigmentation-cream': 3 }
        }
      ]
    },
    {
      id: 'fc_sensitivity',
      question: 'How does your face react to heat, sunlight, or new daytime creams?',
      helper: 'This checks how gentle your daily layer needs to be.',
      options: [
        {
          id: 'easily_irritated',
          label: 'Gets red, itchy, or greasy easily—heavy creams feel suffocating',
          subtext: 'Needs ultra-light, breathable sensitive-skin protection',
          signTag: 'Heat & texture sensitivity',
          scores: { 'face-spf50-sunscreen': 4 }
        },
        {
          id: 'tolerates_repair',
          label: 'Handles targeted night creams well without stinging',
          subtext: 'Ready for focused pigment-fading actives',
          signTag: 'Tolerates targeted repair creams',
          scores: { 'face-pigmentation-cream': 3 }
        },
        {
          id: 'occasional_sting',
          label: 'Sometimes stings with fragranced or thick sunscreens',
          subtext: 'Needs a weightless, zero-white-cast fluid',
          signTag: 'Sensitive to thick sunscreens',
          scores: { 'face-spf50-sunscreen': 3 }
        }
      ]
    },
    {
      id: 'fc_routine_slot',
      question: 'Which step is currently missing from your daily routine?',
      helper: 'Pick the slot you will realistically use every day.',
      options: [
        {
          id: 'pm_corrector',
          label: 'A targeted repair cream to fade marks while I sleep',
          subtext: 'Focused tone-correcting treatment',
          signTag: 'Missing targeted pigment step',
          scores: { 'face-pigmentation-cream': 3 }
        },
        {
          id: 'am_sunscreen',
          label: 'A comfortable SPF 50+ I will actually enjoy wearing every morning',
          subtext: 'Invisible daily UV shield',
          signTag: 'Missing comfortable daily SPF',
          scores: { 'face-spf50-sunscreen': 3 }
        }
      ]
    }
  ],

  'body-lotion': [
    {
      id: 'bl_post_shower',
      question: 'Right after towel-drying from a shower, how does your body skin feel?',
      helper: 'Focus on your arms, legs, and shins.',
      options: [
        {
          id: 'tight_flaky',
          label: 'Very tight, itchy, or cracked—needs rich relief immediately',
          subtext: 'Feels parched even in mild weather',
          signTag: 'Tight, parched post-shower skin',
          scores: { 'body-lotion-urea': 4 }
        },
        {
          id: 'bumpy_arms',
          label: 'Noticeably rough with tiny raised bumps on upper arms or thighs',
          subtext: 'Feels uneven or prickly when you run your hand over it',
          signTag: 'Tiny raised bumps on arms/thighs',
          scores: { 'body-lotion-lactic': 4 }
        },
        {
          id: 'normal_dull',
          label: 'Comfortable overall, just looks dull or unevenly tanned',
          subtext: 'No major flakiness, mainly uneven tone',
          signTag: 'Normal hydration with dull tone',
          scores: { 'body-lotion-niacinamide': 4 }
        }
      ]
    },
    {
      id: 'bl_touch',
      question: 'Run your palm over the back of your upper arms and calves. What do you feel?',
      helper: 'This is the easiest way to spot texture vs. barrier dryness.',
      options: [
        {
          id: 'strawberry_skin',
          label: 'Tiny dotted "strawberry skin" or chicken-skin bumps around pores',
          subtext: 'Commonly called keratosis pilaris on arms and legs',
          signTag: 'Strawberry skin / keratosis bumps',
          scores: { 'body-lotion-lactic': 4 }
        },
        {
          id: 'dry_scales',
          label: 'Dry white flakes, rough elbows/knees, or scaly shins',
          subtext: 'Skin barrier feels depleted and rough',
          signTag: 'Visible flakiness & dry patches',
          scores: { 'body-lotion-urea': 4 }
        },
        {
          id: 'smooth_tanned',
          label: 'Mostly smooth to touch, just darker in sun-exposed areas',
          subtext: 'Tan lines or dark patches on knees, elbows, or neck',
          signTag: 'Sun tan & uneven body tone',
          scores: { 'body-lotion-niacinamide': 4 }
        }
      ]
    },
    {
      id: 'bl_evening',
      question: 'By the end of the day, what do you notice most on your legs or arms?',
      helper: 'Check how your skin holds up hours after dressing.',
      options: [
        {
          id: 'ashy_itch',
          label: 'Ashy streaks, visible peeling flakes, or dry itching',
          subtext: 'Regular lotions wear off within a couple of hours',
          signTag: 'All-day ashiness & barrier dryness',
          scores: { 'body-lotion-urea': 3 }
        },
        {
          id: 'ingrown_dots',
          label: 'Dark dotted pores or stubborn rough texture even after moisturizing',
          subtext: 'Moisturizers alone do not smooth the bumps',
          signTag: 'Persistent bumpy texture',
          scores: { 'body-lotion-lactic': 3 }
        },
        {
          id: 'lack_glow',
          label: 'Looks lackluster or patchy compared to covered areas',
          subtext: 'Needs brightening support rather than heavy grease',
          signTag: 'Dullness on exposed skin',
          scores: { 'body-lotion-niacinamide': 3 }
        }
      ]
    },
    {
      id: 'bl_hair_removal',
      question: 'After shaving or waxing your legs, how does your skin behave?',
      helper: 'Helps determine if mild exfoliation will help.',
      options: [
        {
          id: 'strawberry_dots',
          label: 'I get dark follicle dots or rough trapped hairs easily',
          subtext: 'Skin needs gentle surface resurfacing',
          signTag: 'Post-shave follicle dots',
          scores: { 'body-lotion-lactic': 3 }
        },
        {
          id: 'extra_dry',
          label: 'Skin feels extra dry, tight, or irritated right away',
          subtext: 'Needs barrier-soothing hydration first',
          signTag: 'Post-shave dryness & barrier stress',
          scores: { 'body-lotion-urea': 3 }
        },
        {
          id: 'fine_tone',
          label: 'Feels smooth, just still shows dullness or old tan marks',
          subtext: 'Needs tone-evening care',
          signTag: 'Smooth skin with lingering tan',
          scores: { 'body-lotion-niacinamide': 3 }
        }
      ]
    },
    {
      id: 'bl_finish',
      question: 'What lotion feel works best for your daily routine?',
      helper: 'Last check so you will love using it every day.',
      options: [
        {
          id: 'rich_barrier',
          label: 'Deeply nourishing comfort that rescues cracked, dry skin',
          subtext: 'Rich barrier repair without heavy waxiness',
          signTag: 'Needs intensive barrier relief',
          scores: { 'body-lotion-urea': 2 }
        },
        {
          id: 'resurfacing_smooth',
          label: 'Silky smoothing lotion that visibly refines bumpy texture',
          subtext: 'Gentle acid resurfacing + hydration',
          signTag: 'Wants bump-smoothing resurfacing',
          scores: { 'body-lotion-lactic': 2 }
        },
        {
          id: 'light_bright',
          label: 'Feather-light, fast-absorbing glow for everyday wear',
          subtext: 'Brightens without any sticky residue',
          signTag: 'Prefers weightless brightening',
          scores: { 'body-lotion-niacinamide': 2 }
        }
      ]
    }
  ],

  'body-wash': [
    {
      id: 'bw_concern',
      question: 'What is happening on your body skin that made you look for a new body wash?',
      helper: 'Pick the closest match to what you see in the shower.',
      options: [
        {
          id: 'bacne_dry',
          label: 'Pimples on my back, shoulders, or chest—yet my skin also feels dry or sensitive',
          subtext: 'Needs acne care that will not strip or sting',
          signTag: 'Back/chest acne with dry sensitivity',
          scores: { 'body-wash-salicylic': 4 }
        },
        {
          id: 'rough_ingrown',
          label: 'Rough skin texture, stubborn tan, or ingrown hairs on arms and legs',
          subtext: 'Needs deeper smoothing exfoliation in the shower',
          signTag: 'Rough texture, tan & ingrown hairs',
          scores: { 'body-wash-ahabha': 4 }
        },
        {
          id: 'dull_normal',
          label: 'Skin feels mostly normal, just looks dull or lacks an even glow',
          subtext: 'Wants gentle daily brightening without harshness',
          signTag: 'Dullness on normal body skin',
          scores: { 'body-wash-niacinamide': 4 }
        }
      ]
    },
    {
      id: 'bw_after_soap',
      question: 'How does your skin react after using a regular bar soap or standard shower gel?',
      helper: 'Think about the feeling 10 minutes after drying off.',
      options: [
        {
          id: 'tight_stinging',
          label: 'Feels tight, dry, or itchy while breakouts still pop up',
          subtext: 'Harsh soaps strip the barrier and worsen sensitivity',
          signTag: 'Tightness after regular soap',
          scores: { 'body-wash-salicylic': 3 }
        },
        {
          id: 'still_bumpy',
          label: 'Feels clean, but dead skin and bumpy patches never really smooth out',
          subtext: 'Needs chemical exfoliation rather than plain soap',
          signTag: 'Buildup that soap cannot smooth',
          scores: { 'body-wash-ahabha': 3 }
        },
        {
          id: 'okay_dull',
          label: 'Feels fine, just wish my skin looked brighter and fresher',
          subtext: 'No major texture or acne complaints',
          signTag: 'Comfortable skin wanting radiance',
          scores: { 'body-wash-niacinamide': 3 }
        }
      ]
    },
    {
      id: 'bw_ingrowns',
      question: 'Do you notice ingrown hairs, dark pores, or rough patches on your legs and arms?',
      helper: 'Common after waxing, shaving, or friction from tight clothes.',
      options: [
        {
          id: 'yes_ingrown',
          label: 'Yes—trapped hairs, bumpy thighs, and uneven body tan are frequent',
          subtext: 'Dead skin traps hairs beneath the surface',
          signTag: 'Frequent ingrown hairs',
          scores: { 'body-wash-ahabha': 4 }
        },
        {
          id: 'mostly_acne',
          label: 'Mostly upper-back or chest bumps rather than leg ingrowns',
          subtext: 'Sweat and clogged pores around torso',
          signTag: 'Torso & shoulder breakouts',
          scores: { 'body-wash-salicylic': 3 }
        },
        {
          id: 'minimal_texture',
          label: 'Rarely—my skin is fairly smooth overall',
          subtext: 'Looking for everyday glow and mild barrier support',
          signTag: 'Smooth skin seeking glow',
          scores: { 'body-wash-niacinamide': 3 }
        }
      ]
    },
    {
      id: 'bw_sensitivity',
      question: 'How much exfoliation can your body skin comfortably handle?',
      helper: 'Helps match acid strength to your skin resilience.',
      options: [
        {
          id: 'barrier_care',
          label: 'My skin gets dry or irritated easily—keep it gentle and ceramide-rich',
          subtext: 'Treat breakouts gently while protecting moisture',
          signTag: 'Needs barrier-safe acne care',
          scores: { 'body-wash-salicylic': 3 }
        },
        {
          id: 'strong_exfoliation',
          label: 'My skin is resilient and ready for active smoothing acids',
          subtext: 'Comfortable with AHA + BHA exfoliation',
          signTag: 'Resilient skin for AHA/BHA',
          scores: { 'body-wash-ahabha': 3 }
        },
        {
          id: 'gentle_daily',
          label: 'Prefer zero tingling—just a brightening everyday cleanser',
          subtext: 'Daily vitamin-infused wash',
          signTag: 'Prefers mild daily brightening',
          scores: { 'body-wash-niacinamide': 3 }
        }
      ]
    }
  ],

  'underarm-care': [
    {
      id: 'ua_sensitivity',
      question: 'How does your underarm skin react to scented deodorants, shaving, or waxing?',
      helper: 'Underarm folds are thinner and more reactive than arm or leg skin.',
      options: [
        {
          id: 'very_sensitive',
          label: 'Stings, turns red, or gets itchy bumps quite easily',
          subtext: 'Needs a milder strength so brightening never burns',
          signTag: 'Sensitive, easily irritated underarms',
          scores: { 'underarm-4-rollon': 4 }
        },
        {
          id: 'moderately_resilient',
          label: 'Occasionally sensitive right after hair removal, otherwise fine',
          subtext: 'Handles gentle actives comfortably',
          signTag: 'Mild post-shave sensitivity',
          scores: { 'underarm-4-rollon': 2, 'underarm-6-rollon': 1 }
        },
        {
          id: 'resilient',
          label: 'Rarely irritated—my skin handles active products well',
          subtext: 'Ready for higher-strength brightening',
          signTag: 'Resilient underarm skin',
          scores: { 'underarm-6-rollon': 4 }
        }
      ]
    },
    {
      id: 'ua_darkness',
      question: 'How noticeable is darkening or uneven skin tone under your arms?',
      helper: 'Be honest about what you see in good lighting.',
      options: [
        {
          id: 'mild_shadow',
          label: 'Mild shadowing or slight dullness—mostly want odor control + prevention',
          subtext: 'Early or light discoloration',
          signTag: 'Mild underarm shadowing',
          scores: { 'underarm-4-rollon': 3 }
        },
        {
          id: 'stubborn_dark',
          label: 'Deep, stubborn dark patches that have been there for months or years',
          subtext: 'Needs stronger exfoliation to visibly lift pigment',
          signTag: 'Stubborn dark underarm patches',
          scores: { 'underarm-6-rollon': 4 }
        }
      ]
    },
    {
      id: 'ua_experience',
      question: 'Have you ever used an AHA/BHA underarm roll-on or exfoliating acid before?',
      helper: 'First-time users do best starting gentler.',
      options: [
        {
          id: 'first_timer',
          label: 'No, this is my first time trying an active acid roll-on',
          subtext: 'Starting gentle avoids rebound friction darkening',
          signTag: 'First-time active underarm user',
          scores: { 'underarm-4-rollon': 4 }
        },
        {
          id: 'experienced',
          label: 'Yes, I have used exfoliating roll-ons or acids before with zero issues',
          subtext: 'Skin is already acclimated to AHA/BHA',
          signTag: 'Experienced with AHA/BHA actives',
          scores: { 'underarm-6-rollon': 4 }
        }
      ]
    },
    {
      id: 'ua_odor',
      question: 'What is your biggest daily priority from an underarm roll-on?',
      helper: 'Both formulas fight odor by balancing pH—choose your ideal pace.',
      options: [
        {
          id: 'gentle_odor',
          label: 'All-day fresh odor control with slow, sting-free brightening',
          subtext: 'Comfort-first daily care',
          signTag: 'Priority: gentle odor & gradual tone',
          scores: { 'underarm-4-rollon': 3 }
        },
        {
          id: 'max_brighten',
          label: 'Stronger tone correction for stubborn darkness + long-lasting odor defense',
          subtext: 'Targeted 6% exfoliating action',
          signTag: 'Priority: stubborn darkness & odor',
          scores: { 'underarm-6-rollon': 3 }
        }
      ]
    }
  ],

  'hair-scalp': [
    {
      id: 'hs_scalp_feel',
      question: 'Two days after washing your hair, how does your scalp usually feel?',
      helper: 'Touch your roots near the crown and behind your ears.',
      options: [
        {
          id: 'oily_roots',
          label: 'Oily, greasy, or itchy at the roots',
          subtext: 'Oil builds up quickly and hair flattens near the scalp',
          signTag: 'Oily, itch-prone scalp',
          scores: { 'hair-keto-shampoo': 4, 'hair-rosemary-rollon': 1 }
        },
        {
          id: 'balanced_thinning',
          label: 'Fairly balanced—neither very oily nor flaky',
          subtext: 'Main worry is density or strand health rather than scalp grease',
          signTag: 'Balanced scalp',
          scores: { 'hair-rosemary-rollon': 3, 'hair-keratin-shampoo': 2 }
        },
        {
          id: 'dry_strands',
          label: 'Scalp feels okay, but hair lengths feel parched and rough',
          subtext: 'Dryness shows up mainly along the hair shaft',
          signTag: 'Dry, parched hair lengths',
          scores: { 'hair-keratin-shampoo': 4 }
        }
      ]
    },
    {
      id: 'hs_part_check',
      question: 'When you part your hair in bright light, what stands out most?',
      helper: 'Pick the closest visual clue.',
      options: [
        {
          id: 'sticky_flakes',
          label: 'Yellowish or sticky flakes clinging to the scalp surface',
          subtext: 'Flakes stay stuck rather than dusting off like dry powder',
          signTag: 'Sticky dandruff flakes',
          scores: { 'hair-keto-shampoo': 5 }
        },
        {
          id: 'thinning_part',
          label: 'A wider hair part, visible scalp, or receding hairline at temples',
          subtext: 'Noticeable thinning at the roots',
          signTag: 'Widening part / receding hairline',
          scores: { 'hair-rosemary-rollon': 5 }
        },
        {
          id: 'frizzy_dull',
          label: 'Clean scalp, but strands look frizzy, rough, and tangled',
          subtext: 'Flyaways and uneven texture down the lengths',
          signTag: 'Frizz & rough strand texture',
          scores: { 'hair-keratin-shampoo': 4 }
        }
      ]
    },
    {
      id: 'hs_comb',
      question: 'When you brush or run fingers through your hair, what happens most often?',
      helper: 'Look at the strands left on your brush or pillow.',
      options: [
        {
          id: 'snapping_breakage',
          label: 'Short, broken pieces snap off midway down the strand',
          subtext: 'Dry, weakened hair shaft breaking under tension',
          signTag: 'Mid-strand breakage & snapping',
          scores: { 'hair-keratin-shampoo': 4 }
        },
        {
          id: 'root_shedding',
          label: 'Full strands shed from the root and hair feels noticeably thinner overall',
          subtext: 'Reduced volume when tying hair back',
          signTag: 'Root thinning & reduced volume',
          scores: { 'hair-rosemary-rollon': 4 }
        },
        {
          id: 'itch_flakes',
          label: 'Scalp feels itchy and flakes appear on dark clothes',
          subtext: 'Discomfort centered on the scalp skin',
          signTag: 'Itchy scalp with flaking',
          scores: { 'hair-keto-shampoo': 4 }
        }
      ]
    },
    {
      id: 'hs_heat',
      question: 'How often do you use blow-dryers, straighteners, curlers, or hair color?',
      helper: 'Heat and chemical processing strip keratin from the hair fiber.',
      options: [
        {
          id: 'frequent_heat',
          label: 'Frequently—my ends feel dry, brittle, or heat-damaged',
          subtext: 'Hair loses moisture fast after washing',
          signTag: 'Heat & styling damage',
          scores: { 'hair-keratin-shampoo': 4 }
        },
        {
          id: 'rare_heat',
          label: 'Rarely or never—my focus is clearing scalp flakes',
          subtext: 'Concern is scalp health, not heat damage',
          signTag: 'Scalp-focused concern',
          scores: { 'hair-keto-shampoo': 2, 'hair-rosemary-rollon': 1 }
        },
        {
          id: 'occasional_thinning',
          label: 'Occasionally—I mostly want new hair growth at thinning spots',
          subtext: 'Looking for targeted follicle stimulation',
          signTag: 'Targeting follicle regrowth',
          scores: { 'hair-rosemary-rollon': 3 }
        }
      ]
    },
    {
      id: 'hs_goal',
      question: 'What single result would make you happiest 8 weeks from now?',
      helper: 'This locks in your primary Be Bodywise regimen.',
      options: [
        {
          id: 'goal_dandruff',
          label: 'A completely clean, itch-free scalp with zero sticky flakes',
          subtext: 'Medicated dandruff wash + soothing leave-on serum',
          signTag: 'Goal: flake-free calm scalp',
          scores: { 'hair-keto-shampoo': 4 }
        },
        {
          id: 'goal_strength',
          label: 'Smooth, frizz-free lengths with noticeably less breakage',
          subtext: 'Keratin strengthening wash + deep moisturizing conditioner',
          signTag: 'Goal: stronger, frizz-free hair',
          scores: { 'hair-keratin-shampoo': 4 }
        },
        {
          id: 'goal_growth',
          label: 'Fuller hairline and stronger regrowth at thinning patches',
          subtext: 'Targeted daily Rosemary + Redensyl roll-on',
          signTag: 'Goal: fuller hair density',
          scores: { 'hair-rosemary-rollon': 4 }
        }
      ]
    }
  ]
};

/**
 * Maps each product SKU to a crisp profile diagnosis tailored to the user's selected signs.
 */
const PROFILE_TEMPLATES = {
  'face-salicylic-wash': {
    profileTitle: 'Oily, Congestion & Blackhead-Prone Skin',
    summaryTemplate:
      'Your signs—especially {signs}—point to pores that trap excess sebum and dead skin cells beneath the surface, even if parts of your face feel balanced or mildly dehydrated.'
  },
  'face-oil-control-wash': {
    profileTitle: 'Excess-Oil & Active Breakout-Prone Skin',
    summaryTemplate:
      'Because you experience {signs}, your sebaceous glands stay overactive through the day, creating surface grease that fuels active breakouts.'
  },
  'face-pigmentation-cream': {
    profileTitle: 'Hyperpigmentation & Post-Acne Mark-Prone Skin',
    summaryTemplate:
      'Your answers highlight {signs}, indicating excess melanin clustering in spots after breakouts or sun exposure rather than uniform surface dullness.'
  },
  'face-spf50-sunscreen': {
    profileTitle: 'Sun-Reactive & Sensitive Skin',
    summaryTemplate:
      'With {signs}, your skin barrier reacts rapidly to UV rays and heavy textures, making lightweight daily broad-spectrum protection your highest-impact step.'
  },
  'body-lotion-urea': {
    profileTitle: 'Very Dry, Barrier-Compromised Body Skin',
    summaryTemplate:
      'Your signs—{signs}—show that your body skin is losing moisture faster than it can retain it, leaving a weakened lipid barrier that regular light lotions cannot fix.'
  },
  'body-lotion-lactic': {
    profileTitle: 'Keratosis-Prone ("Strawberry Skin") Body Skin',
    summaryTemplate:
      'Because you noticed {signs}, tiny keratin plugs are building up around your hair follicles—meaning your skin needs gentle chemical smoothing rather than physical scrubbing.'
  },
  'body-lotion-niacinamide': {
    profileTitle: 'Dull & Sun-Tanned Normal Body Skin',
    summaryTemplate:
      'Your answers point to {signs}: your moisture barrier is relatively intact, so your fastest improvement comes from daily brightening to even out accumulated tan and dullness.'
  },
  'body-wash-salicylic': {
    profileTitle: 'Body-Acne Prone yet Dry/Sensitive Skin',
    summaryTemplate:
      'Your signs ({signs}) show a tricky combination: pores on your back or chest clog easily while your surrounding skin barrier dries out or stings with harsh soaps.'
  },
  'body-wash-ahabha': {
    profileTitle: 'Resilient Skin with Rough Texture & Ingrowns',
    summaryTemplate:
      'Because you experience {signs}, surface dead skin cells are trapping hairs and dulling your tone—making a dual AHA/BHA wash ideal for smoother, clearer body skin.'
  },
  'body-wash-niacinamide': {
    profileTitle: 'Normal, Glow-Seeking Body Skin',
    summaryTemplate:
      'Your answers ({signs}) indicate balanced body skin without severe acne or flaking, so a vitamin-rich brightening cleanser will refresh tone while preserving comfort.'
  },
  'underarm-4-rollon': {
    profileTitle: 'Sensitive Underarm Skin (Active-Starter)',
    summaryTemplate:
      'Given {signs}, your underarm fold benefits most from a gentle 4% acid strength that neutralizes odor bacteria and brightens gradually without triggering friction redness.'
  },
  'underarm-6-rollon': {
    profileTitle: 'Resilient Underarms with Stubborn Pigmentation',
    summaryTemplate:
      'With {signs}, your underarms can comfortably tolerate a higher 6% AHA/BHA concentration to accelerate fade-out of deep dark patches while blocking all-day odor.'
  },
  'hair-keto-shampoo': {
    profileTitle: 'Oily, Sticky-Dandruff Prone Scalp',
    summaryTemplate:
      'Your signs—{signs}—indicate excess scalp oil feeding yeast overgrowth, which creates clinging flakes and itching that cosmetic shampoos only mask temporarily.'
  },
  'hair-keratin-shampoo': {
    profileTitle: 'Dry, Frizzy & Breakage-Prone Hair Lengths',
    summaryTemplate:
      'Because you flagged {signs}, your hair cuticles have lost protective protein and moisture along the shaft, causing snapping and frizz rather than root-level scalp flaking.'
  },
  'hair-rosemary-rollon': {
    profileTitle: 'Follicle-Thinning & Density-Loss Scalp',
    summaryTemplate:
      'Your signs ({signs}) point to weakened hair anchoring and resting follicles at thinning zones, where targeted daily scalp stimulation delivers the strongest results.'
  }
};

/**
 * Computes the winning SKU and builds the tailored Step 3 diagnosis payload.
 */
function matchProfileAndProduct(categoryId, selectedOptions) {
  const tally = {};
  const selectedSigns = [];

  selectedOptions.forEach((opt) => {
    if (!opt) return;
    if (opt.signTag) {
      selectedSigns.push(opt.signTag.toLowerCase());
    }
    if (opt.scores) {
      Object.entries(opt.scores).forEach(([productId, pts]) => {
        tally[productId] = (tally[productId] || 0) + pts;
      });
    }
  });

  // Sort candidate products by highest score
  const ranked = Object.entries(tally).sort((a, b) => b[1] - a[1]);
  const winningId = ranked.length > 0 ? ranked[0][0] : Object.keys(PRODUCTS)[0];
  const product = PRODUCTS[winningId];
  const pairedProduct = product.pairedProductId ? PRODUCTS[product.pairedProductId] : null;
  const profileTemplate = PROFILE_TEMPLATES[winningId];

  // Format top 3 distinct signs cleanly into natural English
  const uniqueSigns = [...new Set(selectedSigns)].slice(0, 3);
  let signsPhrase = 'your selected skin and scalp signs';
  if (uniqueSigns.length === 1) {
    signsPhrase = uniqueSigns[0];
  } else if (uniqueSigns.length === 2) {
    signsPhrase = `${uniqueSigns[0]} and ${uniqueSigns[1]}`;
  } else if (uniqueSigns.length >= 3) {
    signsPhrase = `${uniqueSigns[0]}, ${uniqueSigns[1]}, and ${uniqueSigns[2]}`;
  }

  const profileExplanation = profileTemplate.summaryTemplate.replace('{signs}', signsPhrase);

  return {
    categoryId,
    profileTitle: profileTemplate.profileTitle,
    profileExplanation,
    signPills: selectedOptions.map((o) => o.signTag).filter(Boolean).slice(0, 4),
    product,
    pairedProduct
  };
}
