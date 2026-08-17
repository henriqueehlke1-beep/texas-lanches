export type CategoryId = 'burgers' | 'portions' | 'combos' | 'drinks';

export interface Category {
  id: CategoryId;
  name: string;
  icon: string;
  description: string;
}

export interface AddonOption {
  id: string;
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  price: number;
  image: string;
  badge?: 'Mais Vendido' | 'Destaque' | 'Novo' | 'Especial da Casa' | 'Combo';
  rating?: number;
  preparationTime?: string;
  servesCount?: string;
  addons?: AddonOption[];
  allowSpecialInstructions?: boolean;
  ingredients?: string[];
}

export interface CartItemAddon {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  cartItemId: string;
  product: MenuItem;
  quantity: number;
  selectedAddons: CartItemAddon[];
  specialInstructions?: string;
  itemTotalPrice: number;
}

export type OrderType = 'delivery' | 'pickup';

export type PaymentMethod = 'pix' | 'cartao_credito' | 'cartao_debito' | 'dinheiro';

export interface CustomerDetails {
  name: string;
  phone: string;
  orderType: OrderType;
  // Delivery address
  street: string;
  number: string;
  neighborhood: string;
  complement?: string;
  reference?: string;
  // Payment
  paymentMethod: PaymentMethod;
  needChangeFor?: string;
  orderNotes?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tag: string;
}
