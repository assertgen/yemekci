import {
  UserRole,
  OrderStatus,
  OrderType,
  PaymentMethod,
  PaymentStatus,
  ProductCategory,
  DiscountType,
  TableStatus,
  NotificationType,
} from '../enums';

// User & Authentication
export interface User {
  id: string;
  email: string;
  phone?: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Customer extends User {
  role: UserRole.CUSTOMER;
  loyaltyPoints: number;
  totalOrders: number;
  averageOrderValue: number;
  preferredDeliveryAddress?: Address;
}

export interface Staff extends User {
  role: UserRole.WAITER | UserRole.COOK | UserRole.COURIER | UserRole.MANAGER | UserRole.ADMIN;
  employeeId: string;
  usbKeyId?: string;
}

export interface Address {
  street: string;
  city: string;
  postalCode: string;
  country: string;
  apartmentNumber?: string;
  floor?: string;
  notes?: string;
}

// Products
export interface Product {
  id: string;
  name: string;
  description: string;
  category: ProductCategory;
  price: number;
  cost: number;
  imageUrl?: string;
  isAvailable: boolean;
  stockQuantity: number;
  minStockLevel: number;
  isHappyHourEligible: boolean;
  preparationTimeMinutes: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductVariant {
  id: string;
  productId: string;
  name: string;
  priceModifier: number;
}

// Menu & Promotions
export interface MenuBundle {
  id: string;
  name: string;
  description: string;
  products: MenuBundleProduct[];
  discountType: DiscountType;
  discountValue: number;
  isActive: boolean;
  validFrom?: Date;
  validUntil?: Date;
}

export interface MenuBundleProduct {
  productId: string;
  quantity: number;
  isFree?: boolean;
}

export interface HappyHour {
  id: string;
  name: string;
  dayOfWeek: number[];
  startTime: string;
  endTime: string;
  discountType: DiscountType;
  discountValue: number;
  applicableCategories: ProductCategory[];
  isActive: boolean;
}

// Orders
export interface Order {
  id: string;
  orderNumber: string;
  customerId?: string;
  customer?: Customer;
  type: OrderType;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  tax: number;
  deliveryFee: number;
  total: number;
  notes?: string;
  tableId?: string;
  deliveryAddress?: Address;
  estimatedDeliveryTime?: Date;
  actualDeliveryTime?: Date;
  waiterId?: string;
  courierId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  variants?: ProductVariant[];
  notes?: string;
  isComped: boolean;
}

// Tables
export interface Table {
  id: string;
  tableNumber: string;
  capacity: number;
  status: TableStatus;
  x: number;
  y: number;
  currentOrderId?: string;
  waiterId?: string;
}

// Payments
export interface Payment {
  id: string;
  orderId: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  transactionId?: string;
  splitPayments?: SplitPayment[];
  createdAt: Date;
}

export interface SplitPayment {
  id: string;
  paymentId: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  paidBy?: string;
}

// Loyalty Program
export interface LoyaltyReward {
  id: string;
  customerId: string;
  orderIds: string[];
  averageOrderValue: number;
  rewardedAt: Date;
  usedAt?: Date;
  expiresAt: Date;
}

// Notifications
export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  data?: Record<string, any>;
  isRead: boolean;
  createdAt: Date;
}

// Push Subscription
export interface PushSubscription {
  id: string;
  userId: string;
  endpoint: string;
  keys: {
    p256dh: string;
    auth: string;
  };
  createdAt: Date;
}

// Analytics & Reports
export interface SalesReport {
  period: string;
  totalOrders: number;
  totalRevenue: number;
  totalCost: number;
  totalProfit: number;
  averageOrderValue: number;
  topSellingProducts: ProductSales[];
  mostProfitableProducts: ProductSales[];
  unsoldProducts: Product[];
}

export interface ProductSales {
  product: Product;
  quantitySold: number;
  revenue: number;
  profit: number;
}

export interface CourierPerformance {
  courierId: string;
  courier: Staff;
  totalDeliveries: number;
  averageDeliveryTimeMinutes: number;
  onTimeDeliveryPercentage: number;
  rating: number;
}

export interface WaiterPerformance {
  waiterId: string;
  waiter: Staff;
  totalOrders: number;
  totalRevenue: number;
  averageOrderValue: number;
  upsellRate: number;
  rating: number;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// DTOs (Data Transfer Objects)
export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

export interface CreateOrderDto {
  customerId?: string;
  type: OrderType;
  items: CreateOrderItemDto[];
  tableId?: string;
  deliveryAddress?: Address;
  notes?: string;
  useTablePassword?: boolean;
}

export interface CreateOrderItemDto {
  productId: string;
  quantity: number;
  variantIds?: string[];
  notes?: string;
}

export interface UpdateOrderStatusDto {
  status: OrderStatus;
  notes?: string;
}
