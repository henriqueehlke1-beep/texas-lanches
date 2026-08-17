import React, { useState } from 'react';
import { 
  X, Plus, Minus, Trash2, ShoppingBag, Send, 
  MapPin, Clock, CreditCard, Banknote, QrCode, 
  Tag, AlertCircle, ArrowRight, CheckCircle2, ChevronDown 
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { OrderType, PaymentMethod } from '../types';

export const CartDrawer: React.FC = () => {
  const {
    items,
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
    customerDetails,
    updateCustomerDetails,
    sendWhatsAppOrder,
    config,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [step, setStep] = useState<'cart' | 'checkout'>('cart');
  const [validationError, setValidationError] = useState<string | null>(null);

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponInput.trim()) {
      applyCoupon(couponInput.trim());
    }
  };

  const handleProceedToCheckout = () => {
    if (items.length === 0) return;
    setStep('checkout');
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!customerDetails.name.trim()) {
      setValidationError('Por favor, informe seu nome.');
      return;
    }

    if (!customerDetails.phone.trim()) {
      setValidationError('Por favor, informe seu número de WhatsApp / Telefone.');
      return;
    }

    if (customerDetails.orderType === 'delivery') {
      if (!customerDetails.street.trim() || !customerDetails.number.trim() || !customerDetails.neighborhood.trim()) {
        setValidationError('Por favor, preencha a Rua, Número e Bairro para entrega.');
        return;
      }
    }

    sendWhatsAppOrder();
  };

  const paymentOptions: { id: PaymentMethod; label: string; icon: any; note?: string }[] = [
    { id: 'pix', label: 'PIX', icon: QrCode, note: 'Chave enviada na confirmação do pedido' },
    { id: 'cartao_credito', label: 'Cartão de Crédito', icon: CreditCard, note: 'Levamos a maquininha' },
    { id: 'cartao_debito', label: 'Cartão de Débito', icon: CreditCard, note: 'Levamos a maquininha' },
    { id: 'dinheiro', label: 'Dinheiro', icon: Banknote, note: 'Informe troco se necessário' },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="absolute inset-y-0 right-0 max-w-full flex pl-10"
        onClick={() => setIsCartOpen(false)}
      >
        <div 
          onClick={e => e.stopPropagation()}
          className="w-screen max-w-md bg-neutral-950 border-l border-neutral-800 shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300"
        >
          
          {/* Header */}
          <div className="p-5 bg-neutral-900 border-b border-neutral-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-600/20 border border-red-500/30 flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-white">
                  {step === 'cart' ? 'Seu Pedido' : 'Finalizar Pedido'}
                </h3>
                <span className="text-xs text-neutral-400">
                  {totalItemsCount} {totalItemsCount === 1 ? 'item selecionado' : 'itens selecionados'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {items.length > 0 && step === 'cart' && (
                <button
                  onClick={clearCart}
                  className="text-[11px] text-neutral-500 hover:text-red-400 transition underline mr-2"
                >
                  Limpar
                </button>
              )}
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-xl bg-neutral-800 text-neutral-400 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {items.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 rounded-full bg-neutral-900 flex items-center justify-center mx-auto mb-4 border border-neutral-800">
                  <ShoppingBag className="w-8 h-8 text-neutral-600" />
                </div>
                <h4 className="text-base font-bold text-white mb-1">Sua sacola está vazia</h4>
                <p className="text-xs text-neutral-400 max-w-xs mx-auto mb-6">
                  Adicione nossos hambúrgueres artesanais e porções suculentas ao seu pedido!
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="bg-red-600 hover:bg-red-500 text-white font-extrabold text-xs uppercase tracking-wider py-3 px-6 rounded-xl shadow-lg transition"
                >
                  Ver Cardápio
                </button>
              </div>
            ) : step === 'cart' ? (
              /* --- STEP 1: ITEMS LIST & COUPON --- */
              <>
                {/* Free delivery bar */}
                {config.freeDeliveryThreshold && (
                  <div className="bg-neutral-900/90 p-3.5 rounded-2xl border border-neutral-800 text-xs">
                    {subtotal >= config.freeDeliveryThreshold ? (
                      <div className="flex items-center gap-2 text-emerald-400 font-bold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Parabéns! Você ganhou <strong>ENTREGA GRÁTIS</strong> 🎉</span>
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-neutral-300 font-semibold">
                          <span>Falta pouco para frete grátis:</span>
                          <span className="text-amber-400 font-bold">
                            R$ {(config.freeDeliveryThreshold - subtotal).toFixed(2).replace('.', ',')}
                          </span>
                        </div>
                        <div className="w-full h-2 bg-neutral-950 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-300"
                            style={{ width: `${Math.min(100, (subtotal / config.freeDeliveryThreshold) * 100)}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Items List */}
                <div className="space-y-3">
                  {items.map(item => (
                    <div
                      key={item.cartItemId}
                      className="bg-neutral-900/70 rounded-2xl p-3.5 border border-neutral-800 flex gap-3 items-center"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-xl object-cover object-center bg-neutral-950 shrink-0"
                      />

                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-white truncate">
                          {item.product.name}
                        </h4>

                        <span className="text-xs font-black text-amber-400 block mt-0.5">
                          R$ {item.itemTotalPrice.toFixed(2).replace('.', ',')}
                        </span>

                        {item.selectedAddons.length > 0 && (
                          <p className="text-[10px] text-neutral-400 mt-1 truncate">
                            +{item.selectedAddons.map(a => a.name).join(', ')}
                          </p>
                        )}

                        {item.specialInstructions && (
                          <p className="text-[10px] text-red-400 italic mt-0.5 truncate">
                            Obs: {item.specialInstructions}
                          </p>
                        )}
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-1 bg-neutral-950 border border-neutral-800 rounded-xl p-1 shrink-0">
                        <button
                          onClick={() => updateQuantity(item.cartItemId, -1)}
                          className="w-6 h-6 rounded-lg flex items-center justify-center text-neutral-400 hover:text-white hover:bg-neutral-900"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-5 text-center text-xs font-black text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.cartItemId, 1)}
                          className="w-6 h-6 rounded-lg flex items-center justify-center text-neutral-400 hover:text-white hover:bg-neutral-900"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item.cartItemId)}
                        className="p-1.5 text-neutral-500 hover:text-red-400 transition"
                        title="Remover item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Coupon Box */}
                <div className="p-3.5 bg-neutral-900/60 rounded-2xl border border-neutral-800">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-300 mb-2">
                    <Tag className="w-3.5 h-3.5 text-amber-400" />
                    <span>Possui um cupom de desconto?</span>
                  </div>

                  {appliedCoupon ? (
                    <div className="flex items-center justify-between bg-emerald-950/40 border border-emerald-500/40 px-3 py-2 rounded-xl text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-black text-emerald-400">{appliedCoupon}</span>
                        <span className="text-neutral-400 text-[11px]">-R$ {discountAmount.toFixed(2).replace('.', ',')}</span>
                      </div>
                      <button
                        onClick={removeCoupon}
                        className="text-neutral-400 hover:text-red-400 text-xs font-bold"
                      >
                        Remover
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Ex: TEXAS10"
                        value={couponInput}
                        onChange={e => setCouponInput(e.target.value.toUpperCase())}
                        className="flex-1 bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white uppercase placeholder:normal-case placeholder:text-neutral-600 focus:outline-none focus:border-red-500"
                      />
                      <button
                        type="submit"
                        className="bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-bold px-3 py-2 rounded-xl transition"
                      >
                        Aplicar
                      </button>
                    </form>
                  )}

                  {couponError && (
                    <span className="text-[11px] text-red-400 block mt-1.5 font-medium">
                      {couponError}
                    </span>
                  )}
                </div>
              </>
            ) : (
              /* --- STEP 2: CHECKOUT & ADDRESS DETAILS --- */
              <form onSubmit={handleFinalSubmit} className="space-y-4">
                {validationError && (
                  <div className="bg-red-950/80 border border-red-500/50 p-3 rounded-2xl flex items-center gap-2 text-red-300 text-xs font-bold">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                    <span>{validationError}</span>
                  </div>
                )}

                {/* Delivery or Pickup Tabs */}
                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-neutral-400 mb-1.5">
                    Modo de Entrega:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => updateCustomerDetails({ orderType: 'delivery' })}
                      className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition ${
                        customerDetails.orderType === 'delivery'
                          ? 'bg-red-600 border-red-500 text-white shadow-lg'
                          : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
                      }`}
                    >
                      <span>🛵 Delivery em Casa</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => updateCustomerDetails({ orderType: 'pickup' })}
                      className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition ${
                        customerDetails.orderType === 'pickup'
                          ? 'bg-red-600 border-red-500 text-white shadow-lg'
                          : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
                      }`}
                    >
                      <span>🏬 Retirada no Balcão</span>
                    </button>
                  </div>
                </div>

                {/* Customer Contact */}
                <div className="space-y-2.5 p-3.5 bg-neutral-900/60 rounded-2xl border border-neutral-800">
                  <span className="text-xs font-black uppercase tracking-wider text-white block">
                    Seus Dados
                  </span>

                  <div>
                    <input
                      type="text"
                      placeholder="Seu Nome Completo *"
                      value={customerDetails.name}
                      onChange={e => updateCustomerDetails({ name: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder:text-neutral-600 focus:border-red-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <input
                      type="tel"
                      placeholder="WhatsApp com DDD (Ex: 11 99999-8888) *"
                      value={customerDetails.phone}
                      onChange={e => updateCustomerDetails({ phone: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder:text-neutral-600 focus:border-red-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Address (If delivery) */}
                {customerDetails.orderType === 'delivery' && (
                  <div className="space-y-2.5 p-3.5 bg-neutral-900/60 rounded-2xl border border-neutral-800">
                    <span className="text-xs font-black uppercase tracking-wider text-white block">
                      Endereço de Entrega
                    </span>

                    <div className="grid grid-cols-3 gap-2">
                      <div className="col-span-2">
                        <input
                          type="text"
                          placeholder="Rua / Avenida *"
                          value={customerDetails.street}
                          onChange={e => updateCustomerDetails({ street: e.target.value })}
                          className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder:text-neutral-600 focus:border-red-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          placeholder="Nº *"
                          value={customerDetails.number}
                          onChange={e => updateCustomerDetails({ number: e.target.value })}
                          className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder:text-neutral-600 focus:border-red-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Bairro *"
                        value={customerDetails.neighborhood}
                        onChange={e => updateCustomerDetails({ neighborhood: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder:text-neutral-600 focus:border-red-500 focus:outline-none"
                      />
                      <input
                        type="text"
                        placeholder="Complemento (Apto, bloco)"
                        value={customerDetails.complement || ''}
                        onChange={e => updateCustomerDetails({ complement: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder:text-neutral-600 focus:border-red-500 focus:outline-none"
                      />
                    </div>

                    <input
                      type="text"
                      placeholder="Ponto de Referência (opcional)"
                      value={customerDetails.reference || ''}
                      onChange={e => updateCustomerDetails({ reference: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder:text-neutral-600 focus:border-red-500 focus:outline-none"
                    />
                  </div>
                )}

                {/* Payment method */}
                <div className="space-y-2.5 p-3.5 bg-neutral-900/60 rounded-2xl border border-neutral-800">
                  <span className="text-xs font-black uppercase tracking-wider text-white block">
                    Forma de Pagamento
                  </span>

                  <div className="grid grid-cols-2 gap-2">
                    {paymentOptions.map(p => {
                      const Icon = p.icon;
                      const isSelected = customerDetails.paymentMethod === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => updateCustomerDetails({ paymentMethod: p.id })}
                          className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition ${
                            isSelected
                              ? 'bg-neutral-800 border-amber-500 text-white'
                              : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-neutral-200'
                          }`}
                        >
                          <Icon className={`w-4 h-4 ${isSelected ? 'text-amber-400' : 'text-neutral-500'}`} />
                          <span className="text-xs font-bold">{p.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {customerDetails.paymentMethod === 'dinheiro' && (
                    <div className="pt-2">
                      <input
                        type="text"
                        placeholder="Precisa de troco para quanto? (Ex: R$ 50)"
                        value={customerDetails.needChangeFor || ''}
                        onChange={e => updateCustomerDetails({ needChangeFor: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder:text-neutral-600 focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                  )}
                </div>

                {/* General notes */}
                <div>
                  <textarea
                    placeholder="Observação final para o restaurante ou entregador..."
                    rows={2}
                    value={customerDetails.orderNotes || ''}
                    onChange={e => updateCustomerDetails({ orderNotes: e.target.value })}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-2.5 text-xs text-white placeholder:text-neutral-600 focus:border-red-500 focus:outline-none"
                  />
                </div>
              </form>
            )}
          </div>

          {/* Footer Summary & Action */}
          {items.length > 0 && (
            <div className="p-5 bg-neutral-900 border-t border-neutral-800 space-y-3">
              {/* Values breakdown */}
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-neutral-400">
                  <span>Subtotal</span>
                  <span className="font-semibold text-white">
                    R$ {subtotal.toFixed(2).replace('.', ',')}
                  </span>
                </div>

                {customerDetails.orderType === 'delivery' && (
                  <div className="flex justify-between text-neutral-400">
                    <span>Taxa de Entrega</span>
                    <span className={`font-semibold ${deliveryFee === 0 ? 'text-emerald-400 font-bold' : 'text-white'}`}>
                      {deliveryFee === 0 ? 'GRÁTIS' : `R$ ${deliveryFee.toFixed(2).replace('.', ',')}`}
                    </span>
                  </div>
                )}

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>Desconto ({appliedCoupon})</span>
                    <span>- R$ {discountAmount.toFixed(2).replace('.', ',')}</span>
                  </div>
                )}

                <div className="flex justify-between text-sm font-black text-white pt-2 border-t border-neutral-800">
                  <span>Total</span>
                  <span className="text-xl font-black text-amber-400">
                    R$ {finalTotal.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              </div>

              {/* Action Button */}
              {step === 'cart' ? (
                <button
                  onClick={handleProceedToCheckout}
                  className="w-full bg-red-600 hover:bg-red-500 active:scale-98 text-white font-extrabold text-xs uppercase tracking-wider py-3.5 px-4 rounded-xl shadow-xl shadow-red-600/30 flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <span>Avançar para Entrega e Pagamento</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <div className="space-y-2">
                  <button
                    onClick={handleFinalSubmit}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 active:scale-98 text-white font-extrabold text-xs uppercase tracking-wider py-3.5 px-4 rounded-xl shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>ENVIAR PEDIDO NO WHATSAPP</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep('cart')}
                    className="w-full text-center text-xs text-neutral-400 hover:text-white py-1 font-semibold"
                  >
                    ← Voltar para editar itens
                  </button>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
