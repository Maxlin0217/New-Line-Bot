
import { Product, ProductType } from './types';

export const BRICK_COLORS = ["水泥原色", "紅色", "黃色", "綠色", "黑色", "咖啡色"];
export const GRASS_BRICK_COLORS = ["水泥原色", "綠色"];

export const PRODUCTS: Product[] = [
  // --- 🏗️ 上好牌砂漿系列 ---
  {
    sku: "T-20-40",
    type: ProductType.MORTAR,
    name: "T-20 打底砂漿 (40kg)",
    brand: "民峰建材",
    category: "上好牌砂漿系列",
    package_kg: 40,
    spec: "40kg/包 (打底專用)",
    density_kg_per_m3: 1600,
    pallet_capacity: 35,
    image_url: "https://www.mfgroup.com.tw/archive/image/product3/images/17f476f7609b3dfb.png?v=1"
  },
  {
    sku: "T-20-20",
    type: ProductType.MORTAR,
    name: "T-20 打底砂漿 (20kg)",
    brand: "民峰建材",
    category: "上好牌砂漿系列",
    package_kg: 20,
    spec: "20kg/包 (打底專用-精巧裝)",
    density_kg_per_m3: 1600,
    pallet_capacity: 60,
    image_url: "https://www.mfgroup.com.tw/archive/image/product3/images/17f476f7609b3dfb.png?v=1"
  },
  {
    sku: "T-40-40",
    type: ProductType.MORTAR,
    name: "T-40 粉光砂漿 (40kg)",
    brand: "民峰建材",
    category: "上好牌砂漿系列",
    package_kg: 40,
    spec: "40kg/包 (粉光/細飾專用)",
    density_kg_per_m3: 1600,
    pallet_capacity: 35,
    image_url: "https://www.mfgroup.com.tw/archive/image/product3/images/923c94386260b53e.png?v=1"
  },
  {
    sku: "T-40-20",
    type: ProductType.MORTAR,
    name: "T-40 粉光砂漿 (20kg)",
    brand: "民峰建材",
    category: "上好牌砂漿系列",
    package_kg: 20,
    spec: "20kg/包 (粉光/細飾專用-精巧裝)",
    density_kg_per_m3: 1600,
    pallet_capacity: 60,
    image_url: "https://www.mfgroup.com.tw/archive/image/product3/images/923c94386260b53e.png?v=1"
  },
  {
    sku: "PROD-300",
    type: ProductType.MORTAR,
    name: "上好牌 磁磚黏著劑 (25kg)",
    brand: "民峰建材",
    category: "上好牌砂漿系列",
    package_kg: 25,
    spec: "25kg/包 (SUNHOW 強化黏著)",
    density_kg_per_m3: 1500,
    pallet_capacity: 50,
    image_url: "https://www.mfgroup.com.tw/archive/image/product3/images/982c78a05156641b.png?v=1"
  },

  // --- 🧩 高壓連鎖磚系列 (坦克磚) ---
  {
    sku: "IL-BN6",
    type: ProductType.BRICK,
    name: "BN6 連鎖磚",
    brand: "民峰建材",
    category: "高壓連鎖磚系列",
    subCategory: "標準型連鎖磚",
    spec: "11x23x6 cm",
    pieces_per_sqm: 40.00,
    pallet_capacity: 400,
    image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/2Y2A7751.jpg?v=1",
    available_colors: BRICK_COLORS
  },
  {
    sku: "IL-JR6",
    type: ProductType.BRICK,
    name: "九如磚 (6cm)",
    brand: "民峰建材",
    category: "高壓連鎖磚系列",
    subCategory: "九如系列",
    spec: "12x24x6 cm",
    pieces_per_sqm: 35.00,
    pallet_capacity: 350,
    image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/2Y2A7751.jpg?v=1",
    available_colors: BRICK_COLORS
  },
  {
    sku: "IL-JR8",
    type: ProductType.BRICK,
    name: "九如磚 (8cm)",
    brand: "民峰建材",
    category: "高壓連鎖磚系列",
    subCategory: "九如系列",
    spec: "12x24x8 cm",
    pieces_per_sqm: 35.00,
    pallet_capacity: 280,
    image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/2Y2A7751.jpg?v=1",
    available_colors: BRICK_COLORS
  },
  {
    sku: "IL-GL",
    type: ProductType.BRICK,
    name: "吉利磚",
    brand: "民峰建材",
    category: "高壓連鎖磚系列",
    subCategory: "標準型連鎖磚",
    spec: "12x12x6 cm",
    pieces_per_sqm: 70.00,
    pallet_capacity: 700,
    image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/2Y2A7751.jpg?v=1",
    available_colors: BRICK_COLORS
  },
  {
    sku: "IL-BX",
    type: ProductType.BRICK,
    name: "八仙磚",
    brand: "民峰建材",
    category: "高壓連鎖磚系列",
    subCategory: "景觀連鎖磚",
    spec: "24x24x6 cm",
    pieces_per_sqm: 17.50,
    pallet_capacity: 175,
    image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/2Y2A7751.jpg?v=1",
    available_colors: BRICK_COLORS
  },
  {
    sku: "IL-RX",
    type: ProductType.BRICK,
    name: "人形磚",
    brand: "民峰建材",
    category: "高壓連鎖磚系列",
    subCategory: "造型連鎖磚",
    spec: "16.3x19.8x8 cm",
    pieces_per_sqm: 36.00,
    pallet_capacity: 360,
    image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/2Y2A7751.jpg?v=1",
    available_colors: BRICK_COLORS
  },
  {
    sku: "IL-GZ",
    type: ProductType.BRICK,
    name: "工字磚",
    brand: "民峰建材",
    category: "高壓連鎖磚系列",
    subCategory: "工字型系列",
    spec: "20.4x17.7x6 cm",
    pieces_per_sqm: 35.45,
    pallet_capacity: 350,
    image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/2Y2A7751.jpg?v=1",
    available_colors: BRICK_COLORS
  },
  {
    sku: "IL-YA",
    type: ProductType.BRICK,
    name: "YA磚",
    brand: "民峰建材",
    category: "高壓連鎖磚系列",
    subCategory: "造型連鎖磚",
    spec: "20x18x8 cm",
    pieces_per_sqm: 39.20,
    pallet_capacity: 390,
    image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/2Y2A7751.jpg?v=1",
    available_colors: BRICK_COLORS
  },

  // --- 🌊 透水磚系列 - 長方形 ---
  { sku: "PB-1D6", type: ProductType.BRICK, name: "透水磚 1D6", brand: "民峰建材", category: "透水磚系列", subCategory: "長方形透水磚", spec: "10x15x6 cm", pieces_per_sqm: 66.67, pallet_capacity: 600, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-211", type: ProductType.BRICK, name: "透水磚 211", brand: "民峰建材", category: "透水磚系列", subCategory: "長方形透水磚", spec: "10x20x10 cm", pieces_per_sqm: 50.00, pallet_capacity: 250, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-216", type: ProductType.BRICK, name: "透水磚 216", brand: "民峰建材", category: "透水磚系列", subCategory: "長方形透水磚", spec: "10x20x6 cm", pieces_per_sqm: 50.00, pallet_capacity: 500, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-218", type: ProductType.BRICK, name: "透水磚 218", brand: "民峰建材", category: "透水磚系列", subCategory: "長方形透水磚", spec: "10x20x8 cm", pieces_per_sqm: 50.00, pallet_capacity: 400, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-1B6", type: ProductType.BRICK, name: "透水磚 1B6", brand: "民峰建材", category: "透水磚系列", subCategory: "長方形透水磚", spec: "12.5x25x6 cm", pieces_per_sqm: 32.00, pallet_capacity: 320, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-2C6", type: ProductType.BRICK, name: "透水磚 2C6", brand: "民峰建材", category: "透水磚系列", subCategory: "長方形透水磚", spec: "15x25x6 cm", pieces_per_sqm: 26.67, pallet_capacity: 260, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-2B8", type: ProductType.BRICK, name: "透水磚 2B8", brand: "民峰建材", category: "透水磚系列", subCategory: "長方形透水磚", spec: "24x36x8 cm", pieces_per_sqm: 11.57, pallet_capacity: 100, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-3A6", type: ProductType.BRICK, name: "透水磚 3A6", brand: "民峰建材", category: "透水磚系列", subCategory: "長方形透水磚", spec: "15x30x6 cm", pieces_per_sqm: 22.22, pallet_capacity: 220, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-366", type: ProductType.BRICK, name: "透水磚 366", brand: "民峰建材", category: "透水磚系列", subCategory: "長方形透水磚", spec: "30x60x6 cm", pieces_per_sqm: 5.56, pallet_capacity: 55, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-368", type: ProductType.BRICK, name: "透水磚 368", brand: "民峰建材", category: "透水磚系列", subCategory: "長方形透水磚", spec: "30x60x8 cm", pieces_per_sqm: 5.56, pallet_capacity: 45, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-425", type: ProductType.BRICK, name: "透水磚 425", brand: "民峰建材", category: "透水磚系列", subCategory: "長方形透水磚", spec: "29x44x5.5 cm", pieces_per_sqm: 7.84, pallet_capacity: 80, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-426", type: ProductType.BRICK, name: "透水磚 426", brand: "民峰建材", category: "透水磚系列", subCategory: "長方形透水磚", spec: "20x40x6 cm", pieces_per_sqm: 12.50, pallet_capacity: 125, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-428", type: ProductType.BRICK, name: "透水磚 428", brand: "民峰建材", category: "透水磚系列", subCategory: "長方形透水磚", spec: "20x40x8 cm", pieces_per_sqm: 12.50, pallet_capacity: 100, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-438", type: ProductType.BRICK, name: "透水磚 438", brand: "民峰建材", category: "透水磚系列", subCategory: "長方形透水磚", spec: "30x40x8 cm", pieces_per_sqm: 8.33, pallet_capacity: 80, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },

  // --- 🌊 透水磚系列 - 正方形 ---
  { sku: "PB-0A6", type: ProductType.BRICK, name: "透水磚 0A6", brand: "民峰建材", category: "透水磚系列", subCategory: "正方形透水磚", spec: "8x8x6 cm", pieces_per_sqm: 156.25, pallet_capacity: 1500, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-111", type: ProductType.BRICK, name: "透水磚 111", brand: "民峰建材", category: "透水磚系列", subCategory: "正方形透水磚", spec: "10x10x10 cm", pieces_per_sqm: 100.00, pallet_capacity: 500, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-116", type: ProductType.BRICK, name: "透水磚 116", brand: "民峰建材", category: "透水磚系列", subCategory: "正方形透水磚", spec: "10x10x6 cm", pieces_per_sqm: 100.00, pallet_capacity: 1000, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-118", type: ProductType.BRICK, name: "透水磚 118", brand: "民峰建材", category: "透水磚系列", subCategory: "正方形透水磚", spec: "10x10x8 cm", pieces_per_sqm: 100.00, pallet_capacity: 800, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-1A6", type: ProductType.BRICK, name: "透水磚 1A6", brand: "民峰建材", category: "透水磚系列", subCategory: "正方形透水磚", spec: "12.5x12.5x6 cm", pieces_per_sqm: 64.00, pallet_capacity: 640, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-156", type: ProductType.BRICK, name: "透水磚 156", brand: "民峰建材", category: "透水磚系列", subCategory: "正方形透水磚", spec: "15x15x6 cm", pieces_per_sqm: 44.44, pallet_capacity: 440, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-223", type: ProductType.BRICK, name: "透水磚 223", brand: "民峰建材", category: "透水磚系列", subCategory: "正方形透水磚", spec: "20x20x3 cm", pieces_per_sqm: 25.00, pallet_capacity: 500, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-226", type: ProductType.BRICK, name: "透水磚 226", brand: "民峰建材", category: "透水磚系列", subCategory: "正方形透水磚", spec: "20x20x6 cm", pieces_per_sqm: 25.00, pallet_capacity: 250, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-228", type: ProductType.BRICK, name: "透水磚 228", brand: "民峰建材", category: "透水磚系列", subCategory: "正方形透水磚", spec: "20x20x8 cm", pieces_per_sqm: 25.00, pallet_capacity: 200, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-2A6", type: ProductType.BRICK, name: "透水磚 2A6", brand: "民峰建材", category: "透水磚系列", subCategory: "正方形透水磚", spec: "24x24x6 cm", pieces_per_sqm: 17.36, pallet_capacity: 170, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-2A8", type: ProductType.BRICK, name: "透水磚 2A8", brand: "民峰建材", category: "透水磚系列", subCategory: "正方形透水磚", spec: "24x24x8 cm", pieces_per_sqm: 17.36, pallet_capacity: 140, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-256", type: ProductType.BRICK, name: "透水磚 256", brand: "民峰建材", category: "透水磚系列", subCategory: "正方形透水磚", spec: "25x25x6 cm", pieces_per_sqm: 16.00, pallet_capacity: 160, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-333", type: ProductType.BRICK, name: "透水磚 333", brand: "民峰建材", category: "透水磚系列", subCategory: "正方形透水磚", spec: "30x30x3 cm", pieces_per_sqm: 11.12, pallet_capacity: 220, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-336", type: ProductType.BRICK, name: "透水磚 336", brand: "民峰建材", category: "透水磚系列", subCategory: "正方形透水磚", spec: "30x30x6 cm", pieces_per_sqm: 11.12, pallet_capacity: 110, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-338", type: ProductType.BRICK, name: "透水磚 338", brand: "民峰建材", category: "透水磚系列", subCategory: "正方形透水磚", spec: "30x30x8 cm", pieces_per_sqm: 11.12, pallet_capacity: 80, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },
  { sku: "PB-446", type: ProductType.BRICK, name: "透水磚 446", brand: "民峰建材", category: "透水磚系列", subCategory: "正方形透水磚", spec: "40x40x6 cm", pieces_per_sqm: 6.25, pallet_capacity: 60, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/S__34430992.jpg?v=1", available_colors: BRICK_COLORS },

  // --- 🌿 植草磚系列 ---
  { sku: "GB-L", type: ProductType.BRICK, name: "大植草磚", brand: "民峰建材", category: "植草磚系列", subCategory: "標準型植草磚", spec: "40x60x11 cm", pieces_per_sqm: 4.16, pallet_capacity: 40, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/2Y2A7704.jpg?v=1", available_colors: GRASS_BRICK_COLORS },
  { sku: "GB-M", type: ProductType.BRICK, name: "中植草磚", brand: "民峰建材", category: "植草磚系列", subCategory: "標準型植草磚", spec: "30x40x11 cm", pieces_per_sqm: 8.33, pallet_capacity: 80, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/2Y2A7704.jpg?v=1", available_colors: GRASS_BRICK_COLORS },
  { sku: "GB-S", type: ProductType.BRICK, name: "小植草磚", brand: "民峰建材", category: "植草磚系列", subCategory: "標準型植草磚", spec: "20x30x11 cm", pieces_per_sqm: 16.67, pallet_capacity: 120, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/2Y2A7704.jpg?v=1", available_colors: GRASS_BRICK_COLORS },
  { sku: "GB-2H6", type: ProductType.BRICK, name: "雙孔植草磚 (6cm)", brand: "民峰建材", category: "植草磚系列", subCategory: "特殊型植草磚", spec: "24x24x6 cm", pieces_per_sqm: 17.50, pallet_capacity: 175, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/2Y2A7704.jpg?v=1", available_colors: GRASS_BRICK_COLORS },
  { sku: "GB-2H8", type: ProductType.BRICK, name: "雙孔植草磚 (8cm)", brand: "民峰建材", category: "植草磚系列", subCategory: "特殊型植草磚", spec: "24x24x8 cm", pieces_per_sqm: 17.50, pallet_capacity: 150, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/2Y2A7704.jpg?v=1", available_colors: GRASS_BRICK_COLORS },
  { sku: "GB-SOLID", type: ProductType.BRICK, name: "實心植草磚", brand: "民峰建材", category: "植草磚系列", subCategory: "特殊型植草磚", spec: "18.5x18.5x10 cm", pieces_per_sqm: 29.00, pallet_capacity: 200, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/2Y2A7704.jpg?v=1", available_colors: GRASS_BRICK_COLORS },
  { sku: "GB-1", type: ProductType.BRICK, name: "GB1 植草磚", brand: "民峰建材", category: "植草磚系列", subCategory: "特殊型植草磚", spec: "24.8x24.8x8 cm", pieces_per_sqm: 16.00, pallet_capacity: 160, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/2Y2A7704.jpg?v=1", available_colors: GRASS_BRICK_COLORS },
  { sku: "GB-ROUND", type: ProductType.BRICK, name: "圓緣植草磚", brand: "民峰建材", category: "植草磚系列", subCategory: "特殊型植草磚", spec: "30x30x8 cm", pieces_per_sqm: 11.12, pallet_capacity: 110, image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/2Y2A7704.jpg?v=1", available_colors: GRASS_BRICK_COLORS },

  // --- 🏰 百歲磚系列 ---
  {
    sku: "BW-40",
    type: ProductType.BRICK,
    name: "百歲磚 (護坡專用)",
    brand: "民峰建材",
    category: "百歲磚系列",
    subCategory: "護坡百歲磚",
    spec: "40x20x20 cm",
    pieces_per_sqm: 12.5,
    pallet_capacity: 80,
    image_url: "https://www.mfgroup.com.tw/archive/image/product2/images/2Y2A7815.jpg?v=1",
    available_colors: ["灰色", "紅色", "咖啡色"]
  }
];

export const LOSS_FACTOR = 1.05;
export const PING_TO_M2 = 3.305785;
