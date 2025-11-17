// Loyalty Program
export const LOYALTY_ORDERS_FOR_FREE = 10;
export const LOYALTY_REWARD_EXPIRY_DAYS = 90;

// Order
export const DEFAULT_TAX_RATE = 0.19; // 19% VAT in Germany
export const MIN_ORDER_VALUE = 5.0;
export const DEFAULT_DELIVERY_FEE = 2.5;

// Pagination
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

// Stock
export const LOW_STOCK_THRESHOLD_MULTIPLIER = 1.5;
export const AUTO_ORDER_THRESHOLD_MULTIPLIER = 1.0;

// Time
export const ORDER_PREPARATION_BUFFER_MINUTES = 5;
export const AVERAGE_DELIVERY_TIME_MINUTES = 30;

// Validation
export const PASSWORD_MIN_LENGTH = 8;
export const PHONE_REGEX = /^\+?[1-9]\d{1,14}$/;
export const POSTAL_CODE_DE_REGEX = /^\d{5}$/;

// Session
export const JWT_EXPIRY = '7d';
export const REFRESH_TOKEN_EXPIRY = '30d';
export const SESSION_COOKIE_NAME = 'yemekci_session';

// Table
export const TABLE_RESERVATION_DURATION_MINUTES = 120;
export const TABLE_PASSWORD_LENGTH = 6;

// Push Notifications
export const VAPID_PUBLIC_KEY_PLACEHOLDER = 'YOUR_VAPID_PUBLIC_KEY';
export const NOTIFICATION_ICON = '/icons/icon-192x192.png';
export const NOTIFICATION_BADGE = '/icons/badge-72x72.png';
