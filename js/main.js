// Basic utilities
function qs(selector, root = document) {
  return root.querySelector(selector);
}
function qsa(selector, root = document) {
  return Array.from(root.querySelectorAll(selector));
}

// Product data (men, women, youth 10+)
const products = [
  {
    "id": "M-001",
    "name": "Royal Pink Formal Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "XL",
      "40",
      "S",
      "L",
      "44",
      "42"
    ],
    "price": 2264,
    "originalPrice": 2760,
    "color": "Pink",
    "brand": "Heritage Weaves",
    "description": "A beautiful pink formal shirt from our Heritage Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=800&q=80&sig=4253&id=1"
  },
  {
    "id": "M-002",
    "name": "Exclusive Navy Silk Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "44",
      "38",
      "L",
      "40",
      "M",
      "42"
    ],
    "price": 800,
    "originalPrice": null,
    "color": "Navy",
    "brand": "Kanchi Loom",
    "description": "A beautiful navy silk shirt from our Kanchi Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80&sig=7114&id=2"
  },
  {
    "id": "M-003",
    "name": "Premium Coral Festive Kurta",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "S",
      "38",
      "XL"
    ],
    "price": 3065,
    "originalPrice": 4851,
    "color": "Coral",
    "brand": "Metro Threads",
    "description": "A beautiful coral festive kurta from our Metro Threads collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=800&q=80&sig=1085&id=3"
  },
  {
    "id": "M-004",
    "name": "Classic Yellow Cotton Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "XL",
      "38",
      "44",
      "40",
      "L"
    ],
    "price": 2391,
    "originalPrice": 4058,
    "color": "Yellow",
    "brand": "Traditional Weaves",
    "description": "A beautiful yellow cotton shirt from our Traditional Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80&sig=4904&id=4"
  },
  {
    "id": "M-005",
    "name": "Elegant Green Cotton Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "XL",
      "40",
      "M",
      "L",
      "S"
    ],
    "price": 1837,
    "originalPrice": null,
    "color": "Green",
    "brand": "Modern Ethnic",
    "description": "A beautiful green cotton shirt from our Modern Ethnic collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80&sig=9106&id=5"
  },
  {
    "id": "M-006",
    "name": "Festive Black Cotton Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "L",
      "40",
      "XL",
      "S",
      "M",
      "38",
      "42",
      "44"
    ],
    "price": 3077,
    "originalPrice": 4689,
    "color": "Black",
    "brand": "Sri Kalayan",
    "description": "A beautiful black cotton shirt from our Sri Kalayan collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?auto=format&fit=crop&w=800&q=80&sig=2732&id=6"
  },
  {
    "id": "M-007",
    "name": "Classic Red Festive Kurta",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "S",
      "42",
      "44",
      "38"
    ],
    "price": 4093,
    "originalPrice": null,
    "color": "Red",
    "brand": "Royal Silks",
    "description": "A beautiful red festive kurta from our Royal Silks collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1550246140-5119ae4790b8?auto=format&fit=crop&w=800&q=80&sig=9507&id=7"
  },
  {
    "id": "M-008",
    "name": "Festive Gold Formal Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "L",
      "42",
      "M",
      "S"
    ],
    "price": 4295,
    "originalPrice": 7824,
    "color": "Gold",
    "brand": "Baby Loom",
    "description": "A beautiful gold formal shirt from our Baby Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80&sig=5219&id=8"
  },
  {
    "id": "M-009",
    "name": "Exclusive Green Cotton Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "S",
      "42",
      "M"
    ],
    "price": 3108,
    "originalPrice": null,
    "color": "Green",
    "brand": "Metro Threads",
    "description": "A beautiful green cotton shirt from our Metro Threads collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80&sig=532&id=9"
  },
  {
    "id": "M-010",
    "name": "Classic Coral Casual Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "42",
      "40",
      "44",
      "38",
      "XL"
    ],
    "price": 3992,
    "originalPrice": 5647,
    "color": "Coral",
    "brand": "Modern Ethnic",
    "description": "A beautiful coral casual shirt from our Modern Ethnic collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1507679799987-c73774873658?auto=format&fit=crop&w=800&q=80&sig=8978&id=10"
  },
  {
    "id": "M-011",
    "name": "Royal Gold Casual Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "S",
      "42",
      "L"
    ],
    "price": 3975,
    "originalPrice": null,
    "color": "Gold",
    "brand": "Heritage Weaves",
    "description": "A beautiful gold casual shirt from our Heritage Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80&sig=710&id=11"
  },
  {
    "id": "M-012",
    "name": "Exclusive Black Casual Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "XL",
      "S",
      "M",
      "40",
      "44"
    ],
    "price": 4300,
    "originalPrice": null,
    "color": "Black",
    "brand": "Metro Threads",
    "description": "A beautiful black casual shirt from our Metro Threads collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=800&q=80&sig=4260&id=12"
  },
  {
    "id": "M-013",
    "name": "Festive Green Casual Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "M",
      "44"
    ],
    "price": 4191,
    "originalPrice": 6877,
    "color": "Green",
    "brand": "Sri Kalayan",
    "description": "A beautiful green casual shirt from our Sri Kalayan collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80&sig=7340&id=13"
  },
  {
    "id": "M-014",
    "name": "Elegant Coral Casual Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "42",
      "38",
      "S",
      "XL",
      "M"
    ],
    "price": 2296,
    "originalPrice": 3060,
    "color": "Coral",
    "brand": "Kanchi Loom",
    "description": "A beautiful coral casual shirt from our Kanchi Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=800&q=80&sig=1996&id=14"
  },
  {
    "id": "M-015",
    "name": "Exclusive Navy Cotton Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "40",
      "M",
      "42",
      "38",
      "S"
    ],
    "price": 1422,
    "originalPrice": 2261,
    "color": "Navy",
    "brand": "Baby Loom",
    "description": "A beautiful navy cotton shirt from our Baby Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80&sig=5426&id=15"
  },
  {
    "id": "M-016",
    "name": "Exclusive Maroon Formal Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "M",
      "S",
      "XL",
      "44"
    ],
    "price": 2620,
    "originalPrice": 4311,
    "color": "Maroon",
    "brand": "Baby Loom",
    "description": "A beautiful maroon formal shirt from our Baby Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80&sig=8672&id=16"
  },
  {
    "id": "M-017",
    "name": "Festive Beige Cotton Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "42",
      "L",
      "M",
      "S",
      "40",
      "44",
      "XL",
      "38"
    ],
    "price": 3512,
    "originalPrice": 6388,
    "color": "Beige",
    "brand": "Heritage Weaves",
    "description": "A beautiful beige cotton shirt from our Heritage Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?auto=format&fit=crop&w=800&q=80&sig=2732&id=17"
  },
  {
    "id": "M-018",
    "name": "Festive Navy Casual Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "40",
      "S",
      "44",
      "38",
      "M"
    ],
    "price": 2714,
    "originalPrice": null,
    "color": "Navy",
    "brand": "Heritage Weaves",
    "description": "A beautiful navy casual shirt from our Heritage Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1550246140-5119ae4790b8?auto=format&fit=crop&w=800&q=80&sig=3411&id=18"
  },
  {
    "id": "M-019",
    "name": "Premium Coral Festive Kurta",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "L",
      "S",
      "42",
      "XL",
      "44"
    ],
    "price": 1000,
    "originalPrice": null,
    "color": "Coral",
    "brand": "Sri Kalayan",
    "description": "A beautiful coral festive kurta from our Sri Kalayan collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80&sig=6329&id=19"
  },
  {
    "id": "M-020",
    "name": "Festive Navy Formal Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "38",
      "42",
      "S",
      "XL"
    ],
    "price": 3349,
    "originalPrice": 5166,
    "color": "Navy",
    "brand": "Royal Silks",
    "description": "A beautiful navy formal shirt from our Royal Silks collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80&sig=2657&id=20"
  },
  {
    "id": "M-021",
    "name": "Exclusive Pink Festive Kurta",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "L",
      "38",
      "40"
    ],
    "price": 2215,
    "originalPrice": 4243,
    "color": "Pink",
    "brand": "Kanchi Loom",
    "description": "A beautiful pink festive kurta from our Kanchi Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1507679799987-c73774873658?auto=format&fit=crop&w=800&q=80&sig=3986&id=21"
  },
  {
    "id": "M-022",
    "name": "Festive Gold Casual Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "42",
      "M",
      "38",
      "XL",
      "44",
      "L",
      "40"
    ],
    "price": 2924,
    "originalPrice": null,
    "color": "Gold",
    "brand": "Modern Ethnic",
    "description": "A beautiful gold casual shirt from our Modern Ethnic collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80&sig=8412&id=22"
  },
  {
    "id": "M-023",
    "name": "Elegant Blue Cotton Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "42",
      "44",
      "40",
      "L",
      "M",
      "XL",
      "38",
      "S"
    ],
    "price": 1443,
    "originalPrice": 2813,
    "color": "Blue",
    "brand": "Traditional Weaves",
    "description": "A beautiful blue cotton shirt from our Traditional Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=800&q=80&sig=5847&id=23"
  },
  {
    "id": "M-024",
    "name": "Premium Red Festive Kurta",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "XL",
      "M",
      "40",
      "44"
    ],
    "price": 1433,
    "originalPrice": null,
    "color": "Red",
    "brand": "Modern Ethnic",
    "description": "A beautiful red festive kurta from our Modern Ethnic collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80&sig=9665&id=24"
  },
  {
    "id": "M-025",
    "name": "Elegant Maroon Silk Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "L",
      "XL",
      "40",
      "38",
      "44",
      "42",
      "M"
    ],
    "price": 4374,
    "originalPrice": null,
    "color": "Maroon",
    "brand": "Sri Kalayan",
    "description": "A beautiful maroon silk shirt from our Sri Kalayan collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=800&q=80&sig=4188&id=25"
  },
  {
    "id": "M-026",
    "name": "Elegant Navy Cotton Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "40",
      "S",
      "44",
      "L",
      "42"
    ],
    "price": 1305,
    "originalPrice": 2240,
    "color": "Navy",
    "brand": "Traditional Weaves",
    "description": "A beautiful navy cotton shirt from our Traditional Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80&sig=3149&id=26"
  },
  {
    "id": "M-027",
    "name": "Exclusive Green Formal Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "XL",
      "42",
      "M",
      "40",
      "44",
      "L"
    ],
    "price": 2457,
    "originalPrice": 3879,
    "color": "Green",
    "brand": "Traditional Weaves",
    "description": "A beautiful green formal shirt from our Traditional Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80&sig=6622&id=27"
  },
  {
    "id": "M-028",
    "name": "Exclusive Maroon Cotton Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "S",
      "38",
      "44",
      "L",
      "XL",
      "40"
    ],
    "price": 4109,
    "originalPrice": null,
    "color": "Maroon",
    "brand": "Baby Loom",
    "description": "A beautiful maroon cotton shirt from our Baby Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?auto=format&fit=crop&w=800&q=80&sig=1472&id=28"
  },
  {
    "id": "M-029",
    "name": "Elegant Gold Formal Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "38",
      "44",
      "42",
      "M",
      "L"
    ],
    "price": 2047,
    "originalPrice": 2676,
    "color": "Gold",
    "brand": "Traditional Weaves",
    "description": "A beautiful gold formal shirt from our Traditional Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1550246140-5119ae4790b8?auto=format&fit=crop&w=800&q=80&sig=3609&id=29"
  },
  {
    "id": "M-030",
    "name": "Classic White Festive Kurta",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "M",
      "S"
    ],
    "price": 2938,
    "originalPrice": 4656,
    "color": "White",
    "brand": "Kanchi Loom",
    "description": "A beautiful white festive kurta from our Kanchi Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80&sig=2311&id=30"
  },
  {
    "id": "M-031",
    "name": "Elegant Navy Silk Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "S",
      "38",
      "XL",
      "M",
      "44",
      "40",
      "L",
      "42"
    ],
    "price": 2108,
    "originalPrice": 2987,
    "color": "Navy",
    "brand": "Metro Threads",
    "description": "A beautiful navy silk shirt from our Metro Threads collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80&sig=172&id=31"
  },
  {
    "id": "M-032",
    "name": "Premium Yellow Casual Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "S",
      "M"
    ],
    "price": 2132,
    "originalPrice": 3467,
    "color": "Yellow",
    "brand": "Kanchi Loom",
    "description": "A beautiful yellow casual shirt from our Kanchi Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1507679799987-c73774873658?auto=format&fit=crop&w=800&q=80&sig=6866&id=32"
  },
  {
    "id": "M-033",
    "name": "Classic Green Cotton Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "L",
      "42"
    ],
    "price": 3155,
    "originalPrice": 5765,
    "color": "Green",
    "brand": "Metro Threads",
    "description": "A beautiful green cotton shirt from our Metro Threads collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80&sig=4144&id=33"
  },
  {
    "id": "M-034",
    "name": "Elegant Beige Silk Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "XL",
      "42",
      "40",
      "44"
    ],
    "price": 829,
    "originalPrice": 1266,
    "color": "Beige",
    "brand": "Modern Ethnic",
    "description": "A beautiful beige silk shirt from our Modern Ethnic collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=800&q=80&sig=6121&id=34"
  },
  {
    "id": "M-035",
    "name": "Premium Blue Silk Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "M",
      "S",
      "38",
      "42",
      "L"
    ],
    "price": 2967,
    "originalPrice": 4800,
    "color": "Blue",
    "brand": "Metro Threads",
    "description": "A beautiful blue silk shirt from our Metro Threads collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80&sig=8633&id=35"
  },
  {
    "id": "M-036",
    "name": "Exclusive Gold Silk Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "42",
      "S"
    ],
    "price": 1720,
    "originalPrice": null,
    "color": "Gold",
    "brand": "Heritage Weaves",
    "description": "A beautiful gold silk shirt from our Heritage Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=800&q=80&sig=8624&id=36"
  },
  {
    "id": "M-037",
    "name": "Classic Red Casual Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "L",
      "42",
      "40",
      "M",
      "XL"
    ],
    "price": 2824,
    "originalPrice": 5491,
    "color": "Red",
    "brand": "Sri Kalayan",
    "description": "A beautiful red casual shirt from our Sri Kalayan collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80&sig=4063&id=37"
  },
  {
    "id": "M-038",
    "name": "Elegant White Cotton Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "M",
      "44",
      "S"
    ],
    "price": 1366,
    "originalPrice": 2684,
    "color": "White",
    "brand": "Royal Silks",
    "description": "A beautiful white cotton shirt from our Royal Silks collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80&sig=2155&id=38"
  },
  {
    "id": "M-039",
    "name": "Classic Lavender Cotton Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "S",
      "M",
      "XL",
      "42",
      "40",
      "44",
      "38"
    ],
    "price": 1281,
    "originalPrice": 2463,
    "color": "Lavender",
    "brand": "Heritage Weaves",
    "description": "A beautiful lavender cotton shirt from our Heritage Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?auto=format&fit=crop&w=800&q=80&sig=1261&id=39"
  },
  {
    "id": "M-040",
    "name": "Royal Pink Festive Kurta",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "38",
      "44",
      "42",
      "40",
      "L",
      "S"
    ],
    "price": 1344,
    "originalPrice": 1923,
    "color": "Pink",
    "brand": "Sri Kalayan",
    "description": "A beautiful pink festive kurta from our Sri Kalayan collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1550246140-5119ae4790b8?auto=format&fit=crop&w=800&q=80&sig=3995&id=40"
  },
  {
    "id": "M-041",
    "name": "Festive Beige Formal Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "M",
      "38"
    ],
    "price": 2356,
    "originalPrice": 3823,
    "color": "Beige",
    "brand": "Traditional Weaves",
    "description": "A beautiful beige formal shirt from our Traditional Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80&sig=586&id=41"
  },
  {
    "id": "M-042",
    "name": "Festive Gold Casual Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "38",
      "40",
      "L",
      "42",
      "44"
    ],
    "price": 1999,
    "originalPrice": 2767,
    "color": "Gold",
    "brand": "Traditional Weaves",
    "description": "A beautiful gold casual shirt from our Traditional Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80&sig=1672&id=42"
  },
  {
    "id": "M-043",
    "name": "Exclusive Lavender Casual Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "44",
      "42"
    ],
    "price": 3773,
    "originalPrice": 5521,
    "color": "Lavender",
    "brand": "Heritage Weaves",
    "description": "A beautiful lavender casual shirt from our Heritage Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1507679799987-c73774873658?auto=format&fit=crop&w=800&q=80&sig=292&id=43"
  },
  {
    "id": "M-044",
    "name": "Elegant Gold Silk Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "L",
      "S",
      "38",
      "42",
      "40",
      "XL",
      "44",
      "M"
    ],
    "price": 3727,
    "originalPrice": null,
    "color": "Gold",
    "brand": "Heritage Weaves",
    "description": "A beautiful gold silk shirt from our Heritage Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80&sig=3153&id=44"
  },
  {
    "id": "M-045",
    "name": "Exclusive Teal Casual Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "44",
      "S",
      "XL",
      "40",
      "42",
      "38"
    ],
    "price": 2810,
    "originalPrice": 5586,
    "color": "Teal",
    "brand": "Royal Silks",
    "description": "A beautiful teal casual shirt from our Royal Silks collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=800&q=80&sig=5402&id=45"
  },
  {
    "id": "M-046",
    "name": "Elegant White Cotton Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "XL",
      "44",
      "42",
      "M",
      "40",
      "L"
    ],
    "price": 2324,
    "originalPrice": null,
    "color": "White",
    "brand": "Royal Silks",
    "description": "A beautiful white cotton shirt from our Royal Silks collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80&sig=7750&id=46"
  },
  {
    "id": "M-047",
    "name": "Royal Navy Festive Kurta",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "L",
      "M"
    ],
    "price": 4479,
    "originalPrice": 5937,
    "color": "Navy",
    "brand": "Heritage Weaves",
    "description": "A beautiful navy festive kurta from our Heritage Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=800&q=80&sig=9856&id=47"
  },
  {
    "id": "M-048",
    "name": "Elegant White Formal Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "M",
      "40"
    ],
    "price": 2651,
    "originalPrice": null,
    "color": "White",
    "brand": "Traditional Weaves",
    "description": "A beautiful white formal shirt from our Traditional Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80&sig=1382&id=48"
  },
  {
    "id": "M-049",
    "name": "Classic Blue Casual Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "XL",
      "S",
      "M",
      "38",
      "L",
      "44",
      "40",
      "42"
    ],
    "price": 1217,
    "originalPrice": null,
    "color": "Blue",
    "brand": "Heritage Weaves",
    "description": "A beautiful blue casual shirt from our Heritage Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80&sig=4793&id=49"
  },
  {
    "id": "M-050",
    "name": "Premium Beige Silk Shirt",
    "category": "men",
    "audience": "Men Collection",
    "sizes": [
      "42",
      "44",
      "L",
      "M",
      "S",
      "XL",
      "38"
    ],
    "price": 1832,
    "originalPrice": 2789,
    "color": "Beige",
    "brand": "Kanchi Loom",
    "description": "A beautiful beige silk shirt from our Kanchi Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?auto=format&fit=crop&w=800&q=80&sig=4402&id=50"
  },
  {
    "id": "W-001",
    "name": "Exclusive Maroon Cotton Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "XL",
      "L",
      "S",
      "Free size",
      "M"
    ],
    "price": 11827,
    "originalPrice": null,
    "color": "Maroon",
    "brand": "Modern Ethnic",
    "description": "A beautiful maroon cotton saree from our Modern Ethnic collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "images/churidhar_set.png"
  },
  {
    "id": "W-002",
    "name": "Royal Pink Banarasi Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "price": 10466,
    "originalPrice": null,
    "color": "Pink",
    "brand": "Modern Ethnic",
    "description": "A beautiful pink banarasi saree from our Modern Ethnic collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "images/banarasi_saree.png"
  },
  {
    "id": "W-003",
    "name": "Royal White Cotton Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "Free size",
      "L",
      "S",
      "M"
    ],
    "price": 3430,
    "originalPrice": null,
    "color": "White",
    "brand": "Baby Loom",
    "description": "A beautiful white cotton saree from our Baby Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1610030469983-98e550d61947?auto=format&fit=crop&w=800&q=80&sig=6048&id=3"
  },
  {
    "id": "W-004",
    "name": "Festive Teal Designer Churidhar",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "M",
      "L",
      "Free size"
    ],
    "price": 7975,
    "originalPrice": 13251,
    "color": "Teal",
    "brand": "Kanchi Loom",
    "description": "A beautiful teal designer churidhar from our Kanchi Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1658428286950-d477bf274c3e?auto=format&fit=crop&w=800&q=80&sig=2249&id=4"
  },
  {
    "id": "W-005",
    "name": "Elegant Beige Banarasi Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "L",
      "Free size",
      "M",
      "S",
      "XL"
    ],
    "price": 6676,
    "originalPrice": null,
    "color": "Beige",
    "brand": "Baby Loom",
    "description": "A beautiful beige banarasi saree from our Baby Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1583391733959-b141ea22ac99?auto=format&fit=crop&w=800&q=80&sig=435&id=5"
  },
  {
    "id": "W-006",
    "name": "Classic Maroon Banarasi Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "Free size",
      "M",
      "XL",
      "L",
      "S"
    ],
    "price": 4222,
    "originalPrice": 7158,
    "color": "Maroon",
    "brand": "Modern Ethnic",
    "description": "A beautiful maroon banarasi saree from our Modern Ethnic collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80&sig=4602&id=6"
  },
  {
    "id": "W-007",
    "name": "Elegant Olive Cotton Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "S",
      "L",
      "M",
      "XL",
      "Free size"
    ],
    "price": 6503,
    "originalPrice": 12521,
    "color": "Olive",
    "brand": "Metro Threads",
    "description": "A beautiful olive cotton saree from our Metro Threads collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80&sig=1564&id=7"
  },
  {
    "id": "W-008",
    "name": "Premium White Banarasi Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "Free size",
      "M",
      "XL"
    ],
    "price": 2653,
    "originalPrice": null,
    "color": "White",
    "brand": "Modern Ethnic",
    "description": "A beautiful white banarasi saree from our Modern Ethnic collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1574169208507-84376144848b?auto=format&fit=crop&w=800&q=80&sig=3306&id=8"
  },
  {
    "id": "W-009",
    "name": "Classic Green Designer Churidhar",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "S",
      "XL"
    ],
    "price": 3568,
    "originalPrice": 5300,
    "color": "Green",
    "brand": "Kanchi Loom",
    "description": "A beautiful green designer churidhar from our Kanchi Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1589410312658-20689b278147?auto=format&fit=crop&w=800&q=80&sig=9594&id=9"
  },
  {
    "id": "W-010",
    "name": "Elegant Green Banarasi Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "XL",
      "Free size",
      "L",
      "M"
    ],
    "price": 3483,
    "originalPrice": null,
    "color": "Green",
    "brand": "Royal Silks",
    "description": "A beautiful green banarasi saree from our Royal Silks collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1631510340243-162973163351?auto=format&fit=crop&w=800&q=80&sig=4277&id=10"
  },
  {
    "id": "W-011",
    "name": "Exclusive Blue Banarasi Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "L",
      "S"
    ],
    "price": 6708,
    "originalPrice": null,
    "color": "Blue",
    "brand": "Traditional Weaves",
    "description": "A beautiful blue banarasi saree from our Traditional Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=800&q=80&sig=7215&id=11"
  },
  {
    "id": "W-012",
    "name": "Exclusive Beige Party Wear Kurti",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "Free size",
      "XL"
    ],
    "price": 6204,
    "originalPrice": 9615,
    "color": "Beige",
    "brand": "Royal Silks",
    "description": "A beautiful beige party wear kurti from our Royal Silks collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80&sig=8633&id=12"
  },
  {
    "id": "W-013",
    "name": "Exclusive Gold Banarasi Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "S",
      "Free size"
    ],
    "price": 7757,
    "originalPrice": null,
    "color": "Gold",
    "brand": "Sri Kalayan",
    "description": "A beautiful gold banarasi saree from our Sri Kalayan collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "images/kanchipuram_saree.png"
  },
  {
    "id": "W-014",
    "name": "Royal White Party Wear Kurti",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "L",
      "XL",
      "S",
      "Free size"
    ],
    "price": 9724,
    "originalPrice": 17383,
    "color": "White",
    "brand": "Baby Loom",
    "description": "A beautiful white party wear kurti from our Baby Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "images/churidhar_set.png"
  },
  {
    "id": "W-015",
    "name": "Elegant Olive Party Wear Kurti",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "XL",
      "L",
      "Free size"
    ],
    "price": 4945,
    "originalPrice": 8123,
    "color": "Olive",
    "brand": "Royal Silks",
    "description": "A beautiful olive party wear kurti from our Royal Silks collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "images/banarasi_saree.png"
  },
  {
    "id": "W-016",
    "name": "Festive White Cotton Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "Free size",
      "L",
      "M"
    ],
    "price": 11789,
    "originalPrice": 19831,
    "color": "White",
    "brand": "Kanchi Loom",
    "description": "A beautiful white cotton saree from our Kanchi Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1610030469983-98e550d61947?auto=format&fit=crop&w=800&q=80&sig=4774&id=16"
  },
  {
    "id": "W-017",
    "name": "Premium Beige Banarasi Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "XL",
      "Free size",
      "S"
    ],
    "price": 4466,
    "originalPrice": 6822,
    "color": "Beige",
    "brand": "Heritage Weaves",
    "description": "A beautiful beige banarasi saree from our Heritage Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1658428286950-d477bf274c3e?auto=format&fit=crop&w=800&q=80&sig=7024&id=17"
  },
  {
    "id": "W-018",
    "name": "Royal Maroon Banarasi Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "XL",
      "M"
    ],
    "price": 8786,
    "originalPrice": 14717,
    "color": "Maroon",
    "brand": "Metro Threads",
    "description": "A beautiful maroon banarasi saree from our Metro Threads collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1583391733959-b141ea22ac99?auto=format&fit=crop&w=800&q=80&sig=818&id=18"
  },
  {
    "id": "W-019",
    "name": "Festive Coral Designer Churidhar",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "XL",
      "S",
      "M"
    ],
    "price": 4241,
    "originalPrice": null,
    "color": "Coral",
    "brand": "Traditional Weaves",
    "description": "A beautiful coral designer churidhar from our Traditional Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80&sig=3801&id=19"
  },
  {
    "id": "W-020",
    "name": "Exclusive Green Cotton Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "XL",
      "M"
    ],
    "price": 8233,
    "originalPrice": 10197,
    "color": "Green",
    "brand": "Metro Threads",
    "description": "A beautiful green cotton saree from our Metro Threads collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80&sig=1250&id=20"
  },
  {
    "id": "W-021",
    "name": "Exclusive Navy Cotton Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "Free size",
      "M",
      "S",
      "L"
    ],
    "price": 6695,
    "originalPrice": 10755,
    "color": "Navy",
    "brand": "Heritage Weaves",
    "description": "A beautiful navy cotton saree from our Heritage Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1574169208507-84376144848b?auto=format&fit=crop&w=800&q=80&sig=4778&id=21"
  },
  {
    "id": "W-022",
    "name": "Premium Black Silk Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "Free size",
      "S"
    ],
    "price": 10362,
    "originalPrice": null,
    "color": "Black",
    "brand": "Sri Kalayan",
    "description": "A beautiful black silk saree from our Sri Kalayan collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1589410312658-20689b278147?auto=format&fit=crop&w=800&q=80&sig=8035&id=22"
  },
  {
    "id": "W-023",
    "name": "Royal Gold Designer Churidhar",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "S",
      "Free size",
      "M"
    ],
    "price": 8637,
    "originalPrice": null,
    "color": "Gold",
    "brand": "Baby Loom",
    "description": "A beautiful gold designer churidhar from our Baby Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1631510340243-162973163351?auto=format&fit=crop&w=800&q=80&sig=1768&id=23"
  },
  {
    "id": "W-024",
    "name": "Exclusive Lavender Cotton Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "L",
      "Free size",
      "XL",
      "S"
    ],
    "price": 10800,
    "originalPrice": 18569,
    "color": "Lavender",
    "brand": "Royal Silks",
    "description": "A beautiful lavender cotton saree from our Royal Silks collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=800&q=80&sig=8662&id=24"
  },
  {
    "id": "W-025",
    "name": "Premium Black Designer Churidhar",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "S",
      "M"
    ],
    "price": 5392,
    "originalPrice": null,
    "color": "Black",
    "brand": "Modern Ethnic",
    "description": "A beautiful black designer churidhar from our Modern Ethnic collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80&sig=6239&id=25"
  },
  {
    "id": "W-026",
    "name": "Festive White Silk Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "L",
      "Free size",
      "XL",
      "M",
      "S"
    ],
    "price": 11548,
    "originalPrice": null,
    "color": "White",
    "brand": "Sri Kalayan",
    "description": "A beautiful white silk saree from our Sri Kalayan collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "images/kanchipuram_saree.png"
  },
  {
    "id": "W-027",
    "name": "Festive Red Designer Churidhar",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "XL",
      "M"
    ],
    "price": 4933,
    "originalPrice": null,
    "color": "Red",
    "brand": "Traditional Weaves",
    "description": "A beautiful red designer churidhar from our Traditional Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "images/churidhar_set.png"
  },
  {
    "id": "W-028",
    "name": "Exclusive Gold Cotton Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "M",
      "L"
    ],
    "price": 6591,
    "originalPrice": null,
    "color": "Gold",
    "brand": "Kanchi Loom",
    "description": "A beautiful gold cotton saree from our Kanchi Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "images/banarasi_saree.png"
  },
  {
    "id": "W-029",
    "name": "Elegant Green Designer Churidhar",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "L",
      "M",
      "XL",
      "S",
      "Free size"
    ],
    "price": 8745,
    "originalPrice": null,
    "color": "Green",
    "brand": "Heritage Weaves",
    "description": "A beautiful green designer churidhar from our Heritage Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1610030469983-98e550d61947?auto=format&fit=crop&w=800&q=80&sig=4012&id=29"
  },
  {
    "id": "W-030",
    "name": "Classic White Designer Churidhar",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "XL",
      "M",
      "S",
      "Free size",
      "L"
    ],
    "price": 5288,
    "originalPrice": 6722,
    "color": "White",
    "brand": "Heritage Weaves",
    "description": "A beautiful white designer churidhar from our Heritage Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1658428286950-d477bf274c3e?auto=format&fit=crop&w=800&q=80&sig=5126&id=30"
  },
  {
    "id": "W-031",
    "name": "Premium Coral Silk Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "S",
      "XL",
      "L",
      "M"
    ],
    "price": 7310,
    "originalPrice": null,
    "color": "Coral",
    "brand": "Royal Silks",
    "description": "A beautiful coral silk saree from our Royal Silks collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1583391733959-b141ea22ac99?auto=format&fit=crop&w=800&q=80&sig=9540&id=31"
  },
  {
    "id": "W-032",
    "name": "Royal Green Designer Churidhar",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "S",
      "XL",
      "L",
      "Free size",
      "M"
    ],
    "price": 5478,
    "originalPrice": 8598,
    "color": "Green",
    "brand": "Heritage Weaves",
    "description": "A beautiful green designer churidhar from our Heritage Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80&sig=7224&id=32"
  },
  {
    "id": "W-033",
    "name": "Classic Coral Party Wear Kurti",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "L",
      "XL"
    ],
    "price": 9042,
    "originalPrice": 17703,
    "color": "Coral",
    "brand": "Traditional Weaves",
    "description": "A beautiful coral party wear kurti from our Traditional Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80&sig=9146&id=33"
  },
  {
    "id": "W-034",
    "name": "Classic Yellow Party Wear Kurti",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "Free size",
      "XL",
      "L"
    ],
    "price": 5374,
    "originalPrice": 6814,
    "color": "Yellow",
    "brand": "Sri Kalayan",
    "description": "A beautiful yellow party wear kurti from our Sri Kalayan collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1574169208507-84376144848b?auto=format&fit=crop&w=800&q=80&sig=1896&id=34"
  },
  {
    "id": "W-035",
    "name": "Festive Yellow Designer Churidhar",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "L",
      "M"
    ],
    "price": 3553,
    "originalPrice": 4313,
    "color": "Yellow",
    "brand": "Metro Threads",
    "description": "A beautiful yellow designer churidhar from our Metro Threads collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1589410312658-20689b278147?auto=format&fit=crop&w=800&q=80&sig=5433&id=35"
  },
  {
    "id": "W-036",
    "name": "Festive Teal Party Wear Kurti",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "M",
      "Free size",
      "L",
      "S",
      "XL"
    ],
    "price": 7115,
    "originalPrice": 10661,
    "color": "Teal",
    "brand": "Kanchi Loom",
    "description": "A beautiful teal party wear kurti from our Kanchi Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1631510340243-162973163351?auto=format&fit=crop&w=800&q=80&sig=2675&id=36"
  },
  {
    "id": "W-037",
    "name": "Royal Gold Designer Churidhar",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "L",
      "S",
      "XL",
      "Free size",
      "M"
    ],
    "price": 3429,
    "originalPrice": 6081,
    "color": "Gold",
    "brand": "Traditional Weaves",
    "description": "A beautiful gold designer churidhar from our Traditional Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=800&q=80&sig=8737&id=37"
  },
  {
    "id": "W-038",
    "name": "Premium Black Designer Churidhar",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "L",
      "M",
      "Free size",
      "S"
    ],
    "price": 5540,
    "originalPrice": 8835,
    "color": "Black",
    "brand": "Heritage Weaves",
    "description": "A beautiful black designer churidhar from our Heritage Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80&sig=4828&id=38"
  },
  {
    "id": "W-039",
    "name": "Premium Black Cotton Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "L",
      "Free size",
      "M",
      "XL"
    ],
    "price": 2749,
    "originalPrice": 4337,
    "color": "Black",
    "brand": "Royal Silks",
    "description": "A beautiful black cotton saree from our Royal Silks collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "images/kanchipuram_saree.png"
  },
  {
    "id": "W-040",
    "name": "Festive Green Cotton Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "XL",
      "Free size",
      "S",
      "M"
    ],
    "price": 3288,
    "originalPrice": 6422,
    "color": "Green",
    "brand": "Traditional Weaves",
    "description": "A beautiful green cotton saree from our Traditional Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "images/churidhar_set.png"
  },
  {
    "id": "W-041",
    "name": "Festive Pink Party Wear Kurti",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "XL",
      "M",
      "S",
      "L",
      "Free size"
    ],
    "price": 10828,
    "originalPrice": 21512,
    "color": "Pink",
    "brand": "Sri Kalayan",
    "description": "A beautiful pink party wear kurti from our Sri Kalayan collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "images/banarasi_saree.png"
  },
  {
    "id": "W-042",
    "name": "Exclusive Green Party Wear Kurti",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "S",
      "M",
      "Free size"
    ],
    "price": 6421,
    "originalPrice": 12079,
    "color": "Green",
    "brand": "Heritage Weaves",
    "description": "A beautiful green party wear kurti from our Heritage Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1610030469983-98e550d61947?auto=format&fit=crop&w=800&q=80&sig=1635&id=42"
  },
  {
    "id": "W-043",
    "name": "Exclusive Coral Cotton Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "M",
      "L",
      "XL",
      "Free size",
      "S"
    ],
    "price": 2873,
    "originalPrice": 4776,
    "color": "Coral",
    "brand": "Heritage Weaves",
    "description": "A beautiful coral cotton saree from our Heritage Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1658428286950-d477bf274c3e?auto=format&fit=crop&w=800&q=80&sig=3181&id=43"
  },
  {
    "id": "W-044",
    "name": "Premium Coral Silk Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "S",
      "L",
      "M"
    ],
    "price": 3349,
    "originalPrice": 4809,
    "color": "Coral",
    "brand": "Baby Loom",
    "description": "A beautiful coral silk saree from our Baby Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1583391733959-b141ea22ac99?auto=format&fit=crop&w=800&q=80&sig=8621&id=44"
  },
  {
    "id": "W-045",
    "name": "Classic Gold Designer Churidhar",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "S",
      "M",
      "XL"
    ],
    "price": 10397,
    "originalPrice": 20719,
    "color": "Gold",
    "brand": "Traditional Weaves",
    "description": "A beautiful gold designer churidhar from our Traditional Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80&sig=1849&id=45"
  },
  {
    "id": "W-046",
    "name": "Exclusive Blue Party Wear Kurti",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "Free size",
      "S",
      "XL",
      "M",
      "L"
    ],
    "price": 9210,
    "originalPrice": 18195,
    "color": "Blue",
    "brand": "Royal Silks",
    "description": "A beautiful blue party wear kurti from our Royal Silks collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80&sig=4194&id=46"
  },
  {
    "id": "W-047",
    "name": "Royal Navy Banarasi Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "XL",
      "M",
      "S"
    ],
    "price": 3212,
    "originalPrice": null,
    "color": "Navy",
    "brand": "Traditional Weaves",
    "description": "A beautiful navy banarasi saree from our Traditional Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1574169208507-84376144848b?auto=format&fit=crop&w=800&q=80&sig=2432&id=47"
  },
  {
    "id": "W-048",
    "name": "Festive White Silk Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "S",
      "XL",
      "L",
      "Free size",
      "M"
    ],
    "price": 6176,
    "originalPrice": null,
    "color": "White",
    "brand": "Modern Ethnic",
    "description": "A beautiful white silk saree from our Modern Ethnic collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1589410312658-20689b278147?auto=format&fit=crop&w=800&q=80&sig=6761&id=48"
  },
  {
    "id": "W-049",
    "name": "Premium Gold Banarasi Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "M",
      "L",
      "XL",
      "Free size"
    ],
    "price": 8118,
    "originalPrice": null,
    "color": "Gold",
    "brand": "Royal Silks",
    "description": "A beautiful gold banarasi saree from our Royal Silks collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1631510340243-162973163351?auto=format&fit=crop&w=800&q=80&sig=3787&id=49"
  },
  {
    "id": "W-050",
    "name": "Royal Red Cotton Saree",
    "category": "women",
    "audience": "Women Collection",
    "sizes": [
      "L",
      "Free size",
      "S",
      "XL",
      "M"
    ],
    "price": 11191,
    "originalPrice": 18481,
    "color": "Red",
    "brand": "Traditional Weaves",
    "description": "A beautiful red cotton saree from our Traditional Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=800&q=80&sig=384&id=50"
  },
  {
    "id": "K-001",
    "name": "Festive Black Cotton Dress",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "6",
      "10"
    ],
    "price": 826,
    "originalPrice": null,
    "color": "Black",
    "brand": "Traditional Weaves",
    "description": "A beautiful black cotton dress from our Traditional Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1622519407650-3cb98286f2b4?auto=format&fit=crop&w=800&q=80&sig=218&id=1"
  },
  {
    "id": "K-002",
    "name": "Classic White Festive Shirt",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "12",
      "10"
    ],
    "price": 2437,
    "originalPrice": 3612,
    "color": "White",
    "brand": "Sri Kalayan",
    "description": "A beautiful white festive shirt from our Sri Kalayan collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80&sig=4278&id=2"
  },
  {
    "id": "K-003",
    "name": "Premium Beige Party Frock",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "10",
      "12",
      "14"
    ],
    "price": 1566,
    "originalPrice": null,
    "color": "Beige",
    "brand": "Royal Silks",
    "description": "A beautiful beige party frock from our Royal Silks collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80&sig=7157&id=3"
  },
  {
    "id": "K-004",
    "name": "Exclusive Green Cotton Dress",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "10",
      "8",
      "6",
      "12",
      "14"
    ],
    "price": 2261,
    "originalPrice": null,
    "color": "Green",
    "brand": "Modern Ethnic",
    "description": "A beautiful green cotton dress from our Modern Ethnic collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1503919919749-646dd4100c67?auto=format&fit=crop&w=800&q=80&sig=6359&id=4"
  },
  {
    "id": "K-005",
    "name": "Elegant Red Party Frock",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "14",
      "6",
      "12"
    ],
    "price": 3025,
    "originalPrice": null,
    "color": "Red",
    "brand": "Modern Ethnic",
    "description": "A beautiful red party frock from our Modern Ethnic collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&w=800&q=80&sig=3829&id=5"
  },
  {
    "id": "K-006",
    "name": "Elegant Maroon Silk Lehenga",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "8",
      "14",
      "6",
      "10"
    ],
    "price": 1407,
    "originalPrice": null,
    "color": "Maroon",
    "brand": "Kanchi Loom",
    "description": "A beautiful maroon silk lehenga from our Kanchi Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80&sig=9413&id=6"
  },
  {
    "id": "K-007",
    "name": "Royal Coral Cotton Dress",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "6",
      "8",
      "10"
    ],
    "price": 3015,
    "originalPrice": 4091,
    "color": "Coral",
    "brand": "Kanchi Loom",
    "description": "A beautiful coral cotton dress from our Kanchi Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1533512900330-974230193853?auto=format&fit=crop&w=800&q=80&sig=6747&id=7"
  },
  {
    "id": "K-008",
    "name": "Festive Navy Silk Lehenga",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "8",
      "10",
      "14"
    ],
    "price": 2236,
    "originalPrice": 2823,
    "color": "Navy",
    "brand": "Metro Threads",
    "description": "A beautiful navy silk lehenga from our Metro Threads collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1524332902998-f2b740e53a29?auto=format&fit=crop&w=800&q=80&sig=170&id=8"
  },
  {
    "id": "K-009",
    "name": "Premium Beige Silk Lehenga",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "6",
      "14"
    ],
    "price": 2634,
    "originalPrice": 4681,
    "color": "Beige",
    "brand": "Heritage Weaves",
    "description": "A beautiful beige silk lehenga from our Heritage Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1514090458221-65bb69cf63e9?auto=format&fit=crop&w=800&q=80&sig=2457&id=9"
  },
  {
    "id": "K-010",
    "name": "Classic Pink Party Frock",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "10",
      "6"
    ],
    "price": 2029,
    "originalPrice": null,
    "color": "Pink",
    "brand": "Baby Loom",
    "description": "A beautiful pink party frock from our Baby Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1621008638925-5c1cfab4988f?auto=format&fit=crop&w=800&q=80&sig=9625&id=10"
  },
  {
    "id": "K-011",
    "name": "Premium Olive Casual Frock",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "8",
      "10",
      "6"
    ],
    "price": 1948,
    "originalPrice": 3228,
    "color": "Olive",
    "brand": "Metro Threads",
    "description": "A beautiful olive casual frock from our Metro Threads collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1622519407650-3cb98286f2b4?auto=format&fit=crop&w=800&q=80&sig=6748&id=11"
  },
  {
    "id": "K-012",
    "name": "Premium Maroon Silk Lehenga",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "12",
      "8",
      "14",
      "6",
      "10"
    ],
    "price": 1181,
    "originalPrice": 1968,
    "color": "Maroon",
    "brand": "Royal Silks",
    "description": "A beautiful maroon silk lehenga from our Royal Silks collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80&sig=3166&id=12"
  },
  {
    "id": "K-013",
    "name": "Royal Olive Party Frock",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "6",
      "8"
    ],
    "price": 1656,
    "originalPrice": null,
    "color": "Olive",
    "brand": "Baby Loom",
    "description": "A beautiful olive party frock from our Baby Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80&sig=6436&id=13"
  },
  {
    "id": "K-014",
    "name": "Classic Gold Festive Shirt",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "12",
      "10"
    ],
    "price": 2699,
    "originalPrice": 3996,
    "color": "Gold",
    "brand": "Sri Kalayan",
    "description": "A beautiful gold festive shirt from our Sri Kalayan collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1503919919749-646dd4100c67?auto=format&fit=crop&w=800&q=80&sig=6608&id=14"
  },
  {
    "id": "K-015",
    "name": "Elegant Lavender Silk Lehenga",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "14",
      "6"
    ],
    "price": 650,
    "originalPrice": null,
    "color": "Lavender",
    "brand": "Metro Threads",
    "description": "A beautiful lavender silk lehenga from our Metro Threads collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&w=800&q=80&sig=6032&id=15"
  },
  {
    "id": "K-016",
    "name": "Classic Gold Silk Lehenga",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "6",
      "10",
      "14",
      "12"
    ],
    "price": 2419,
    "originalPrice": 4085,
    "color": "Gold",
    "brand": "Metro Threads",
    "description": "A beautiful gold silk lehenga from our Metro Threads collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80&sig=8997&id=16"
  },
  {
    "id": "K-017",
    "name": "Festive Olive Festive Shirt",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "6",
      "14",
      "8"
    ],
    "price": 1249,
    "originalPrice": null,
    "color": "Olive",
    "brand": "Traditional Weaves",
    "description": "A beautiful olive festive shirt from our Traditional Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1533512900330-974230193853?auto=format&fit=crop&w=800&q=80&sig=6153&id=17"
  },
  {
    "id": "K-018",
    "name": "Festive Blue Party Frock",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "10",
      "12",
      "6",
      "8"
    ],
    "price": 2176,
    "originalPrice": null,
    "color": "Blue",
    "brand": "Royal Silks",
    "description": "A beautiful blue party frock from our Royal Silks collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1524332902998-f2b740e53a29?auto=format&fit=crop&w=800&q=80&sig=1583&id=18"
  },
  {
    "id": "K-019",
    "name": "Royal White Casual Frock",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "6",
      "10",
      "8"
    ],
    "price": 2425,
    "originalPrice": 4108,
    "color": "White",
    "brand": "Royal Silks",
    "description": "A beautiful white casual frock from our Royal Silks collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1514090458221-65bb69cf63e9?auto=format&fit=crop&w=800&q=80&sig=3371&id=19"
  },
  {
    "id": "K-020",
    "name": "Classic Beige Festive Shirt",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "6",
      "14",
      "8"
    ],
    "price": 1083,
    "originalPrice": 1820,
    "color": "Beige",
    "brand": "Heritage Weaves",
    "description": "A beautiful beige festive shirt from our Heritage Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1621008638925-5c1cfab4988f?auto=format&fit=crop&w=800&q=80&sig=9811&id=20"
  },
  {
    "id": "K-021",
    "name": "Exclusive Black Casual Frock",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "12",
      "8",
      "14",
      "10"
    ],
    "price": 651,
    "originalPrice": 1199,
    "color": "Black",
    "brand": "Modern Ethnic",
    "description": "A beautiful black casual frock from our Modern Ethnic collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1622519407650-3cb98286f2b4?auto=format&fit=crop&w=800&q=80&sig=9821&id=21"
  },
  {
    "id": "K-022",
    "name": "Royal Coral Casual Frock",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "10",
      "6",
      "12",
      "8",
      "14"
    ],
    "price": 1364,
    "originalPrice": 1731,
    "color": "Coral",
    "brand": "Sri Kalayan",
    "description": "A beautiful coral casual frock from our Sri Kalayan collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80&sig=102&id=22"
  },
  {
    "id": "K-023",
    "name": "Royal Lavender Festive Shirt",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "6",
      "10"
    ],
    "price": 1114,
    "originalPrice": 2067,
    "color": "Lavender",
    "brand": "Heritage Weaves",
    "description": "A beautiful lavender festive shirt from our Heritage Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80&sig=1803&id=23"
  },
  {
    "id": "K-024",
    "name": "Elegant Olive Party Frock",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "8",
      "12",
      "14"
    ],
    "price": 1262,
    "originalPrice": null,
    "color": "Olive",
    "brand": "Kanchi Loom",
    "description": "A beautiful olive party frock from our Kanchi Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1503919919749-646dd4100c67?auto=format&fit=crop&w=800&q=80&sig=9293&id=24"
  },
  {
    "id": "K-025",
    "name": "Exclusive Pink Party Frock",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "12",
      "14",
      "8",
      "10",
      "6"
    ],
    "price": 1722,
    "originalPrice": null,
    "color": "Pink",
    "brand": "Metro Threads",
    "description": "A beautiful pink party frock from our Metro Threads collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&w=800&q=80&sig=1760&id=25"
  },
  {
    "id": "K-026",
    "name": "Festive Yellow Party Frock",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "6",
      "12",
      "14",
      "8"
    ],
    "price": 2659,
    "originalPrice": 3999,
    "color": "Yellow",
    "brand": "Kanchi Loom",
    "description": "A beautiful yellow party frock from our Kanchi Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80&sig=5661&id=26"
  },
  {
    "id": "K-027",
    "name": "Festive Coral Silk Lehenga",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "10",
      "6",
      "8",
      "12"
    ],
    "price": 3388,
    "originalPrice": null,
    "color": "Coral",
    "brand": "Royal Silks",
    "description": "A beautiful coral silk lehenga from our Royal Silks collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1533512900330-974230193853?auto=format&fit=crop&w=800&q=80&sig=5781&id=27"
  },
  {
    "id": "K-028",
    "name": "Royal Blue Cotton Dress",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "14",
      "8",
      "12",
      "6",
      "10"
    ],
    "price": 1856,
    "originalPrice": 2878,
    "color": "Blue",
    "brand": "Metro Threads",
    "description": "A beautiful blue cotton dress from our Metro Threads collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1524332902998-f2b740e53a29?auto=format&fit=crop&w=800&q=80&sig=5723&id=28"
  },
  {
    "id": "K-029",
    "name": "Elegant Beige Cotton Dress",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "10",
      "14",
      "8",
      "12",
      "6"
    ],
    "price": 2961,
    "originalPrice": 3600,
    "color": "Beige",
    "brand": "Royal Silks",
    "description": "A beautiful beige cotton dress from our Royal Silks collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1514090458221-65bb69cf63e9?auto=format&fit=crop&w=800&q=80&sig=3916&id=29"
  },
  {
    "id": "K-030",
    "name": "Elegant Black Party Frock",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "10",
      "6",
      "12",
      "14",
      "8"
    ],
    "price": 1607,
    "originalPrice": null,
    "color": "Black",
    "brand": "Royal Silks",
    "description": "A beautiful black party frock from our Royal Silks collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1621008638925-5c1cfab4988f?auto=format&fit=crop&w=800&q=80&sig=8889&id=30"
  },
  {
    "id": "K-031",
    "name": "Royal Green Festive Shirt",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "8",
      "12",
      "14",
      "10"
    ],
    "price": 1202,
    "originalPrice": 2353,
    "color": "Green",
    "brand": "Baby Loom",
    "description": "A beautiful green festive shirt from our Baby Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1622519407650-3cb98286f2b4?auto=format&fit=crop&w=800&q=80&sig=9193&id=31"
  },
  {
    "id": "K-032",
    "name": "Premium Navy Casual Frock",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "12",
      "10"
    ],
    "price": 1500,
    "originalPrice": 2216,
    "color": "Navy",
    "brand": "Modern Ethnic",
    "description": "A beautiful navy casual frock from our Modern Ethnic collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80&sig=9784&id=32"
  },
  {
    "id": "K-033",
    "name": "Exclusive Navy Festive Shirt",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "10",
      "12",
      "8"
    ],
    "price": 3281,
    "originalPrice": 4486,
    "color": "Navy",
    "brand": "Sri Kalayan",
    "description": "A beautiful navy festive shirt from our Sri Kalayan collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80&sig=8928&id=33"
  },
  {
    "id": "K-034",
    "name": "Royal White Party Frock",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "8",
      "14",
      "10",
      "6"
    ],
    "price": 1085,
    "originalPrice": 1716,
    "color": "White",
    "brand": "Modern Ethnic",
    "description": "A beautiful white party frock from our Modern Ethnic collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1503919919749-646dd4100c67?auto=format&fit=crop&w=800&q=80&sig=5159&id=34"
  },
  {
    "id": "K-035",
    "name": "Festive Red Silk Lehenga",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "6",
      "12"
    ],
    "price": 3115,
    "originalPrice": 6119,
    "color": "Red",
    "brand": "Baby Loom",
    "description": "A beautiful red silk lehenga from our Baby Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&w=800&q=80&sig=564&id=35"
  },
  {
    "id": "K-036",
    "name": "Festive Black Silk Lehenga",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "12",
      "14",
      "6",
      "10"
    ],
    "price": 1917,
    "originalPrice": 3568,
    "color": "Black",
    "brand": "Traditional Weaves",
    "description": "A beautiful black silk lehenga from our Traditional Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80&sig=7728&id=36"
  },
  {
    "id": "K-037",
    "name": "Classic Olive Party Frock",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "6",
      "12",
      "8",
      "14"
    ],
    "price": 1638,
    "originalPrice": 3246,
    "color": "Olive",
    "brand": "Metro Threads",
    "description": "A beautiful olive party frock from our Metro Threads collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1533512900330-974230193853?auto=format&fit=crop&w=800&q=80&sig=8666&id=37"
  },
  {
    "id": "K-038",
    "name": "Classic Gold Silk Lehenga",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "14",
      "6",
      "8"
    ],
    "price": 3474,
    "originalPrice": 4555,
    "color": "Gold",
    "brand": "Kanchi Loom",
    "description": "A beautiful gold silk lehenga from our Kanchi Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1524332902998-f2b740e53a29?auto=format&fit=crop&w=800&q=80&sig=9735&id=38"
  },
  {
    "id": "K-039",
    "name": "Classic Yellow Festive Shirt",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "8",
      "12",
      "14"
    ],
    "price": 3294,
    "originalPrice": null,
    "color": "Yellow",
    "brand": "Heritage Weaves",
    "description": "A beautiful yellow festive shirt from our Heritage Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1514090458221-65bb69cf63e9?auto=format&fit=crop&w=800&q=80&sig=7921&id=39"
  },
  {
    "id": "K-040",
    "name": "Elegant Maroon Silk Lehenga",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "12",
      "10",
      "6"
    ],
    "price": 2840,
    "originalPrice": 5022,
    "color": "Maroon",
    "brand": "Baby Loom",
    "description": "A beautiful maroon silk lehenga from our Baby Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1621008638925-5c1cfab4988f?auto=format&fit=crop&w=800&q=80&sig=5862&id=40"
  },
  {
    "id": "K-041",
    "name": "Classic White Silk Lehenga",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "10",
      "8",
      "6"
    ],
    "price": 1693,
    "originalPrice": null,
    "color": "White",
    "brand": "Modern Ethnic",
    "description": "A beautiful white silk lehenga from our Modern Ethnic collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1622519407650-3cb98286f2b4?auto=format&fit=crop&w=800&q=80&sig=4871&id=41"
  },
  {
    "id": "K-042",
    "name": "Royal White Cotton Dress",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "12",
      "8",
      "14"
    ],
    "price": 1519,
    "originalPrice": null,
    "color": "White",
    "brand": "Modern Ethnic",
    "description": "A beautiful white cotton dress from our Modern Ethnic collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80&sig=6269&id=42"
  },
  {
    "id": "K-043",
    "name": "Classic Gold Cotton Dress",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "8",
      "12",
      "14",
      "6",
      "10"
    ],
    "price": 1706,
    "originalPrice": 3384,
    "color": "Gold",
    "brand": "Heritage Weaves",
    "description": "A beautiful gold cotton dress from our Heritage Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80&sig=3181&id=43"
  },
  {
    "id": "K-044",
    "name": "Elegant Teal Party Frock",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "12",
      "14"
    ],
    "price": 1544,
    "originalPrice": 2379,
    "color": "Teal",
    "brand": "Modern Ethnic",
    "description": "A beautiful teal party frock from our Modern Ethnic collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1503919919749-646dd4100c67?auto=format&fit=crop&w=800&q=80&sig=7036&id=44"
  },
  {
    "id": "K-045",
    "name": "Premium White Festive Shirt",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "14",
      "6",
      "10"
    ],
    "price": 1544,
    "originalPrice": 2245,
    "color": "White",
    "brand": "Kanchi Loom",
    "description": "A beautiful white festive shirt from our Kanchi Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&w=800&q=80&sig=727&id=45"
  },
  {
    "id": "K-046",
    "name": "Festive Navy Silk Lehenga",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "12",
      "10"
    ],
    "price": 2536,
    "originalPrice": null,
    "color": "Navy",
    "brand": "Metro Threads",
    "description": "A beautiful navy silk lehenga from our Metro Threads collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80&sig=2277&id=46"
  },
  {
    "id": "K-047",
    "name": "Premium Yellow Silk Lehenga",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "8",
      "6",
      "12",
      "10"
    ],
    "price": 1158,
    "originalPrice": 2313,
    "color": "Yellow",
    "brand": "Traditional Weaves",
    "description": "A beautiful yellow silk lehenga from our Traditional Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1533512900330-974230193853?auto=format&fit=crop&w=800&q=80&sig=7619&id=47"
  },
  {
    "id": "K-048",
    "name": "Festive Green Cotton Dress",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "12",
      "6",
      "14"
    ],
    "price": 670,
    "originalPrice": 872,
    "color": "Green",
    "brand": "Baby Loom",
    "description": "A beautiful green cotton dress from our Baby Loom collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1524332902998-f2b740e53a29?auto=format&fit=crop&w=800&q=80&sig=6210&id=48"
  },
  {
    "id": "K-049",
    "name": "Premium Coral Casual Frock",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "10",
      "14",
      "6"
    ],
    "price": 2532,
    "originalPrice": 4226,
    "color": "Coral",
    "brand": "Metro Threads",
    "description": "A beautiful coral casual frock from our Metro Threads collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1514090458221-65bb69cf63e9?auto=format&fit=crop&w=800&q=80&sig=7916&id=49"
  },
  {
    "id": "K-050",
    "name": "Classic Yellow Cotton Dress",
    "category": "kids",
    "audience": "Kids Collection",
    "sizes": [
      "8",
      "12",
      "6",
      "10",
      "14"
    ],
    "price": 3071,
    "originalPrice": 5838,
    "color": "Yellow",
    "brand": "Traditional Weaves",
    "description": "A beautiful yellow cotton dress from our Traditional Weaves collection. Crafted with premium fabric for absolute comfort and style.",
    "reviews": [],
    "image": "https://images.unsplash.com/photo-1621008638925-5c1cfab4988f?auto=format&fit=crop&w=800&q=80&sig=7743&id=50"
  }
];

// E-commerce State
let cart = [];
let users = []; // { name, email, password }
let currentUser = null; // email of logged in user
let orders = []; // { orderId, email, date, items, total, status }
let wishlist = {}; // { [email]: [productId1, productId2] }


function loadState() {
  try {
    const data = JSON.parse(localStorage.getItem("sks-state"));
    if (data) {
      cart = data.cart || [];
      users = data.users || [];
      currentUser = data.currentUser || null;
      orders = data.orders || [];
      wishlist = data.wishlist || {};
    }
  } catch (e) {
    // defaults
  }
}

function saveState() {
  try {
    localStorage.setItem("sks-state", JSON.stringify({
      cart, users, currentUser, orders, wishlist
    }));
  } catch (e) { }
}

// Ensure old loadCart/saveCart references point here for safety
const loadCart = loadState;
const saveCart = saveState;

// Search & Filtering State
let currentCategory = "all";
let currentSearch = "";
let currentPrice = "all";
let currentColor = "all";

// Rendering products
function renderProducts() {
  const grid = qs("#product-grid");
  if (!grid) return;

  const currentWishlist = currentUser ? (wishlist[currentUser] || []) : [];

  const filtered = products.filter((p) => {
    if (currentCategory !== "all" && p.category !== currentCategory.toLowerCase()) return false;
    if (currentSearch && !p.name.toLowerCase().includes(currentSearch.toLowerCase())) return false;
    if (currentColor !== "all" && p.color.toLowerCase() !== currentColor.toLowerCase()) return false;
    if (currentPrice !== "all") {
      if (currentPrice === "under1500" && p.price >= 1500) return false;
      if (currentPrice === "1500to3000" && (p.price < 1500 || p.price > 3000)) return false;
      if (currentPrice === "over3000" && p.price <= 3000) return false;
    }
    return true;
  });

  grid.innerHTML = "";

  if (filtered.length === 0) {
    grid.innerHTML = "<p>No products found matching your filters.</p>";
    return;
  }

  filtered.forEach((product) => {
    const isWished = currentWishlist.includes(product.id);
    const hasDiscount = product.originalPrice && product.originalPrice > product.price;
    const discountPercent = hasDiscount ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-image" style="background-image:url('${product.image}')" data-role="view-pdp" data-id="${product.id}" style="cursor:pointer;">
        ${hasDiscount ? `<div class="discount-badge">-${discountPercent}%</div>` : ''}
        <button class="wishlist-btn ${isWished ? 'active' : ''}" data-role="toggle-wishlist" data-id="${product.id}" style="position:absolute; top:1rem; right:1rem;">♥</button>
      </div>
      <div class="product-body" data-role="view-pdp" data-id="${product.id}" style="cursor:pointer;">
        <div class="product-meta">${product.category.toUpperCase()} • ${product.brand}</div>
        <div class="product-name">${product.name}</div>
        <div class="product-price">
          ₹${product.price.toFixed(2)}
          ${hasDiscount ? `<span class="original-price">₹${product.originalPrice.toFixed(2)}</span>` : ''}
        </div>
      </div>
      <div class="product-footer" style="padding: 0 1.5rem 1.5rem;">
        <select data-role="size-select">
          ${product.sizes.map((size, idx) => `<option value="${size}" ${idx === 0 ? "selected" : ""}>${size}</option>`).join("")}
        </select>
        <button class="btn primary" data-role="add-to-cart" data-id="${product.id}">Add</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Cart helpers
function findCartItem(productId, size) {
  return cart.find((item) => item.productId === productId && item.size === size);
}

function addToCart(productId, size) {
  const existing = findCartItem(productId, size);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ productId, size, qty: 1 });
  }
  saveCart();
  renderCart();
}

function updateQty(productId, size, delta) {
  const item = findCartItem(productId, size);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(
      (i) => !(i.productId === productId && i.size === size)
    );
  }
  saveCart();
  renderCart();
}

function removeFromCart(productId, size) {
  cart = cart.filter((i) => !(i.productId === productId && i.size === size));
  saveCart();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
}

function calculateTotals() {
  let subtotal = 0;
  cart.forEach((item) => {
    const product = products.find((p) => p.id === item.productId);
    if (!product) return;
    subtotal += product.price * item.qty;
  });
  return {
    subtotal,
    total: subtotal, // no tax
  };
}

function renderCart() {
  const tbody = qs("#cart-body");
  const subtotalEl = qs("#summary-subtotal");
  const totalEl = qs("#summary-total");
  if (!tbody || !subtotalEl || !totalEl) return;

  if (cart.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="6">Your cart is empty. Start adding some dresses.</td></tr>';
  } else {
    tbody.innerHTML = "";
    cart.forEach((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return;
      const lineTotal = product.price * item.qty;
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${product.name}</td>
        <td>${item.size}</td>
        <td>
          <div class="qty-controls">
            <button class="qty-btn" data-role="dec" data-id="${item.productId
        }" data-size="${item.size}">-</button>
            <span class="qty-value">${item.qty}</span>
            <button class="qty-btn" data-role="inc" data-id="${item.productId
        }" data-size="${item.size}">+</button>
          </div>
        </td>
        <td>₹${product.price.toFixed(2)}</td>
        <td>₹${lineTotal.toFixed(2)}</td>
        <td>
          <button class="btn ghost" data-role="remove" data-id="${item.productId
        }" data-size="${item.size}">Remove</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }

  const totals = calculateTotals();
  subtotalEl.textContent = `₹${totals.subtotal.toFixed(2)}`;
  totalEl.textContent = `₹${totals.total.toFixed(2)}`;
}

// Smooth scroll
function setupSmoothScroll() {
  const triggers = qsa('.nav-link[href^="#"], [data-scroll-target]');
  const header = qs(".site-header");
  const headerOffset = header ? header.offsetHeight : 0;

  triggers.forEach((el) => {
    el.addEventListener("click", (event) => {
      const targetSelector =
        el.getAttribute("href") || el.getAttribute("data-scroll-target");
      if (!targetSelector || !targetSelector.startsWith("#")) return;
      const target = qs(targetSelector);
      if (!target) return;
      event.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: top - headerOffset + 2,
        behavior: "smooth",
      });
    });
  });
}

// Payment modal (simulated online payment)
function openPaymentModal() {
  const modal = qs("#payment-modal");
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closePaymentModal() {
  const modal = qs("#payment-modal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function setupPaymentModal() {
  const modal = qs("#payment-modal");
  if (!modal) return;
  qsa("[data-close-modal]", modal).forEach((btn) => {
    btn.addEventListener("click", () => closePaymentModal());
  });

  // Tab switching logic
  const tabs = qsa(".pay-tab", modal);
  const panels = qsa(".pay-panel", modal);
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      panels.forEach(p => p.classList.remove("active"));
      tab.classList.add("active");
      const targetPanel = qs(`#pay-panel-${tab.dataset.payType}`, modal);
      if (targetPanel) targetPanel.classList.add("active");
    });
  });

  const successBtn = qs("#mock-payment-success", modal);
  if (successBtn) {
    successBtn.addEventListener("click", () => {
      const activeTab = qs(".pay-tab.active", modal);
      const payType = activeTab ? activeTab.dataset.payType : "upi";
      let paymentDetails = "";

      if (payType === "upi") {
        const upiId = qs("#upi-id-input").value;
        const provider = qs('input[name="upi-provider"]:checked').value;
        if (!upiId) {
          alert("Please enter your UPI ID");
          return;
        }
        paymentDetails = `UPI (${provider.toUpperCase()}): ${upiId}`;
      } else {
        const bank = qs("#bank-select").value;
        if (!bank) {
          alert("Please select a bank");
          return;
        }
        paymentDetails = `Net Banking (${bank.toUpperCase()})`;
      }

      closePaymentModal();
      showOrderConfirmation("online", paymentDetails);
    });
  }
}

// Checkout and order confirmation
function getSelectedPaymentMethod() {
  const checked = qs('input[name="payment"]:checked', qs("#checkout-form"));
  return checked ? checked.value : "cod";
}

function showOrderConfirmation(method, details = "") {
  const status = qs("#checkout-status");
  if (!status) return;
  const orderId = `SKS-${Date.now().toString().slice(-6)}`;
  const totals = calculateTotals();

  // Record order if logged in
  if (currentUser) {
    orders.push({
      orderId,
      email: currentUser,
      date: new Date().toLocaleDateString(),
      items: cart.map(i => ({ ...i })),
      total: totals.total,
      status: "Processing",
      trackingStep: 1,
      trackingStatus: "Order Received - We are preparing your items.",
      paymentMethod: method === "cod" ? "Cash on Delivery" : details
    });
    saveState();
  }

  status.classList.remove("error");
  status.classList.add("success");
  
  if (method === "cod") {
    status.innerHTML = `Order <strong>${orderId}</strong> placed successfully. Please keep ₹${totals.total.toFixed(2)} ready for Cash on Delivery.`;
  } else {
    status.innerHTML = `Order <strong>${orderId}</strong> placed successfully via ${details}. Amount: ₹${totals.total.toFixed(2)}.`;
  }

  clearCart();
}

function setupCheckoutForm() {
  const form = qs("#checkout-form");
  if (!form) return;
  const status = qs("#checkout-status");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!status) return;
    status.textContent = "";
    status.classList.remove("error", "success");

    if (cart.length === 0) {
      status.textContent = "Your cart is empty. Please add some items first.";
      status.classList.add("error");
      return;
    }

    const data = new FormData(form);
    const requiredFields = ["name", "phone", "address", "city", "pincode"];
    for (const field of requiredFields) {
      if (!String(data.get(field) || "").trim()) {
        status.textContent = "Please fill all required fields.";
        status.classList.add("error");
        return;
      }
    }

    const method = getSelectedPaymentMethod();
    if (method === "cod") {
      showOrderConfirmation("cod");
    } else {
      status.textContent = "Opening demo payment window...";
      status.classList.remove("error");
      status.classList.add("success");
      openPaymentModal();
    }
  });
}

// Simple contact form status
function setupContactForm() {
  const form = qs("#contact-form");
  const status = qs("#contact-status");
  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    if (!String(data.get("cname") || "").trim() || !String(data.get("cmsg") || "").trim()) {
      status.textContent = "Please fill both fields.";
      status.classList.remove("success");
      status.classList.add("error");
      return;
    }
    status.textContent =
      "Thank you for your message. We will get back to you soon.";
    status.classList.remove("error");
    status.classList.add("success");
    form.reset();
  });
}

// Event wiring
function setupEvents() {
  // Filter chips (Category)
  qsa(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      currentCategory = chip.getAttribute("data-filter") || "all";
      qsa(".chip").forEach((c) => c.classList.remove("chip-active"));
      chip.classList.add("chip-active");
      renderProducts();
    });
  });

  // Search & Advanced Filters
  const searchInput = qs("#search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentSearch = e.target.value;
      renderProducts();
    });
  }
  const priceFilter = qs("#filter-price");
  if (priceFilter) {
    priceFilter.addEventListener("change", (e) => {
      currentPrice = e.target.value;
      renderProducts();
    });
  }
  const colorFilter = qs("#filter-color");
  if (colorFilter) {
    colorFilter.addEventListener("change", (e) => {
      currentColor = e.target.value;
      renderProducts();
    });
  }

  // Delegate add-to-cart, wishlist, pdp from product grid
  const grid = qs("#product-grid");
  if (grid) {
    grid.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;

      if (target.matches('[data-role="add-to-cart"]')) {
        const id = target.getAttribute("data-id");
        if (!id) return;
        const footer = target.closest(".product-footer");
        const sizeSelect = footer ? qs('[data-role="size-select"]', footer) : null;
        const size = sizeSelect && sizeSelect instanceof HTMLSelectElement ? sizeSelect.value : "";
        addToCart(id, size || "Free size");
      } else if (target.matches('[data-role="toggle-wishlist"]')) {
        event.stopPropagation();
        if (!currentUser) return openModal("auth-modal");
        const id = target.getAttribute("data-id");
        if (!wishlist[currentUser]) wishlist[currentUser] = [];
        const idx = wishlist[currentUser].indexOf(id);
        if (idx > -1) wishlist[currentUser].splice(idx, 1);
        else wishlist[currentUser].push(id);
        saveState();
        renderProducts();
        if (qs("#profile-modal").classList.contains("open")) renderProfileWishlist();
      } else if (target.closest('[data-role="view-pdp"]') && !target.matches('button, select')) {
        const id = target.closest('[data-role="view-pdp"]').getAttribute("data-id");
        openPdp(id);
      }
    });
  }

  // Delegate qty and remove buttons in cart
  const cartTable = qs(".cart-table");
  if (cartTable) {
    cartTable.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      const id = target.getAttribute("data-id");
      const size = target.getAttribute("data-size");
      if (!id || !size) return;
      if (target.matches('[data-role="inc"]')) {
        updateQty(id, size, 1);
      } else if (target.matches('[data-role="dec"]')) {
        updateQty(id, size, -1);
      } else if (target.matches('[data-role="remove"]')) {
        removeFromCart(id, size);
      }
    });
  }

  const clearBtn = qs("#clear-cart");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => clearCart());
  }
}

function setFooterYear() {
  const span = qs("#footer-year");
  if (span) {
    span.textContent = new Date().getFullYear().toString();
  }
}

// Modals logic
function openModal(id) {
  const m = qs(`#${id}`);
  if (m) {
    m.classList.add("open");
    m.setAttribute("aria-hidden", "false");
  }
}
function closeModal(id) {
  const m = qs(`#${id}`);
  if (m) {
    m.classList.remove("open");
    m.setAttribute("aria-hidden", "true");
  }
}

// Global modal close events
function setupGlobalModals() {
  document.body.addEventListener("click", (e) => {
    if (e.target.matches("[data-close-modal]")) {
      const modal = e.target.closest(".modal");
      if (modal) {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
      }
    }
  });
}

// Auth and Profile setup
function setupAuthAndProfile() {
  const navAccount = qs("#nav-account");
  if (navAccount) {
    navAccount.addEventListener("click", (e) => {
      e.preventDefault();
      if (currentUser) {
        updateProfileUI();
        openModal("profile-modal");
      } else {
        openModal("auth-modal");
      }
    });
  }

  // Check login state on load
  if (currentUser) {
    const user = users.find(u => u.email === currentUser);
    if (user && navAccount) navAccount.textContent = `👤 ${user.name.split(' ')[0]}`;
  }

  // Auth Tabs
  qsa(".auth-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      qsa(".auth-tab").forEach(t => t.classList.remove("active"));
      qsa(".auth-form").forEach(f => f.classList.remove("active"));
      tab.classList.add("active");
      qs(`#${tab.getAttribute("data-tab")}-form`).classList.add("active");
    });
  });

  // Login Submit
  const loginForm = qs("#login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(loginForm);
      const email = fd.get("email");
      const pass = fd.get("password");
      const user = users.find(u => u.email === email && u.password === pass);
      if (user) {
        currentUser = user.email;
        saveState();
        closeModal("auth-modal");
        if (navAccount) navAccount.textContent = `👤 ${user.name.split(' ')[0]}`;
        loginForm.reset();
        renderProducts(); // Update wishlist heart UI
      } else {
        qs("#login-error").textContent = "Invalid email or password.";
      }
    });
  }

  // Register Submit
  const regForm = qs("#register-form");
  if (regForm) {
    regForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(regForm);
      const name = fd.get("name"), email = fd.get("email"), pass = fd.get("password");
      if (users.find(u => u.email === email)) {
        qs("#register-error").textContent = "Email already registered.";
        return;
      }
      const newUser = { name, email, password: pass };
      users.push(newUser);
      currentUser = email;
      saveState();
      closeModal("auth-modal");
      if (navAccount) navAccount.textContent = `👤 ${newUser.name.split(' ')[0]}`;
      regForm.reset();
      renderProducts();
    });
  }

  // Logout
  const logoutBtn = qs("#logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      currentUser = null;
      saveState();
      closeModal("profile-modal");
      if (navAccount) navAccount.textContent = "👤 Account";
      renderProducts();
    });
  }

  // Profile Tabs
  qsa(".profile-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      qsa(".profile-tab").forEach(t => t.classList.remove("active"));
      qsa(".profile-panel").forEach(p => p.classList.remove("active"));
      tab.classList.add("active");
      qs(`#${tab.getAttribute("data-target")}`).classList.add("active");
    });
  });

  // Track & Return form
  const trackForm = qs("#track-form");
  if (trackForm) {
    trackForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const orderId = new FormData(trackForm).get("orderId");
      const order = orders.find(o => o.orderId === orderId && o.email === currentUser);
      const res = qs("#track-result");
      if (order) {
        res.innerHTML = `
          <div class="tracking-timeline-container">
            <h3>Tracking Order: ${order.orderId}</h3>
            <p style="margin-bottom:1rem; color:var(--color-text-light);">${order.trackingStatus || 'Your order is being processed.'}</p>
            ${renderTrackingTimeline(order.trackingStep || 1)}
            <div style="margin-top:2rem; display:flex; gap:1rem;">
              <button class="btn ghost btn-sm" onclick="requestReturn('${order.orderId}')">Request Return</button>
            </div>
          </div>`;
      } else {
        res.innerHTML = `<div class="form-status error">Order not found for your account.</div>`;
      }
    });
  }
}

function renderTrackingTimeline(step) {
  const steps = ["Ordered", "Packed", "Shipped", "On the Way", "Delivered"];
  const progressWidth = ((step - 1) / (steps.length - 1)) * 100;
  
  return `
    <div class="tracking-timeline">
      <div class="tracking-progress" style="width: ${progressWidth}%"></div>
      ${steps.map((label, i) => {
        const stepNum = i + 1;
        const statusClass = stepNum < step ? 'completed' : (stepNum === step ? 'active' : '');
        return `
          <div class="tracking-step ${statusClass}">
            <div class="step-dot">${stepNum < step ? '✓' : stepNum}</div>
            <div class="step-label">${label}</div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// Global return fn
window.requestReturn = function (orderId) {
  const order = orders.find(o => o.orderId === orderId);
  if (order) {
    order.status = "Return Requested";
    saveState();
    updateProfileUI();
    qs("#track-result").innerHTML = `<div class="form-status success">Return requested for ${orderId}.</div>`;
  }
};

function updateProfileUI() {
  const user = users.find(u => u.email === currentUser);
  if (!user) return;
  qs("#profile-name").textContent = user.name;

  // Orders
  const list = qs("#orders-list");
  const myOrders = orders.filter(o => o.email === currentUser).reverse();
  if (myOrders.length === 0) {
    list.innerHTML = "<p>You have no past orders.</p>";
  } else {
    list.innerHTML = myOrders.map(o => `
      <div class="order-item">
        <div class="order-item-header">
          <span>Order ${o.orderId}</span>
          <span>${o.date} • ₹${o.total.toFixed(2)}</span>
        </div>
        <div class="order-items-list">
          ${o.items.map(i => {
      const p = products.find(x => x.id === i.productId);
      return p ? `${i.qty}x ${p.name} (${i.size})` : '';
    }).join("<br>")}
        </div>
        <div style="margin-top:1rem;">
          ${renderTrackingTimeline(o.trackingStep || 1)}
        </div>
        <div style="margin: 0.5rem 0; font-size: 0.9rem; color: var(--color-text-light);">
          Payment: ${o.paymentMethod || "COD"}
        </div>
        <div style="color:var(--color-primary-dark); font-weight:600; margin-top:0.2rem;">Status: ${o.status}</div>
      </div>
    `).join("");
  }

  renderProfileWishlist();
}

function renderProfileWishlist() {
  const grid = qs("#wishlist-grid");
  if (!grid) return;
  const myWishes = wishlist[currentUser] || [];
  if (myWishes.length === 0) {
    grid.innerHTML = "<p>Your wishlist is empty.</p>";
  } else {
    grid.innerHTML = myWishes.map(pid => {
      const p = products.find(x => x.id === pid);
      if (!p) return "";
      return `
        <div class="product-card" style="margin:0;">
          <div class="product-image" style="height:200px; background-image:url('${p.image}')" data-role="view-pdp" data-id="${p.id}"></div>
          <div class="product-body" style="padding:1rem;">
            <div class="product-name" style="font-size:1rem;">${p.name}</div>
            <div class="product-price" style="font-size:1rem; margin-bottom:0.5rem;">₹${p.price}</div>
            <button class="btn ghost full-width" data-role="toggle-wishlist" data-id="${p.id}">Remove</button>
          </div>
        </div>
      `;
    }).join("");
  }
}

// Product Details Modal
function openPdp(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const pdp = qs("#pdp-content");
  if (!pdp) return;

  const isWished = currentUser && wishlist[currentUser] && wishlist[currentUser].includes(p.id);
  const hasDiscount = p.originalPrice && p.originalPrice > p.price;

  pdp.innerHTML = `
    <div>
      <div class="pdp-image" style="height:500px; background-image:url('${p.image}'); background-size:cover; background-position:center; position:relative;">
        ${hasDiscount ? `<div class="discount-badge" style="top:1rem; left:1rem;">Save ₹${(p.originalPrice - p.price).toFixed(0)}</div>` : ''}
      </div>
    </div>
    <div class="pdp-details">
      <h2>${p.name}</h2>
      <div class="product-meta" style="margin-bottom:1rem;">${p.brand} • ${p.category.toUpperCase()}</div>
      <div class="pdp-price">
        ₹${p.price.toFixed(2)}
        ${hasDiscount ? `<span class="original-price" style="font-size:1.1rem; vertical-align:middle; margin-left:0.5rem;">₹${p.originalPrice.toFixed(2)}</span>` : ''}
      </div>
      
      <div class="pdp-section">
        <h4>Description</h4>
        <div class="pdp-description">${p.description || "A beautiful dress from Sri Kalayan Silks."}</div>
      </div>
      
      <div class="pdp-section">
        <h4>Select Size</h4>
        <select id="pdp-size-select" style="padding:0.8rem; width:100%; border-radius:6px; border:1px solid var(--color-border); font-family:var(--font-body)">
          ${p.sizes.map(s => `<option value="${s}">${s}</option>`).join("")}
        </select>
      </div>

      <div class="pdp-actions">
        <button class="btn primary flex-1" onclick="addToCart('${p.id}', qs('#pdp-size-select').value); closeModal('product-modal');">Add to Cart</button>
        <button class="wishlist-btn ${isWished ? 'active' : ''}" data-role="toggle-wishlist" data-id="${p.id}">♥</button>
      </div>

      <div class="pdp-reviews">
        <h4>Reviews (${(p.reviews || []).length})</h4>
        ${(p.reviews || []).length > 0 ? p.reviews.map(r => `
          <div style="margin-bottom:1rem;">
            <strong>${r.user}</strong> <span style="color:#f39c12">⭐ ${r.rating}</span><br>
            <span style="font-size:0.9rem; color:var(--color-text-light)">${r.comment}</span>
          </div>
        `).join("") : "No reviews yet."}
      </div>
    </div>
  `;
  openModal("product-modal");
}

document.addEventListener("DOMContentLoaded", () => {
  loadCart();
  renderProducts();
  renderCart();
  setupEvents();
  setupSmoothScroll();
  setupCheckoutForm();
  setupContactForm();
  setupPaymentModal();
  setupGlobalModals();
  setupAuthAndProfile();
  setFooterYear();
});

