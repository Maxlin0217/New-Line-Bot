
import { Product, ProductType, CalculationResult } from '../types';
import { PING_TO_M2, LOSS_FACTOR } from '../constants';

export const calculateUsage = (
  product: Product,
  ping: number,
  thicknessCm: number = 0
): CalculationResult => {
  const areaM2 = ping * PING_TO_M2;
  let totalQuantity = 0;
  let unit = "";
  let weightKg = 0;

  if (product.type === ProductType.MORTAR) {
    // Volume = Area * Thickness
    const volumeM3 = areaM2 * (thicknessCm / 100);
    weightKg = volumeM3 * (product.density_kg_per_m3 || 1600) * LOSS_FACTOR;
    totalQuantity = Math.ceil(weightKg / (product.package_kg || 40));
    unit = "包";
  } else {
    // Pieces = Area * Pieces_per_sqm
    totalQuantity = Math.ceil(areaM2 * (product.pieces_per_sqm || 50) * LOSS_FACTOR);
    unit = "塊";
  }

  const pallets = Math.ceil(totalQuantity / product.pallet_capacity);

  return {
    totalQuantity,
    unit,
    pallets,
    areaM2,
    weightKg
  };
};

export const calculatePalletsFromBags = (product: Product, bags: number): number => {
  return Math.ceil(bags / product.pallet_capacity);
};
