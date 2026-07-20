export type ProductCategory = "masculino" | "feminino" | "unissex";

export interface ProductImage {
  url: string;
  order: number;
}

export interface ProductSize {
  size: string;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  description: string;
  price: number;
  salePrice: number | null;
  isFeatured: boolean;
  isNew: boolean;
  isSale: boolean;
  isActive: boolean;
  images: ProductImage[];
  sizes: ProductSize[];
  /** Hue used by the mock image placeholder; irrelevant once real photos exist. */
  accentColor: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string | null;
  linkUrl: string;
  linkLabel: string;
  order: number;
  isActive: boolean;
  accentColor: string;
}

export interface CartItem {
  productId: string;
  name: string;
  brand: string;
  size: string;
  quantity: number;
  unitPrice: number;
  accentColor: string;
  imageUrl: string | null;
}

export type OrderStatus =
  | "novo"
  | "em_atendimento"
  | "confirmado"
  | "enviado"
  | "concluido"
  | "cancelado";

export interface OrderItem {
  id: string;
  productId: string | null;
  productName: string;
  brand: string;
  size: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  status: OrderStatus;
  totalAmount: number;
  notes: string | null;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}

export type ExpenseCategory = "fornecedor" | "aluguel" | "marketing" | "operacional" | "outro";

export interface Expense {
  id: string;
  description: string;
  category: ExpenseCategory;
  amount: number;
  date: string;
}

export interface MonthlyFinance {
  /** "2026-07" — sort key */
  month: string;
  /** "Jul/26" — display label */
  label: string;
  revenue: number;
  expenses: number;
}

export interface FinanceOverview {
  totalRevenue: number;
  totalExpenses: number;
  profit: number;
  monthly: MonthlyFinance[];
  expensesList: Expense[];
}
