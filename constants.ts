import { Product } from './types';

export const PRODUCTS: Product[] = [
  // Existing Products
  {
    id: 1,
    name: "Classic Linen Shirt",
    price: 2499,
    category: "Men",
    image: "https://images.unsplash.com/photo-1589310243389-96a5483213a8?q=80&w=800&auto=format&fit=crop",
    description: "Breathable, high-quality linen shirt perfect for summer days.",
    rating: 4.5,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 2,
    name: "Floral Summer Dress",
    price: 3299,
    category: "Women",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800&auto=format&fit=crop",
    description: "Elegant floral print dress with a comfortable fit.",
    rating: 4.8,
    sizes: ['XS', 'S', 'M', 'L']
  },
  {
    id: 3,
    name: "Urban Denim Jacket",
    price: 3599,
    category: "Unisex",
    image: "https://www.hihalley.com/cdn/shop/products/Untitled_design__4_c613c2c8-004e-4413-b65d-9dcbc25ba18d_510x@2x.progressive.png.jpg?v=1660703217",
    description: "Rugged denim jacket that goes with everything.",
    rating: 4.7,
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: 4,
    name: "Slim Fit Chinos",
    price: 1999,
    category: "Men",
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=800&auto=format&fit=crop",
    description: "Versatile chinos suitable for work or casual outings.",
    rating: 4.3,
    sizes: ['30', '32', '34', '36']
  },
  {
    id: 5,
    name: "Silk Evening Gown",
    price: 8999,
    category: "Women",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800&auto=format&fit=crop",
    description: "Luxurious silk gown for special occasions.",
    rating: 4.9,
    sizes: ['S', 'M', 'L']
  },
  {
    id: 6,
    name: "Unisex Kids T-shirt",
    price: 299,
    category: "Kids",
    image: "https://adimanav.com/cdn/shop/files/ladoba-boy.jpg?v=1763639416&width=493",
    description: "Ladoba – Kids Half Sleeve Graphic T-Shirt. 100% Cotton, Super Combed, 180 GSM, Preshrunk, Bio-Washed",
    rating: 4.6,
    sizes: ['2Y', '4Y', '6Y', '8Y']
  },
  {
    id: 7,
    name: "Casual Blazer",
    price: 4499,
    category: "Men",
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSg80FDHpSM6SgnNf96Z6GSW23MNQ3FFcSQOBfoxLlTT8KtZlZsnR9bYsD7f9O4Hp3GqEtdh2_iOWFzFARXB14K8nqVuyAxSHEMXKtQtu1U",
    description: "Sharp casual blazer for a sophisticated look.",
    rating: 4.7,
    sizes: ['38', '40', '42', '44']
  },
  {
    id: 8,
    name: "Bohemian Top",
    price: 1299,
    category: "Women",
    image: "https://images.unsplash.com/photo-1503342394128-c104d54dba01?q=80&w=800&auto=format&fit=crop",
    description: "Soft, patterned top to accent any outfit.",
    rating: 4.4,
    sizes: ['S', 'M', 'L']
  },
  {
    id: 9,
    name: "Hooded Sweatshirt",
    price: 2199,
    category: "Unisex",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop",
    description: "Cozy fleece hoodie for chilly evenings.",
    rating: 4.8,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 10,
    name: "Iconic India Multi Pleated Printed Skirt",
    price: 2899,
    category: "Women",
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQyLykdFUgX-dIKGGIdPOe4V1hJm2SAmgAFia2YML62CIMlr8QUkIzykGzWJNwEmfYYuJj-mdd3tgyHhQI97BBXSgjv54Y2rAsjtGyYWpaH",
    description: "Timeless pleated skirt, mid-length.",
    rating: 4.5,
    sizes: ['XS', 'S', 'M', 'L']
  },
  {
    id: 11,
    name: "Cargo Pocket Joggers",
    price: 1599,
    category: "Men",
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQSqdYmFaShlmUpw2FpZA6ulzT_NR0jAza7d8Hd9Fs_znPZmW8-iRZmCboNbZGFMd-06ezz82A35QR34Li6KWeW4RFi6Gvl4ZJaiuAfkpW0O0wpP85jTYXZbg",
    description: "Performance joggers for training or lounging.",
    rating: 4.2,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 12,
    name: "Girls Floral Jacquard Long Sleeve Dress",
    price: 2299,
    category: "Kids",
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQuUn6dFUDYdiwQrBzyIfxqOJFU3lt2ufjf2Y8N5AnGu79zyDfnW_Xmd-Sw8NaM9qZdk0VnmkO5d05vfs85028b4yhrzeg8ehmg2gEVlZMarBrkQ7StlPfk",
    description: "Adorable party dress with satin finish.",
    rating: 4.9,
    sizes: ['2Y', '4Y', '6Y', '8Y']
  },
  // NEW MEN PRODUCTS
  {
    id: 13,
    name: "Women's Luxurious Rose Red Kurti Sets",
    price: 3499,
    category: "Women",
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRPpLXMIjEJh2GzXzP4ygtA9I1zqNMev5zLTJmAew6lV_576vGHCUlGJnZIn71nDUxtq-BHMtOwE1C_fyF1b-cGCNMdhwDyQVfa7VHgjWE",
    description: "Traditional silk kurta in royal blue, perfect for festivals.",
    rating: 4.7,
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: 14,
    name: "Men's Polo Collar T-Shirt",
    price: 2369,
    category: "Men",
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQPy-VV7le_zST2ueGlPocuzOBI0Uxujs2XDvSpOWs9zYR5H5GeJmRoZwP8tTb22DrgqOIGOCUSd5gHoUqZg60hm3KgOYqkJflW-TpnNlM1c9dk3ok4DB_yaA",
    description: "Classic striped polo for a smart casual look.",
    rating: 4.3,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 15,
    name: "Men's Stretchable Formal Trousers",
    price: 2199,
    category: "Men",
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTjIjnGslpvI90--Mt5nao9eQq0OdwZVzMp_Ia-nuWiBWiRZKymrWnYQtEqgx91Jsl8e-FpFCLyHPDnER3a9rYUDe2PBec9n7krw-ZwE2IAh_puW_h9TxFw",
    description: "Tailored grey trousers for office wear.",
    rating: 4.5,
    sizes: ['30', '32', '34', '36', '38']
  },
  {
    id: 16,
    name: "Down Jacket for Men - Orange - Lightweight Packable MT500 -10°C",
    price: 5999,
    category: "Men",
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcT02ay8vwh9prs42NhK7ZcKbOHgBRT_i7zt8l8iZDVjr0049AF7AbXiiw7ACVoDWSMjMBZvXHD7Twt2phG6WouxNfERki99omXdSaVqd8xKAqRrGsMDcVilIQ",
    description: "Insulated puffer jacket to keep you warm in style.",
    rating: 4.8,
    sizes: ['M', 'L', 'XL', 'XXL']
  },
  {
    id: 17,
    name: "Milwaukee Leather Men's Classic Fashion Leather Jacket",
    price: 9999,
    category: "Men",
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTt3Bw-2yt_bmXp3N7HxTuqJXXfeCAV-UUXRZG7EJLRbPPQ5E87CxZ-ImYmuRQ3dpztszRHqBylz6jyhCbItO1dxpeCneaujLAKJxAWNxzmhv0OQMyapyoaAA",
    description: "Genuine leather biker jacket for an edgy look.",
    rating: 4.9,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 18,
    name: "Men's Official Jungle Book Indie Print Shirt",
    price: 2199,
    category: "Men",
    image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcStmm0aZl8_yxy7yTKAAG4BmMd0McSgRsLsGLklgEIGMEAcjEPS-I72N3Sh1qT2HjUChkiNXKUEwcnrSfr_AWumR8vh1zGhJRvwmgyIQzu6DG6odXVHUw0YEQs",
    description: "Relaxed fit printed shirt for vacations.",
    rating: 4.4,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 19,
    name: "Athletic Gym Shorts",
    price: 1299,
    category: "Men",
    image: "https://fuaark.com/cdn/shop/files/2in1ShortsGraphite_printed_6.jpg?v=1758007685&width=400",
    description: "Quick-dry shorts for intense workouts.",
    rating: 4.6,
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 20,
    name: "Levi's Men's Classic Slim Fit Mid-Rise Jeans",
    price: 5990,
    category: "Men",
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTN1geX5eNaXtvLkX7--H2CV60oeHQ8itW6OfJiNeJvkXIK2hwOBvnQj1OvdFWuQjlpv8rQDrSwMCDWUm7eHRJLNaa4tn1xg5ElWsURKnCQ",
    description: "MEN'S REDLOOP 511 NAVY BLUE SLIM FIT MID RISE JEANS.",
    rating: 5.0,
    sizes: ['38', '40', '42', '44']
  },

  // NEW WOMEN PRODUCTS
  {
    id: 21,
    name: "Embroidered Georgette Saree",
    price: 4500,
    category: "Women",
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQTRAbpHSZeg820mbY2QTd-FlPHfJGWfRB2UU1axLV-8OkZFxoo-EZE8-NCD7AMwAjCpT1zmfjFZX_ka2nwKX9IrcdAafyRmXcwtqqkN36GaJjlhokf-9GqwQ",
    description: "Black Embroidered Georgette Saree for Wedding & Party.",
    rating: 4.8,
    sizes: ['Free Size']
  },
  {
    id: 22,
    name: "Zuri Blue Embellished Blazer Dress",
    price: 3999,
    category: "Women",
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRH7YtL5RPe2I-bkaTc5pZ4GgxjYr_K0qdiq9BXHrrvTwHI62gwgQ4Dy1ETNECsg8wR4a6VD3rB_v9-hJKZZ8Gl7WknZl3Wd7ovFOIsv_F2hFpVI_tn6XI7_w",
    description: "A chic structured blazer dress in vivid blue print is uplifted by intricate metallic embroidery. Additionally,the fringe detail defines the bird motifs gracefully. Also trousers can be added this jacket on request.",
    rating: 4.7,
    sizes: ['XS', 'S', 'M', 'L']
  },
  {
    id: 23,
    name: "High-Waist Mom Jeans",
    price: 2499,
    category: "Women",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop",
    description: "Comfortable and trendy high-waist denim.",
    rating: 4.6,
    sizes: ['26', '28', '30', '32']
  },
  {
    id: 24,
    name: "Chic One Piece Dress",
    price: 1999,
    category: "Women",
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTVW8CaNROZCuOerixX5TtFX8J1Gak1DCh-gmpUrhY6CJ_F8vISQ3EiS1KrK0eML4EC5XjI7FJLXlZ4M4NkzlJULSl4OxfvG2pnR1-8eLY",
    description: "UNLEASH YOUR INNER GODESS WITH OUR BEACHY BREEZE ONE PIECE DRESSES AND GET CARRIED IN THE VACATION SPIRIT WITH STYLE.",
    rating: 5.0,
    sizes: ['S', 'M', 'L']
  },
  {
    id: 25,
    name: "Women's Oversized Batwing Long Sleeve Crewneck Side Slit Ribbed Knit Pullover Sweater Tops",
    price: 4899,
    category: "Women",
    image: "https://m.media-amazon.com/images/I/917H8JshYkL.jpg",
    description: "Cozy Oversized Sweater For Winter Layering.",
    rating: 4.9,
    sizes: ['S', 'M', 'L']
  },
  {
    id: 26,
    name: "Cotton Kurtis Combo",
    price: 1599,
    category: "Women",
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSLwkH2xWgm3pH6d96V7te3mvT3KTJVgbpnD3doaOZg8c9K97XOLs5iTXIuTi95NNluBH4S-TGbNT5igakg_0SKCXTEP_ODSvEYgG2l2i7X",
    description: "Set of 2 daily wear cotton kurtis.",
    rating: 4.5,
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: 27,
    name: "Red Satin Skirt",
    price: 1299,
    category: "Women",
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQtNMRSP7xdUvLGHgDU2ZR78Oj_GcT1Ce8S_sz4ub2YE7aBOdkqYbKV_CWyydzNuLT8ApCHYhsRq5CfMZYYsAkljxYnnwDPutVu2dO8T6_FWMNPWfbjHmbj",
    description: "A simple yet elegant skirt made from satin fabric. The skirt is cut in bias and gives a perfect fall to the a-line silhouette.",
    rating: 4.4,
    sizes: ['XS', 'S', 'M', 'L']
  },
  {
    id: 28,
    name: "Adidas Workout Leggings",
    price: 2299,
    category: "Women",
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRQ3kV-tRzLermqyEqfZtUHCfohfmsBZoTmnnsaoTwGUcwpRE76-rs6mw41ubEt9jO7AMEaBlIQjZyjF5oTv2ZH3TST6ycno6ZzhcQNpp8GGr_I0hi76MCCjw",
    description: "High-stretch leggings for yoga and running.",
    rating: 4.7,
    sizes: ['S', 'M', 'L', 'XL']
  },

  // NEW KIDS PRODUCTS
  {
    id: 29,
    name: "DENIM DUNGAREES",
    price: 1499,
    category: "Kids",
    image: "https://image.hm.com/assets/hm/70/31/7031e340392a7107692e994da5745998d27a7dbe.jpg?imwidth=1536",
    description: "Classic denim overalls for active kids.",
    rating: 4.8,
    sizes: ['2Y', '4Y', '6Y']
  },
  {
    id: 30,
    name: "Kids Winter Jacket MH500 Blue (7-15 Yrs) (Boys)",
    price: 1899,
    category: "Kids",
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcR3xY1pY1Z5w0CKuMtUhkBMKPlRu8ZBUazlCXINmattc6NQUPJeX5Wz0S56SQ00Z_zlNMCeQTrbh61EZo_ctU9Bj3P8IpGf0ZX3XbzCMRbTjiCzLvv8bwH8",
    description: "Keep your little one cozy, protected and super stylish this winter with the KUCHIPOO Boys Winter Jacket. Designed with a trendy pattern, this jacket features a soft padded exterior, full-front zipper, and a cute front badge for an adorable winter look. The high-insulation quilting provides superior warmth during cold days.",
    rating: 4.6,
    sizes: ['2Y', '4Y', '6Y', '8Y']
  },
  {
    id: 31,
    name: "Kuchipoo Boys Winter Puffer Jacket with Hood and front Pocket",
    price: 1199,
    category: "Kids",
    image: "https://m.media-amazon.com/images/I/71OJeblHKGL._SY741_.jpg",
    description: "Keep your little one cozy, protected and super stylish this winter with the KUCHIPOO Boys Hooded Puffer Jacket. Designed with a trendy pattern, this jacket features a soft padded exterior, full-front zipper, and a cute front badge for an adorable winter look. The high-insulation quilting provides superior warmth during cold days, while the hood offers extra protection from wind and chill.",
    rating: 4.9,
    sizes: ['2Y', '4Y', '6Y']
  },
  {
    id: 32,
    name: "YK Girls Hooded Self Design Sherpa Jacket",
    price: 1199,
    category: "Kids",
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTwT_c5Id7subhoNYeNaYlGcnQdUNGNLpUe3YMYojH_F_WLBe9CZh0DsnuCmuc2qNw-dBquINZTeHLueeLqlf--3aRyjvvsLtUP52QPdBMUHQGkbMzF5zjLLA",
    description: "Red Casual Sherpa jacket for girls Sherpa jacket, Long sleeves, Hemline Curved, Lining Polyester",
    rating: 4.7,
    sizes: ['2Y', '4Y', '6Y', '8Y']
  },
  {
    id: 33,
    name: "Mark & Mia Full Sleeves Co-ord Winter Night Suit with Heart Print & Kangaroo Pocket - White",
    price: 899,
    category: "Kids",
    image: "https://cdn.fcglcdn.com/brainbees/images/products/583x720/20603608a.webp",
    description: "Winter warm and cozy night suit.",
    rating: 4.5,
    sizes: ['2Y', '4Y', '6Y', '8Y', '10Y']
  },
  {
    id: 34,
    name: "Boys Black & Orange Printed Pure Cotton Clothing Set",
    price: 850,
    category: "Kids",
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRJzYtHOyAQiEaHHFvMD9f9tqzIkOafFDpP4npYk8FSc1dx-LDzQG_3uTojuJ8fR1WufZaRmwRrWXz012c1mxajjLKgYTDq7rrxjR91T_TWXMJU21JL0crq",
    description: "his clothing set consists of T-shirt and Trousers Black and orange printed T-shirt ,has a round neck, long sleeves Black and orange printed Trousers ,has a slip-on closure",
    rating: 4.6,
    sizes: ['4Y', '6Y', '8Y']
  },
  {
    id: 35,
    name: "Wonder Woman: Fierce",
    price: 450,
    category: "Kids",
    image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTbfZ96zPquGJBLwxobLN0nZfqiRkVEj-haLEYR7qkzCkhdMNKdivNhkG_I5O3d5o6uZwup7r3DqKy6KlsVb6N76CmPKDOVH45iK0I8x5y7iPFp_j8ZkVVj9g",
    description: "Cool Princess Diana print t-shirt",
    rating: 4.8,
    sizes: ['3Y', '5Y', '7Y', '9Y']
  },
  {
    id: 36,
    name: "Girls Floral Printed Ready to Wear Lehenga & Choli",
    price: 1550,
    category: "Kids",
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTzw4KZDY-EfvF1bd6V6QMTeRDNmUFvtpUqdDOkf0-4lk0wJGcHtkJrlRx3DHOmsZAGzgxNdFbd9mp0KIYTGX17oolHnvB6Afe4RLNq6a3zG2179jOOge7h",
    description: "Yellow and green printed lehenga choli, gotta patti Yellow and green printed ready to wear blouse, has a v-neck, short sleeves, yellow and green printed ready to wear lehenga, flared hem Yellow and green dupatta, border",
    rating: 5.0,
    sizes: ['4Y', '6Y', '8Y', '10Y']
  }
];

export const formatINR = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};
