export interface RestaurantConfig {
  name: string;
  tagline: string;
  subTagline: string;
  whatsappNumber: string;
  displayPhone: string;
  instagramHandle: string;
  instagramUrl: string;
  address: {
    street: string;
    number: string;
    neighborhood: string;
    city: string;
    state: string;
    cep: string;
    mapsEmbedQuery: string;
    googleMapsUrl: string;
  };
  operatingHours: {
    days: string;
    hours: string;
    openHour: number;
    openMinute: number;
    closeHour: number;
    closeMinute: number;
    closedDays: number[];
  };
  deliveryFee: number;
  freeDeliveryThreshold?: number;
  availableCoupons: {
    code: string;
    discountPercent?: number;
    discountFixed?: number;
    minOrderValue?: number;
    description: string;
  }[];
}

export const initialRestaurantConfig: RestaurantConfig = {
  name: 'TEXAS LANCHES',
  tagline: 'O sabor que dá vontade de repetir!',
  subTagline: 'Hambúrgueres artesanais, porções caprichadas e muito sabor.',
  whatsappNumber: '5511999998888',
  displayPhone: '(11) 99999-8888',
  instagramHandle: '@texaslanches.oficial',
  instagramUrl: 'https://instagram.com/texaslanches.oficial',
  address: {
    street: 'Av. Principal dos Lanches',
    number: '1420',
    neighborhood: 'Centro Gourmet',
    city: 'São Paulo',
    state: 'SP',
    cep: '01234-000',
    mapsEmbedQuery: 'Av.+Paulista,+Sao+Paulo',
    googleMapsUrl: 'https://maps.google.com/?q=Texas+Lanches',
  },
  operatingHours: {
    days: 'Terça a Domingo',
    hours: '18:00 às 23:45',
    openHour: 18,
    openMinute: 0,
    closeHour: 23,
    closeMinute: 45,
    closedDays: [1], // Segunda-feira fechado
  },
  deliveryFee: 6.00,
  freeDeliveryThreshold: 80.00,
  availableCoupons: [
    {
      code: 'TEXAS10',
      discountPercent: 10,
      minOrderValue: 30,
      description: '10% de desconto no seu pedido!',
    },
    {
      code: 'PRIMEIRACOMPRA',
      discountPercent: 15,
      minOrderValue: 40,
      description: '15% de desconto de boas-vindas!',
    },
    {
      code: 'BURGER5',
      discountFixed: 5,
      minOrderValue: 35,
      description: 'R$ 5,00 OFF em compras acima de R$ 35',
    },
  ],
};

export function isRestaurantOpenNow(config: RestaurantConfig = initialRestaurantConfig): boolean {
  const now = new Date();
  const day = now.getDay();
  
  if (config.operatingHours.closedDays.includes(day)) {
    return false;
  }
  
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const openMinutes = config.operatingHours.openHour * 60 + config.operatingHours.openMinute;
  const closeMinutes = config.operatingHours.closeHour * 60 + config.operatingHours.closeMinute;
  
  return currentMinutes >= openMinutes && currentMinutes <= closeMinutes;
}
