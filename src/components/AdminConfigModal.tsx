import React, { useState } from 'react';
import { X, Save, Settings, RotateCcw, Check, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { initialRestaurantConfig, RestaurantConfig } from '../config/restaurantConfig';

interface AdminConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminConfigModal: React.FC<AdminConfigModalProps> = ({ isOpen, onClose }) => {
  const { config, updateConfig } = useCart();
  const [formData, setFormData] = useState<RestaurantConfig>(config);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateConfig(formData);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1200);
  };

  const handleResetDefaults = () => {
    if (window.confirm('Deseja restaurar as configurações padrão da Texas Lanches?')) {
      setFormData(initialRestaurantConfig);
      updateConfig(initialRestaurantConfig);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        onClick={e => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-neutral-950 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
      >
        {/* Header */}
        <div className="p-5 bg-neutral-900 border-b border-neutral-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center">
              <Settings className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-white">
                Painel de Configuração do Estabelecimento
              </h3>
              <p className="text-xs text-neutral-400">
                Personalize WhatsApp, telefone, endereço, taxas e horários da loja.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-neutral-800 text-neutral-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form */}
        <form onSubmit={handleSave} className="overflow-y-auto p-6 space-y-6 flex-1">
          {savedSuccess && (
            <div className="bg-emerald-950/80 border border-emerald-500/60 p-4 rounded-2xl flex items-center gap-2 text-emerald-300 text-xs font-bold animate-in fade-in">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>Configurações salvas com sucesso!</span>
            </div>
          )}

          {/* Section 1: Basic Info */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-400">
              1. Dados Principais & Slogan
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-neutral-400 mb-1">Nome do Estabelecimento</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:border-red-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-neutral-400 mb-1">Frase Principal / Slogan</label>
                <input
                  type="text"
                  value={formData.tagline}
                  onChange={e => setFormData({ ...formData, tagline: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:border-red-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-neutral-400 mb-1">Subtítulo do Hero</label>
              <input
                type="text"
                value={formData.subTagline}
                onChange={e => setFormData({ ...formData, subTagline: e.target.value })}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:border-red-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Section 2: Contact & WhatsApp */}
          <div className="space-y-3 pt-4 border-t border-neutral-900">
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-400">
              2. Contato & Integração WhatsApp
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-neutral-400 mb-1">WhatsApp (com DDI e DDD sem traços)</label>
                <input
                  type="text"
                  placeholder="5511999998888"
                  value={formData.whatsappNumber}
                  onChange={e => setFormData({ ...formData, whatsappNumber: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:border-red-500 focus:outline-none"
                />
                <span className="text-[10px] text-neutral-500">Ex: 5511999998888 (onde os pedidos chegarão)</span>
              </div>

              <div>
                <label className="block text-xs text-neutral-400 mb-1">Telefone de Exibição no Site</label>
                <input
                  type="text"
                  placeholder="(11) 99999-8888"
                  value={formData.displayPhone}
                  onChange={e => setFormData({ ...formData, displayPhone: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:border-red-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-neutral-400 mb-1">Instagram (@handle)</label>
                <input
                  type="text"
                  value={formData.instagramHandle}
                  onChange={e => setFormData({ ...formData, instagramHandle: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:border-red-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-neutral-400 mb-1">Link do Instagram</label>
                <input
                  type="text"
                  value={formData.instagramUrl}
                  onChange={e => setFormData({ ...formData, instagramUrl: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:border-red-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Delivery Fees */}
          <div className="space-y-3 pt-4 border-t border-neutral-900">
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-400">
              3. Valores de Entrega
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-neutral-400 mb-1">Taxa Padrão de Entrega (R$)</label>
                <input
                  type="number"
                  step="0.50"
                  value={formData.deliveryFee}
                  onChange={e => setFormData({ ...formData, deliveryFee: parseFloat(e.target.value) || 0 })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:border-red-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-neutral-400 mb-1">Entrega Grátis acima de (R$)</label>
                <input
                  type="number"
                  step="5.00"
                  value={formData.freeDeliveryThreshold || ''}
                  onChange={e => setFormData({ ...formData, freeDeliveryThreshold: parseFloat(e.target.value) || 0 })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:border-red-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Section 4: Address */}
          <div className="space-y-3 pt-4 border-t border-neutral-900">
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-400">
              4. Endereço Físico
            </h4>

            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-2">
                <label className="block text-xs text-neutral-400 mb-1">Rua / Logradouro</label>
                <input
                  type="text"
                  value={formData.address.street}
                  onChange={e => setFormData({ ...formData, address: { ...formData.address, street: e.target.value } })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:border-red-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-neutral-400 mb-1">Número</label>
                <input
                  type="text"
                  value={formData.address.number}
                  onChange={e => setFormData({ ...formData, address: { ...formData.address, number: e.target.value } })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:border-red-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs text-neutral-400 mb-1">Bairro</label>
                <input
                  type="text"
                  value={formData.address.neighborhood}
                  onChange={e => setFormData({ ...formData, address: { ...formData.address, neighborhood: e.target.value } })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:border-red-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-neutral-400 mb-1">Cidade / UF</label>
                <input
                  type="text"
                  value={`${formData.address.city} - ${formData.address.state}`}
                  onChange={e => {
                    const parts = e.target.value.split('-');
                    setFormData({ 
                      ...formData, 
                      address: { 
                        ...formData.address, 
                        city: parts[0]?.trim() || '', 
                        state: parts[1]?.trim() || '' 
                      } 
                    });
                  }}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:border-red-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Section 5: Hours */}
          <div className="space-y-3 pt-4 border-t border-neutral-900">
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-400">
              5. Horários de Atendimento
            </h4>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-neutral-400 mb-1">Dias de Atendimento</label>
                <input
                  type="text"
                  value={formData.operatingHours.days}
                  onChange={e => setFormData({ 
                    ...formData, 
                    operatingHours: { ...formData.operatingHours, days: e.target.value } 
                  })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:border-red-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-neutral-400 mb-1">Horário (Texto)</label>
                <input
                  type="text"
                  value={formData.operatingHours.hours}
                  onChange={e => setFormData({ 
                    ...formData, 
                    operatingHours: { ...formData.operatingHours, hours: e.target.value } 
                  })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:border-red-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Submit buttons */}
          <div className="pt-6 border-t border-neutral-900 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleResetDefaults}
              className="text-xs text-neutral-500 hover:text-red-400 flex items-center gap-1.5 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restaurar Padrões</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="bg-neutral-900 hover:bg-neutral-800 text-neutral-300 text-xs font-bold py-2.5 px-4 rounded-xl transition"
              >
                Cancelar
              </button>

              <button
                type="submit"
                className="bg-red-600 hover:bg-red-500 text-white text-xs font-black uppercase tracking-wider py-2.5 px-5 rounded-xl shadow-lg shadow-red-600/30 flex items-center gap-1.5 transition cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Salvar Alterações</span>
              </button>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
};
