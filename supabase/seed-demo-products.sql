-- Seed the demo catalogue after applying the demo inventory migration.
-- Existing rows and visibility are preserved.
insert into public.demo_products (id, name, brand, description, category, species, price, original_price, image_url, availability, deal_ends_at)
select id, name, brand, description, category, species, price, original_price, image_url, availability, deal_ends_at
from jsonb_populate_recordset(null::public.demo_products, $catalogue$
[
  {
    "id": "alpine-kibble",
    "name": "Alpine chicken kibble",
    "species": [
      "dog"
    ],
    "category": "food",
    "price": 24.9,
    "original_price": 29.9,
    "description": "A sample dry food listing with a 2 kg pack.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-food.webp",
    "deal_ends_at": "2027-01-31T22:59:59Z"
  },
  {
    "id": "training-bites",
    "name": "Soft training bites",
    "species": [
      "dog"
    ],
    "category": "food",
    "price": 6.5,
    "original_price": null,
    "description": "Pocket-sized reward bites in an illustrative resealable pouch.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-food.webp"
  },
  {
    "id": "tug-ring",
    "name": "Textured tug ring",
    "species": [
      "dog"
    ],
    "category": "play",
    "price": 9.9,
    "original_price": 13.9,
    "description": "A textured rubber ring for supervised tug and fetch.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-play.webp",
    "deal_ends_at": "2027-01-31T22:59:59Z"
  },
  {
    "id": "trail-harness",
    "name": "Trail walk harness",
    "species": [
      "dog"
    ],
    "category": "gear",
    "price": 26.9,
    "original_price": 34.9,
    "description": "An adjustable harness with a padded chest and two attachment points.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-gear.webp",
    "deal_ends_at": "2027-01-31T22:59:59Z"
  },
  {
    "id": "cloud-bed",
    "name": "Cloud bolster bed",
    "species": [
      "dog"
    ],
    "category": "home",
    "price": 39.9,
    "original_price": null,
    "description": "A round bolster bed with a removable cushion.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-home.webp"
  },
  {
    "id": "coat-wash",
    "name": "Gentle coat wash",
    "species": [
      "dog"
    ],
    "category": "care",
    "price": 11.5,
    "original_price": null,
    "description": "An illustrative wash and brush set for everyday coat care.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-care.webp"
  },
  {
    "id": "weekend-carrier",
    "name": "Weekend travel carrier",
    "species": [
      "dog"
    ],
    "category": "travel",
    "price": 42.9,
    "original_price": 49.9,
    "description": "A ventilated carrier with an easy-access front panel.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-travel.webp",
    "deal_ends_at": "2027-01-31T22:59:59Z"
  },
  {
    "id": "salmon-pate",
    "name": "Salmon wet food selection",
    "species": [
      "cat"
    ],
    "category": "food",
    "price": 8.9,
    "original_price": null,
    "description": "A sample multi-pack of salmon wet food.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-food.webp"
  },
  {
    "id": "pounce-toy",
    "name": "Pounce and roll toy",
    "species": [
      "cat"
    ],
    "category": "play",
    "price": 7.9,
    "original_price": null,
    "description": "A rolling enrichment toy for supervised play.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-play.webp"
  },
  {
    "id": "window-bed",
    "name": "Window perch bed",
    "species": [
      "cat"
    ],
    "category": "home",
    "price": 25.9,
    "original_price": 29.9,
    "description": "A padded resting spot for an indoor cat.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-home.webp",
    "deal_ends_at": "2027-01-31T22:59:59Z"
  },
  {
    "id": "litter-kit",
    "name": "Fresh litter care kit",
    "species": [
      "cat"
    ],
    "category": "care",
    "price": 14.9,
    "original_price": null,
    "description": "A sample litter-care set with scoop and mat.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-care.webp"
  },
  {
    "id": "city-carrier",
    "name": "City cat carrier",
    "species": [
      "cat"
    ],
    "category": "travel",
    "price": 34.9,
    "original_price": null,
    "description": "A hard-shell carrier with a secure door and ventilated sides.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-travel.webp"
  },
  {
    "id": "budgie-mix",
    "name": "Budgie seed mix",
    "species": [
      "bird"
    ],
    "category": "food",
    "price": 7.4,
    "original_price": null,
    "description": "An illustrative seed mix in a 500 g bag.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-food.webp"
  },
  {
    "id": "forage-toy",
    "name": "Foraging perch toy",
    "species": [
      "bird"
    ],
    "category": "play",
    "price": 10.9,
    "original_price": null,
    "description": "A hanging activity toy with places to hide small treats.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-play.webp"
  },
  {
    "id": "perch-set",
    "name": "Natural perch set",
    "species": [
      "bird"
    ],
    "category": "gear",
    "price": 12.9,
    "original_price": null,
    "description": "A set of perch shapes for a bird enclosure.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-gear.webp"
  },
  {
    "id": "bird-home",
    "name": "Indoor bird habitat",
    "species": [
      "bird"
    ],
    "category": "home",
    "price": 59.9,
    "original_price": null,
    "description": "An illustrative indoor cage with feeding stations.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-home.webp"
  },
  {
    "id": "tropical-flakes",
    "name": "Tropical fish flakes",
    "species": [
      "fish"
    ],
    "category": "food",
    "price": 5.9,
    "original_price": null,
    "description": "A sample dry food listing for community aquariums.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-food.webp"
  },
  {
    "id": "aquarium-filter",
    "name": "Compact aquarium filter",
    "species": [
      "fish"
    ],
    "category": "gear",
    "price": 19.9,
    "original_price": 24.9,
    "description": "A compact example of aquarium filtration equipment.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-gear.webp",
    "deal_ends_at": "2027-01-31T22:59:59Z"
  },
  {
    "id": "glass-aquarium",
    "name": "Glass aquarium starter tank",
    "species": [
      "fish"
    ],
    "category": "home",
    "price": 64.9,
    "original_price": null,
    "description": "A display example with a glass tank and a simple lid.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-home.webp"
  },
  {
    "id": "tank-care",
    "name": "Aquarium care kit",
    "species": [
      "fish"
    ],
    "category": "care",
    "price": 12.5,
    "original_price": null,
    "description": "An illustrative kit for routine aquarium maintenance.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-care.webp"
  },
  {
    "id": "meadow-hay",
    "name": "Meadow hay bundle",
    "species": [
      "exotic"
    ],
    "category": "food",
    "price": 8.9,
    "original_price": null,
    "description": "A sample hay listing for small-animal homes.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-food.webp"
  },
  {
    "id": "forage-tunnel",
    "name": "Small-pet forage tunnel",
    "species": [
      "exotic"
    ],
    "category": "play",
    "price": 9.5,
    "original_price": null,
    "description": "A tunnel for supervised exploration and enrichment.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-play.webp"
  },
  {
    "id": "burrow-bedding",
    "name": "Soft burrow bedding",
    "species": [
      "exotic"
    ],
    "category": "home",
    "price": 13.9,
    "original_price": null,
    "description": "An illustrative bedding pack for a small-animal enclosure.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-home.webp"
  },
  {
    "id": "rabbit-carrier",
    "name": "Small animal travel carrier",
    "species": [
      "exotic"
    ],
    "category": "travel",
    "price": 24.9,
    "original_price": null,
    "description": "A compact carrier with a ventilated upper shell.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-travel.webp"
  },
  {
    "id": "care-brush",
    "name": "Soft grooming brush",
    "species": [
      "exotic"
    ],
    "category": "care",
    "price": 7.9,
    "original_price": null,
    "description": "A small soft-bristle brush shown as demonstration inventory.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-care.webp"
  },
  {
    "id": "care-mat",
    "name": "Washable rest mat",
    "species": [
      "dog"
    ],
    "category": "wellness",
    "price": 18.9,
    "original_price": null,
    "description": "A washable padded mat for a quiet resting area.",
    "brand": "PetSquare Studio",
    "availability": "in_stock",
    "image_url": "/images/studio/product-home.webp"
  }
]
$catalogue$::jsonb)
on conflict (id) do nothing;

select count(*) as demo_products from public.demo_products;
