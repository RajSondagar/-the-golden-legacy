// Product data transcribed from the existing Shop page.
// Product descriptions and features follow the user-provided product copy.
const products = [
  {
    id: 1,
    name: "Patek Philip Nautilus",
    price: 115000,
    category: "Signature",
    description:
      "A symbol of refined luxury, the Nautilus represents a distinctive balance of elegance and sporty character. Its recognizable design makes it a standout choice for those who appreciate timeless watchmaking style.",
    image:
      "https://sothebys-com.brightspotcdn.com/dims4/default/dbc8e27/2147483647/strip/true/crop/2500x3333+0+0/resize/1125x1500!/quality/90/?url=http%3A%2F%2Fsothebys-brightspot.s3.amazonaws.com%2Fdotcom%2F43%2Fef%2Fb9beaf2145c696ed1d9cdb0fdfc7%2Fhk1626-ddfjw-t2-en.jpg",
    images: ["images/patek-nautilus-3800-side.webp"],
    features: [
      "Rounded-octagonal bezel design",
      "Integrated bracelet appearance",
      "Recognizable Nautilus silhouette",
      "Elegant dial presentation",
      "Sporty yet sophisticated character",
    ],
  },
  {
    id: 2,
    name: "Loro Piana-The Lotus flower jacket",
    price: 8500,
    category: "Signature",
    description:
      "This jacket reflects understated Italian luxury through its refined silhouette and sophisticated styling. Its elegant design makes it suitable for a polished and timeless wardrobe.",
    image:
      "https://i.pinimg.com/474x/e5/82/fd/e582fda2144dbdd28a1433b1e0959f00.jpg",
    images: ["images/loro-piana-lotus-flower-jacket-detail.jpg"],
    features: [
      "Elegant jacket silhouette",
      "Understated luxury aesthetic",
      "Refined detailing",
      "Versatile styling",
      "Sophisticated layering",
    ],
  },
  {
    id: 3,
    name: "Xerjoff-Alexandria II Perfume",
    price: 650,
    category: "Signature",
    description:
      "Alexandria II offers a rich and luxurious fragrance character inspired by the world of oriental perfumery. Its distinctive oud-inspired identity creates an elegant and memorable fragrance experience.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCfKNrs45BG9ZPOmyMV-ig9p_MeeSqwd6XjvyEcykHgw&s=10",
    images: ["images/xerjoff-alexandria-ii-gallery.jpg"],
    features: [
      "Oud-inspired fragrance character",
      "Rich oriental identity",
      "Warm woody impression",
      "Luxurious fragrance presentation",
      "Distinctive evening fragrance character",
    ],
  },
  {
    id: 4,
    name: "Rolex Daytona",
    price: 38000,
    category: "Watches",
    description:
      "The Daytona is known for its connection to motorsport and its distinctive chronograph design. Its balanced appearance combines sporting inspiration with classic watch elegance.",
    image:
      "https://watchesbysjx.com/wp-content/uploads/2023/03/Rolex-Cosmograph-Daytona-platinum-full-shot.jpg",
    images: ["images/images (1).jpg"],
    features: [
      "Chronograph layout",
      "Tachymetric bezel design",
      "Three-register dial appearance",
      "Motorsport-inspired identity",
      "Sporty and elegant styling",
    ],
  },
  {
    id: 5,
    name: "Audemars Piguet",
    price: 45000,
    category: "Watches",
    description:
      "Audemars Piguet represents a distinctive approach to luxury watch design, combining bold styling with refined craftsmanship. Its recognizable design language makes it a statement of sophisticated taste.",
    image: "images/audemars-piguet-royal-oak-frosted-gold-1-watches-news.jpg",
    images: ["images/images (3).jpg"],
    features: [
      "Distinctive luxury watch identity",
      "Bold case design language",
      "Refined dial presentation",
      "Recognizable design details",
      "Contemporary luxury styling",
    ],
  },
  {
    id: 6,
    name: "Richard Mille",
    price: 250000,
    category: "Watches",
    description:
      "Richard Mille is recognized for its unconventional approach to luxury watch design. Its bold shapes and technical-looking aesthetic create a distinctive presence.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1zR3mlFzO0jwAJ03WbQhDIdSTRnej-USomq7eT0AUYw&s=10",
    images: [
      "images/28228494635e90bcee80cc5ee050d253_20181106112847_4175_1200x.jpg",
    ],
    features: [
      "Tonneau-inspired case style",
      "Contemporary technical aesthetic",
      "Bold architectural appearance",
      "Distinctive dial presentation",
      "Modern luxury identity",
    ],
  },
  {
    id: 7,
    name: "Hublot Big Bang",
    price: 11500,
    category: "Watches",
    description:
      "The Big Bang collection brings together bold proportions and a distinctive layered design. It is a statement piece for those who appreciate modern and expressive watch styling.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGDLrp7x2vWBBu28SB78mI1ZXWojBqTXwAAjW4PsteIg&s=10",
    images: [
      "images/images (5).jpg",
      "images/montre-hublot-big-bang-steel-diamonds-41-mm-341-sx-130-rx-114-profile2.jpg",
    ],
    features: [
      "Bold case proportions",
      "Distinctive bezel design",
      "Screw-inspired details",
      "Layered design appearance",
      "Contemporary sporty character",
    ],
  },
  {
    id: 8,
    name: "Casio G-Shock",
    price: 120,
    category: "Watches",
    description:
      "G-Shock is known for its rugged design identity and sporty appearance. It offers a practical-looking style that stands apart from traditional dress watches.",
    image:
      "https://cdn.pixabay.com/photo/2023/01/07/11/21/g-shock-7703039_1280.jpg",
    images: ["images/images (6).jpg", "images/images (7).jpg"],
    features: [
      "Rugged design identity",
      "Shock-resistant design concept",
      "Sporty digital-inspired appearance",
      "Bold exterior styling",
      "Everyday casual character",
    ],
  },
  {
    id: 9,
    name: "Omega Speedmaster",
    price: 6800,
    category: "Watches",
    description:
      "The Speedmaster combines a recognizable chronograph design with a strong motorsport and exploration heritage. Its balanced dial layout gives it a timeless and functional appearance.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSETMHnbboH3QKDuJbjZ2BMrzsYvIKS0a8EbjvPOzmbzw&s=10",
    images: [
      "images/images (8).jpg",
      "images/omega-speedmaster-moonwatch-professional-co-axial-master-chronometer-chronograph-42-mm-31030425001002-portrait-1-d3189f.webp",
    ],
    features: [
      "Classic chronograph layout",
      "Tachymeter-style bezel",
      "Distinctive sub-dial arrangement",
      "High-contrast dial styling",
      "Heritage-inspired design",
    ],
  },
  {
    id: 10,
    name: "Tudor-Black Bay",
    price: 4200,
    category: "Watches",
    description:
      "The Black Bay brings together vintage-inspired styling and modern watch design. Its distinctive details create a timeless appearance with a strong sporting identity.",
    image:
      "https://cdn1.ethoswatches.com/media/catalog/product/cache/2a50063f4776979c2a938462c3a0aee4/t/u/tudor-black-bay-m7939g1a0nru-0003-hover.jpg",
    images: ["images/tudor-black-bay-58-gmt-m7939g1a0nru-0003-gallery.jpg"],
    features: [
      "Heritage-inspired design",
      "Snowflake-style hands",
      "Diver-inspired appearance",
      "Distinctive dial styling",
      "Sporty everyday character",
    ],
  },
  {
    id: 11,
    name: "cartier Santos",
    price: 7500,
    category: "Watches",
    description:
      "The Santos is recognized for its distinctive square case and refined design language. It combines classic elegance with details that make the watch instantly recognizable.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAm_iLCByGmbmd6QWwSbj4O30y0z2GNIRd6R7alGA6fF2EyzE-ST-7ivdX&s=10",
    images: [
      "images/2ddaa0caf085584d801edf433bc6f18b.avif",
      "images/4ff9f559518154969d48c3122880bb73.avif",
    ],
    features: [
      "Square case design",
      "Exposed screw-inspired bezel details",
      "Roman numeral dial styling",
      "Distinctive bracelet appearance",
      "Classic luxury identity",
    ],
  },
  {
    id: 12,
    name: "Jaeger-LeCoultre Reverso",
    price: 8000,
    category: "Watches",
    description:
      "The Reverso is celebrated for its distinctive reversible case concept and elegant rectangular design. Its Art Deco-inspired appearance gives it a timeless place in luxury watchmaking.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe-LO3vCBKcL8w6WxIyMB9tkFZjDGuKRBCx9X-tF0lPAjPz-5XletvUMJx&s=10",
    images: ["images/images (10).jpg", "images/images (11).jpg"],
    features: [
      "Reversible case concept",
      "Rectangular case design",
      "Art Deco-inspired styling",
      "Elegant dial presentation",
      "Timeless formal appearance",
    ],
  },
  {
    id: 13,
    name: "Gucci-Heritage Web Polo",
    price: 750,
    category: "Apparel",
    description:
      "This polo brings together classic casual styling and Gucci's recognizable design identity. Its refined appearance makes it suitable for both relaxed and smart-casual outfits.",
    image:
      "https://i.pinimg.com/736x/5b/7a/f4/5b7af4f3f14418f2bf1055b36d2c764e.jpg",
    images: ["images/images (12).jpg"],
    features: [
      "Classic polo silhouette",
      "Heritage-inspired design identity",
      "Web-inspired styling",
      "Smart-casual versatility",
      "Refined everyday appearance",
    ],
  },
  {
    id: 14,
    name: "Dior Men",
    price: 4200,
    category: "Apparel",
    description:
      "Dior Men reflects contemporary fashion through its sophisticated styling and distinctive luxury identity. Its design language brings a refined and modern character to a wardrobe.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyn-Ci-GgwFko2K_QDFfQTAtyFfASmSnPU1gVxdF15OzGnEiRU4AN20LAz&s=10",
    images: [
      "images/dior-men-jacket-back.jpg",
      "images/dior-men-jacket-front.jpg",
    ],
    features: [
      "Contemporary designer styling",
      "Refined fashion identity",
      "Distinctive detailing",
      "Modern silhouette",
      "Versatile luxury appearance",
    ],
  },
  {
    id: 15,
    name: "Tom Ford-Cotton Polo",
    price: 650,
    category: "Apparel",
    description:
      "This cotton polo combines a classic wardrobe essential with Tom Ford's polished design identity. Its understated appearance makes it suitable for effortless smart-casual styling.",
    image:
      "https://i.pinimg.com/736x/58/38/31/583831b89c84b7badc66ad4f76dfbe67.jpg",
    features: [
      "Classic polo design",
      "Cotton-focused product identity",
      "Refined collar styling",
      "Clean understated appearance",
      "Smart-casual versatility",
    ],
  },
  {
    id: 16,
    name: "Prada-Triangle logo T-shirt",
    price: 850,
    category: "Apparel",
    description:
      "This T-shirt gives a classic everyday essential a distinctive designer identity. Its minimal styling and recognizable triangle-logo concept create a modern luxury look.",
    image:
      "https://i.pinimg.com/736x/43/8b/31/438b31c4b2a6728501310bbef8607033.jpg",
    images: ["images/images (15).jpg"],
    features: [
      "Classic T-shirt silhouette",
      "Triangle-logo design identity",
      "Minimalist appearance",
      "Contemporary styling",
      "Everyday versatility",
    ],
  },
  {
    id: 17,
    name: "Saint Laurent-Silk Shirt",
    price: 1250,
    category: "Apparel",
    description:
      "This silk shirt represents refined elegance through its clean silhouette and sophisticated appearance. Its polished styling makes it suitable for elevated formal and evening outfits.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScoc-Xgag87ZyWkQzxjomRyXNlRYChDW_kxmzT3BH6qw&s=10",
    features: [
      "Silk-focused product identity",
      "Elegant shirt silhouette",
      "Refined appearance",
      "Sophisticated styling",
      "Elevated outfit versatility",
    ],
  },
  {
    id: 18,
    name: "Charvet Tie",
    price: 280,
    category: "Apparel",
    description:
      "A refined accessory that adds a polished finishing touch to formal dressing. Its classic design identity represents timeless elegance and sophisticated personal style.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgLUdiCoVbnaRmK31TzTHRwy9Kja2MYMocnEvD369mCA&s=10",
    features: [
      "Classic formal accessory",
      "Refined design identity",
      "Elegant appearance",
      "Business and formal styling",
      "Timeless wardrobe appeal",
    ],
  },
  {
    id: 19,
    name: "Louis Vuitton Belt",
    price: 680,
    category: "Apparel",
    description:
      "This belt brings a recognizable luxury identity to an everyday accessory. Its refined styling makes it a sophisticated finishing detail for a variety of outfits.",
    image:
      "https://i.pinimg.com/236x/80/a0/5f/80a05f2517f16c4c9cb91325755a6a66.jpg",
    features: [
      "Designer accessory identity",
      "Distinctive buckle-focused styling",
      "Refined appearance",
      "Versatile wardrobe pairing",
      "Luxury-inspired detailing",
    ],
  },
  {
    id: 20,
    name: " Tom Ford- Sweater",
    price: 1600,
    category: "Apparel",
    description:
      "This sweater combines a timeless wardrobe silhouette with a refined designer aesthetic. Its understated character makes it suitable for sophisticated everyday styling.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT40e1w2_KLgirIdMZU8dq8jGhvLA7GpszyzX1NnVXL5Q&s=10",
    images: ["images/tom-ford-sweater-back.jpg"],
    features: [
      "Classic sweater silhouette",
      "Understated luxury identity",
      "Refined design language",
      "Versatile layering style",
      "Sophisticated casual appearance",
    ],
  },
  {
    id: 21,
    name: "Saint Laurent Blazer",
    price: 2900,
    category: "Apparel",
    description:
      "The Saint Laurent blazer represents sharp and sophisticated tailoring. Its polished silhouette makes it a strong choice for formal occasions and elevated contemporary styling.",
    image:
      "https://i.pinimg.com/236x/5a/4e/a7/5a4ea76d6b05689a94fd0c7ade17c8fe.jpg",
    images: [
      "images/saint-laurent-blazer-side.jpg",
      "images/saint-laurent-blazer-back.jpg",
    ],
    features: [
      "Tailored blazer silhouette",
      "Sharp refined appearance",
      "Sophisticated design identity",
      "Formal styling versatility",
      "Contemporary luxury character",
    ],
  },
  {
    id: 22,
    name: "Tom Ford_Oud Wood",
    price: 345,
    category: "Perfumes",
    description:
      "Oud Wood is known for its warm and sophisticated woody fragrance identity. Its rich character creates an elegant impression suited to those who appreciate distinctive fragrances.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrWZn8o6mJXCcYHiwlvK_Eh6EqdUceBtpfkh6yEnOrNA&s=10",
    images: [
      "images/TF-Oud-Wood-EDP-100ml-1_1800x1800.jpg",
      "images/XaPw3elr0W-1_Product_203261_20Tom_20Ford_20Oud_20Wood_20Eau_20De_20Parfum_729b6407cb9889d5f30dba509f553fd4321b8e6b_1543828981.avif",
    ],
    features: [
      "Woody fragrance family",
      "Oud-inspired character",
      "Warm fragrance impression",
      "Sophisticated identity",
      "Elegant presentation",
    ],
  },
  {
    id: 23,
    name: "Creed-Aventus Perfume",
    price: 495,
    category: "Perfumes",
    description:
      "Aventus is recognized for its distinctive fruity, smoky and woody fragrance character. Its confident identity makes it a memorable choice in luxury perfumery.",
    image:
      "https://i.pinimg.com/474x/c6/af/80/c6af802a5f79c33bb7f98ce19bcab56b.jpg",
    images: ["images/images (19).jpg", "images/images (20).jpg"],
    features: [
      "Fruity fragrance character",
      "Smoky impression",
      "Woody depth",
      "Distinctive fragrance identity",
      "Confident sophisticated character",
    ],
  },
  {
    id: 24,
    name: "Chanel Les Exclusifs-Sycomore",
    price: 400,
    category: "Perfumes",
    description:
      "Sycomore presents a refined woody fragrance identity with an elegant and understated character. It offers a sophisticated interpretation of modern luxury perfumery.",
    image:
      "https://i.pinimg.com/236x/3c/57/be/3c57be2491c05ad01aa9deedfcd9a22c.jpg",
    images: ["images/images (21).jpg", "images/images (22).jpg"],
    features: [
      "Woody fragrance family",
      "Vetiver-inspired character",
      "Refined fragrance identity",
      "Elegant understated impression",
      "Sophisticated presentation",
    ],
  },
  {
    id: 25,
    name: "Kilian Paris",
    price: 250,
    category: "Perfumes",
    description:
      "Kilian Paris represents expressive luxury perfumery with a distinctive and artistic identity. Its fragrance collection is associated with bold presentation and sophisticated fragrance experiences.",
    image:
      "https://i.pinimg.com/736x/2a/35/dc/2a35dc883eb5e91283462fa08b0eecb9.jpg",
    images: [
      "images/kilian-rolling-in-love-box.jpg",
      "images/kilian-rolling-in-love-bottle.jpg",
    ],
    features: [
      "Luxury niche fragrance identity",
      "Artistic presentation",
      "Distinctive fragrance character",
      "Sophisticated brand aesthetic",
      "Premium perfume positioning",
    ],
  },
  {
    id: 26,
    name: "Parfums de Marly-Layton",
    price: 350,
    category: "Perfumes",
    description:
      "Layton is known for its distinctive aromatic character, combining fresh and warm fragrance impressions. Its balanced identity makes it a recognizable choice in modern luxury perfumery.",
    image:
      "https://i.pinimg.com/736x/ee/43/b0/ee43b0c66a4380212f3360af06948889.jpg",
    images: ["images/parfums-de-marly-layton-gallery.png"],
    features: [
      "Aromatic fragrance character",
      "Fresh fruity impression",
      "Warm vanilla-inspired character",
      "Spicy fragrance impression",
      "Distinctive luxury identity",
    ],
  },
  {
    id: 27,
    name: "Clive Christian P",
    price: 750,
    category: "Perfumes",
    description:
      "Clive Christian P represents an exclusive approach to luxury fragrance presentation. Its premium identity and sophisticated styling make it a distinctive addition to a luxury perfume collection.",
    image:
      "https://i.pinimg.com/564x/f9/81/6b/f9816b76129bc1bb12c26e3dc69315f0.jpg",
    images: ["images/clive-christian-no1-fragrance.jpg"],
    features: [
      "Premium fragrance identity",
      "Exclusive presentation",
      "Sophisticated character",
      "Luxury-focused design",
      "Distinctive perfume collection appeal",
    ],
  },
  {
    id: 28,
    name: "Louis Vuitton-Ombre Nomade Reserve",
    price: 430,
    category: "Perfumes",
    description:
      "Ombre Nomade is recognized for its rich and intense oud-inspired fragrance character. Its smoky and deep impression creates a distinctive identity within luxury perfumery.",
    image:
      "https://i.pinimg.com/474x/c6/f0/2f/c6f02f3bfa8cbe2e844ee9286945ff61.jpg",
    images: ["images/images (27).jpg", "images/o.49755.webp"],
    features: [
      "Oud-inspired fragrance identity",
      "Smoky fragrance character",
      "Rich deep impression",
      "Bold fragrance presence",
      "Luxury perfume presentation",
    ],
  },
  {
    id: 29,
    name: "Amouage-Reflection Man",
    price: 360,
    category: "Perfumes",
    description:
      "Reflection Man offers a refined fragrance identity with a fresh, floral and woody character. Its elegant impression makes it a sophisticated choice for those who appreciate balanced luxury fragrances.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQ3ngG8ia_AZ0eBke-vv5vowbG2Q9izmgkBkGwuGb1WZLaT1SbDZ_QKPpM&s=10",
    images: [
      "images/images (28).jpg",
      "images/03fd6ac6-783f-40c2-b31a-00b9eb1d355c.jpg",
    ],
    features: [
      "Fresh fragrance character",
      "Floral-inspired impression",
      "Woody depth",
      "Elegant fragrance identity",
      "Refined presentation",
    ],
  },
  {
    id: 30,
    name: "Penhaligon's-The Tragedy of Lord George",
    price: 310,
    category: "Perfumes",
    description:
      "The Tragedy of Lord George presents a sophisticated fragrance identity inspired by classic British elegance. Its warm and refined character gives it a distinctive place in luxury perfumery.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS83PofoUCGQqdsXdFIDPnQhYFwbfCbDP_-7w8Vle7Bjnb19PdpTWFOxQ86&s=10",
    images: ["images/images (29).jpg", "images/o.40716.webp"],
    features: [
      "Warm woody fragrance character",
      "Classic British-inspired identity",
      "Refined fragrance presentation",
      "Sophisticated character",
      "Distinctive luxury identity",
    ],
  },
];
