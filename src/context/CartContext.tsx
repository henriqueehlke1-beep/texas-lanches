import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, CartItemAddon, MenuItem, CustomerDetails, PaymentMethod } from '../types';
import { RestaurantConfig, initialRestaurantConfig } from '../config/restaurantConfig';

interface CartContextType {
  items: CartItem[];
  addItem: (product: MenuItem, quantity?: number, selectedAddons?: CartItemAddon[], specialInstructions?: string) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  removeItem: (cartItemId: string) => void;
  clearCart: () => void;
  totalItemsCount: number;
  subtotal: number;
  deliveryFee: number;
  discountAmount: number;
  finalTotal: number;
  
  // Coupon
  appliedCoupon: string | null;
  couponError: string | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  
  // Drawer state
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  
  // Selected product for customization modal
  selectedProductForModal: MenuItem | null;
  setSelectedProductForModal: (product: MenuItem | null) => void;
  
  // Customer Details
  customerDetails: CustomerDetails;
  updateCustomerDetails: (details: Partial<CustomerDetails>) => void;
  
  // Restaurant config (editable)
  config: RestaurantConfig;
  updateConfig: (newConfig: Partial<RestaurantConfig>) => void;
  
  // WhatsApp order sender
  generateWhatsAppMessage: () => string;
  sendWhatsAppOrder: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const LOCAL_STORAGE_CART_KEY = 'texas_lanches_cart_v1';
const LOCAL_STORAGE_CUSTOMER_KEY = 'texas_lanches_customer_v1';
const LOCAL_STORAGE_CONFIG_KEY = 'texas_lanches_config_v1';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Cart Items
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // UI state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProductForModal, setSelectedProductForModal] = useState<MenuItem | null>(null);

  // Restaurant config
  const [config, setConfig] = useState<RestaurantConfig>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_CONFIG_KEY);
      return saved ? JSON.parse(saved) : initialRestaurantConfig;
    } catch {
      return initialRestaurantConfig;
    }
  });

  // Coupon
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);

  // Customer Details
  const [customerDetails, setCustomerDetails] = useState<CustomerDetails>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_CUSTOMER_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return {
      name: '',
      phone: '',
      orderType: 'delivery',
      street: '',
      number: '',
      neighborhood: '',
      complement: '',
      reference: '',
      paymentMethod: 'pix',
      needChangeFor: '',
      orderNotes: '',
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_CART_KEY, JSON.stringify(items));
    } catch (e) {
      console.error(e);
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_CUSTOMER_KEY, JSON.stringify(customerDetails));
    } catch (e) {
      console.error(e);
    }
  }, [customerDetails]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_CONFIG_KEY, JSON.stringify(config));
    } catch (e) {
      console.error(e);
    }
  }, [config]);

  const updateConfig = (newConfig: Partial<RestaurantConfig>) => {
    setConfig(prev => ({ ...prev, ...newConfig }));
  };

  const updateCustomerDetails = (details: Partial<CustomerDetails>) => {
    setCustomerDetails(prev => ({ ...prev, ...details }));
  };

  // Add Item to Cart
  const addItem = (
    product: MenuItem,
    quantity = 1,
    selectedAddons: CartItemAddon[] = [],
    specialInstructions = ''
  ) => {
    const addonsPrice = selectedAddons.reduce((acc, addon) => acc + addon.price, 0);
    const unitPrice = product.price + addonsPrice;
    
    const addonsKey = selectedAddons
      .map(a => a.id)
      .sort()
      .join('-');
    const cartItemId = `${product.id}_${addonsKey}_${encodeURIComponent(specialInstructions.trim())}`;

    setItems(prevItems => {
      const existingIndex = prevItems.findIndex(item => item.cartItemId === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prevItems];
        const newQty = updated[existingIndex].quantity + quantity;
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQty,
          itemTotalPrice: unitPrice * newQty,
        };
        return updated;
      } else {
        return [
          ...prevItems,
          {
            cartItemId,
            product,
            quantity,
            selectedAddons,
            specialInstructions: specialInstructions.trim() || undefined,
            itemTotalPrice: unitPrice * quantity,
          },
        ];
      }
    });

    setIsCartOpen(true);
  };

  const updateQuantity = (cartItemId: string, delta: number) => {
    setItems(prev => {
      return prev
        .map(item => {
          if (item.cartItemId === cartItemId) {
            const newQty = item.quantity + delta;
            if (newQty <= 0) return null;
            const addonsPrice = item.selectedAddons.reduce((acc, a) => acc + a.price, 0);
            const unitPrice = item.product.price + addonsPrice;
            return {
              ...item,
              quantity: newQty,
              itemTotalPrice: unitPrice * newQty,
            };
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null);
    });
  };

  const removeItem = (cartItemId: string) => {
    setItems(prev => prev.filter(item => item.cartItemId !== cartItemId));
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
    setCouponError(null);
  };

  // Calculations
  const totalItemsCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce((acc, item) => acc + item.itemTotalPrice, 0);

  // Delivery fee logic
  const isFreeDelivery = config.freeDeliveryThreshold
    ? subtotal >= config.freeDeliveryThreshold
    : false;
  const deliveryFee = customerDetails.orderType === 'pickup' ? 0 : (isFreeDelivery ? 0 : config.deliveryFee);

  // Coupon calculation
  let discountAmount = 0;
  if (appliedCoupon) {
    const couponObj = config.availableCoupons.find(c => c.code.toUpperCase() === appliedCoupon.toUpperCase());
    if (couponObj) {
      if (couponObj.discountPercent) {
        discountAmount = (subtotal * couponObj.discountPercent) / 100;
      } else if (couponObj.discountFixed) {
        discountAmount = Math.min(couponObj.discountFixed, subtotal);
      }
    }
  }

  const applyCoupon = (code: string): boolean => {
    setCouponError(null);
    const cleanCode = code.trim().toUpperCase();
    const found = config.availableCoupons.find(c => c.code.toUpperCase() === cleanCode);
    if (!found) {
      setCouponError('Cupom inválido ou expirado.');
      return false;
    }
    if (found.minOrderValue && subtotal < found.minOrderValue) {
      setCouponError(`Valor mínimo para este cupom é R$ ${found.minOrderValue.toFixed(2).replace('.', ',')}.`);
      return false;
    }
    setAppliedCoupon(found.code);
    return true;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponError(null);
  };

  const finalTotal = Math.max(0, subtotal - discountAmount + deliveryFee);

  // WhatsApp Message Generator
  const formatMoney = (value: number) => `R$ ${value.toFixed(2).replace('.', ',')}`;

  const paymentLabels: Record<PaymentMethod, string> = {
    pix: 'PIX (Chave enviada no WhatsApp)',
    cartao_credito: 'Cartão de Crédito (Levar maquininha)',
    cartao_debito: 'Cartão de Débito (Levar maquininha)',
    dinheiro: 'Dinheiro',
  };

  const generateWhatsAppMessage = (): string => {
    let msg = `*🍔 NOVO PEDIDO - TEXAS LANCHES 🍔*\n\n`;
    
    msg += `*DADOS DO CLIENTE:*\n`;
    msg += `👤 *Nome:* ${customerDetails.name || 'Não informado'}\n`;
    msg += `📱 *Telefone:* ${customerDetails.phone || 'Não informado'}\n`;
    msg += `📦 *Tipo de Pedido:* ${customerDetails.orderType === 'delivery' ? '🛵 Entrega (Delivery)' : '🏬 Retirada no Balcão'}\n`;
    
    if (customerDetails.orderType === 'delivery') {
      msg += `📍 *Endereço:* ${customerDetails.street}, ${customerDetails.number}`;
      if (customerDetails.complement) msg += ` - Compl: ${customerDetails.complement}`;
      msg += `\n🏘️ *Bairro:* ${customerDetails.neighborhood || 'Não informado'}\n`;
      if (customerDetails.reference) msg += `📌 *Ponto de Ref:* ${customerDetails.reference}\n`;
    }
    
    msg += `\n----------------------------------\n`;
    msg += `*ITENS DO PEDIDO (${totalItemsCount} item${totalItemsCount > 1 ? 's' : ''}):*\n\n`;

    items.forEach((item, index) => {
      msg += `${index + 1}. *${item.quantity}x ${item.product.name}* - ${formatMoney(item.itemTotalPrice)}\n`;
      if (item.selectedAddons.length > 0) {
        msg += `   ➕ *Adicionais:* ${item.selectedAddons.map(a => `${a.name} (+${formatMoney(a.price)})`).join(', ')}\n`;
      }
      if (item.specialInstructions) {
        msg += `   📝 *Obs:* ${item.specialInstructions}\n`;
      }
      msg += `\n`;
    });

    msg += `----------------------------------\n`;
    msg += `*RESUMO DOS VALORES:*\n`;
    msg += `• *Subtotal:* ${formatMoney(subtotal)}\n`;
    
    if (customerDetails.orderType === 'delivery') {
      if (deliveryFee === 0) {
        msg += `• *Taxa de Entrega:* GRÁTIS 🎉\n`;
      } else {
        msg += `• *Taxa de Entrega:* ${formatMoney(deliveryFee)}\n`;
      }
    }
    
    if (appliedCoupon && discountAmount > 0) {
      msg += `• *Desconto (${appliedCoupon}):* -${formatMoney(discountAmount)}\n`;
    }
    
    msg += `• *TOTAL DO PEDIDO:* *${formatMoney(finalTotal)}*\n\n`;

    msg += `----------------------------------\n`;
    msg += `*FORMA DE PAGAMENTO:*\n`;
    msg += `💳 ${paymentLabels[customerDetails.paymentMethod] || customerDetails.paymentMethod}\n`;
    
    if (customerDetails.paymentMethod === 'dinheiro' && customerDetails.needChangeFor) {
      msg += `💵 *Troco para:* R$ ${customerDetails.needChangeFor}\n`;
    }

    if (customerDetails.orderNotes) {
      msg += `\n💬 *Observações Gerais:* ${customerDetails.orderNotes}\n`;
    }

    msg += `\n_Pedido gerado automaticamente pelo site da Texas Lanches._ 🤠🔥`;

    return msg;
  };

  const sendWhatsAppOrder = () => {
    const message = generateWhatsAppMessage();
    const cleanPhone = config.whatsappNumber.replace(/\D/g, '');
    const url = `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        totalItemsCount,
        subtotal,
        deliveryFee,
        discountAmount,
        finalTotal,
        appliedCoupon,
        couponError,
        applyCoupon,
        removeCoupon,
        isCartOpen,
        setIsCartOpen,
        selectedProductForModal,
        setSelectedProductForModal,
        customerDetails,
        updateCustomerDetails,
        config,
        updateConfig,
        generateWhatsAppMessage,
        sendWhatsAppOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
