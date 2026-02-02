
export enum ProductType {
  MORTAR = 'mortar',
  BRICK = 'brick'
}

export interface Product {
  sku: string;
  type: ProductType;
  name: string;
  brand: string;
  category: string;
  subCategory?: string;
  package_kg?: number;
  density_kg_per_m3?: number;
  pieces_per_sqm?: number;
  spec?: string;
  image_url: string;
  pallet_capacity: number;
  available_colors?: string[];
}

export interface CalculationResult {
  totalQuantity: number;
  unit: string;
  pallets: number;
  areaM2: number;
  weightKg: number;
}

export interface Order {
  id: string;
  product: Product;
  quantity: number;
  pallets: number;
  area?: number;
  thickness?: number;
  color?: string;
  address: string;
  contact: string;
  timestamp: string;
}

export enum BotStep {
  SELECT_SERIES,
  SELECT_CATEGORY, // New: For Brick categorization
  SELECT_PRODUCT,
  SELECT_COLOR,    // New: Final step for bricks
  INPUT_MODE,
  INPUT_VALUE,
  INPUT_THICKNESS,
  CONFIRM_CALCULATION,
  INPUT_ORDER_DETAILS,
  ORDER_SUMMARY
}
