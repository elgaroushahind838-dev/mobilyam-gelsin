import type { Measurement, Order, Product, ProductSubtype, WeddingPackage } from "../types";

export type OrderInput = Omit<Order, "id" | "createdAt" | "completedAt" | "status" | "address" | "notes" | "origin" | "needsReview" | "reviewReason" | "lockedFields" | "whatsappOwned"> & {
  status?: Order["status"];
  address?: string;
  notes?: string;
  completedAt?: string | null;
  origin?: Order["origin"];
  needsReview?: boolean;
  reviewReason?: string;
  lockedFields?: string[];
  whatsappOwned?: string[];
  fromWhatsapp?: boolean;
};

export type MeasurementInput = Omit<Measurement, "id" | "createdAt" | "status" | "origin" | "needsReview" | "lockedFields" | "whatsappOwned"> & {
  status?: Measurement["status"];
  origin?: Measurement["origin"];
  needsReview?: boolean;
  reviewReason?: string;
  lockedFields?: string[];
  whatsappOwned?: string[];
  fromWhatsapp?: boolean;
};

export type ProductInput = Omit<Product, "id" | "createdAt" | "slug"> & { slug?: string };

export type ListPage = { limit: number; offset: number; q: string };

export type DashboardSummary = {
  activeOrders: number;
  pendingMeasurements: number;
  monthRevenue: number;
};

export interface Store {
  listProducts(): Promise<Product[]>;
  listProductsPage(page: ListPage): Promise<{ products: Product[]; total: number }>;
  productCounts(): Promise<{ total: number; byCategory: Record<string, number> }>;
  getProduct(idOrSlug: string): Promise<Product | null>;
  createProduct(input: ProductInput): Promise<Product>;
  updateProduct(id: string, input: ProductInput): Promise<Product | null>;
  updateProductTranslations(id: string, translations: Pick<Product, "nameEn" | "nameAr" | "descriptionEn" | "descriptionAr">): Promise<Product | null>;
  deleteProduct(id: string): Promise<boolean>;
  listOrders(): Promise<Order[]>;
  listOrdersPage(page: ListPage & { status?: Order["status"] }): Promise<{ orders: Order[]; total: number }>;
  createOrder(input: OrderInput): Promise<Order>;
  updateOrder(id: string, input: Partial<OrderInput> & { status?: Order["status"] }): Promise<Order | null>;
  completeOrder(id: string): Promise<Order | null>;
  deleteOrder(id: string): Promise<boolean>;
  listSubtypes(roomSlug?: string): Promise<ProductSubtype[]>;
  createSubtype(input: Omit<ProductSubtype, "id">): Promise<ProductSubtype>;
  updateSubtype(id: string, input: Omit<ProductSubtype, "id">): Promise<ProductSubtype | null>;
  deleteSubtype(id: string): Promise<boolean>;
  listPackages(): Promise<WeddingPackage[]>;
  getPackage(idOrSlug: string): Promise<WeddingPackage | null>;
  createPackage(input: Omit<WeddingPackage, "id" | "createdAt">): Promise<WeddingPackage>;
  updatePackage(id: string, input: Omit<WeddingPackage, "id" | "createdAt">): Promise<WeddingPackage | null>;
  deletePackage(id: string): Promise<boolean>;
  listMeasurements(): Promise<Measurement[]>;
  listMeasurementsPage(page: ListPage): Promise<{ measurements: Measurement[]; total: number }>;
  dashboardSummary(): Promise<DashboardSummary>;
  createMeasurement(input: MeasurementInput): Promise<Measurement>;
  updateMeasurement(id: string, input: MeasurementInput): Promise<Measurement | null>;
  deleteMeasurement(id: string): Promise<boolean>;
}
