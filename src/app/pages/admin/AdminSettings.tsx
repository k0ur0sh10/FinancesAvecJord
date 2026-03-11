import { useState } from 'react';
import { motion } from 'motion/react';
import { Instagram, Facebook, Save, CheckCircle, Plus, Trash2, Clock } from 'lucide-react';

function TikTokIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V9.15a8.16 8.16 0 0 0 4.77 1.52V7.22a4.85 4.85 0 0 1-1-.53z" />
    </svg>
  );
}

const TIME_SLOTS_AVAILABLE = ['09:00 - 10:00', '10:00 - 11:00', '11:00 - 12:00', '13:00 - 14:00', '14:00 - 15:00', '15:00 - 16:00', '16:00 - 17:00'];
const DAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];

const SERVICES_DEFAULT = [
  'Planification financière',
  "Solutions d'assurance",
  "Stratégies d'investissement",
  'Planification retraite',
  'Protection du patrimoine',
  "Stratégies d'épargne",
];

export default function AdminSettings() {
  const [saved, setSaved] = useState(false);
  const [social, setSocial] = useState({ instagram: '@financeaveejord', tiktok: '@financeaveejord', facebook: 'Finance Avec Jord' });
  const [contact, setContact] = useState({ phone: '+1 (514) 555-0123', email: 'jord@financeaveejord.ca', address: 'Québec, Canada' });
  const [services, setServices] = useState(SERVICES_DEFAULT);
  const [newService, setNewService] = useState('');
  const [availability, setAvailability] = useState<Record<string, string[]>>({
    Lundi: ['09:00 - 10:00', '10:00 - 11:00', '14:00 - 15:00'],
    Mardi: ['09:00 - 10:00', '11:00 - 12:00', '14:00 - 15:00', '15:00 - 16:00'],
    Mercredi: ['10:00 - 11:00', '13:00 - 14:00'],
    Jeudi: ['09:00 - 10:00', '10:00 - 11:00', '11:00 - 12:00', '14:00 - 15:00', '16:00 - 17:00'],
    Vendredi: ['09:00 - 10:00', '13:00 - 14:00', '14:00 - 15:00'],
  });

  const toggleSlot = (day: string, slot: string) => {
    setAvailability(prev => {
      const current = prev[day] || [];
      if (current.includes(slot)) {
        return { ...prev, [day]: current.filter(s => s !== slot) };
      }
      return { ...prev, [day]: [...current, slot].sort() };
    });
  };

  const addService = () => {
    if (newService.trim() && !services.includes(newService.trim())) {
      setServices(prev => [...prev, newService.trim()]);
      setNewService('');
    }
  };

  const removeService = (s: string) => setServices(prev => prev.filter(x => x !== s));

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-white" style={{ fontSize: '1.5rem', fontWeight: 700 }}>Paramètres</h1>
          <p className="text-white/40 text-sm mt-1">Configuration de votre espace</p>
        </div>
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm transition-all ${saved ? 'bg-green-500/20 border border-green-500/30 text-green-400' : 'bg-gradient-to-r from-[#1e5aad] to-[#3b82f6] text-white hover:from-[#2563eb] hover:to-[#60a5fa]'}`}
          style={{ fontWeight: 600 }}
        >
          {saved ? <><CheckCircle size={16} /> Sauvegardé</> : <><Save size={16} /> Enregistrer</>}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Social Media */}
        <div className="bg-[#060f1e] border border-white/8 rounded-2xl p-6">
          <h2 className="text-white mb-5" style={{ fontWeight: 600 }}>Réseaux sociaux</h2>
          <div className="space-y-4">
            {[
              { key: 'instagram', label: 'Instagram', icon: <Instagram size={16} />, color: '#E1306C' },
              { key: 'tiktok', label: 'TikTok', icon: <TikTokIcon size={16} />, color: '#ffffff' },
              { key: 'facebook', label: 'Facebook', icon: <Facebook size={16} />, color: '#1877F2' },
            ].map(({ key, label, icon, color }) => (
              <div key={key}>
                <label className="block text-white/50 text-xs uppercase tracking-wider mb-2">{label}</label>
                <div className="relative">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color }}>{icon}</div>
                  <input
                    type="text"
                    value={(social as any)[key]}
                    onChange={e => setSocial(p => ({ ...p, [key]: e.target.value }))}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-[#3b82f6]/50 outline-none transition-all text-sm"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="bg-[#060f1e] border border-white/8 rounded-2xl p-6">
          <h2 className="text-white mb-5" style={{ fontWeight: 600 }}>Informations de contact</h2>
          <div className="space-y-4">
            {[
              { key: 'phone', label: 'Téléphone', placeholder: '+1 (514) 555-0123' },
              { key: 'email', label: 'Courriel', placeholder: 'jord@financeaveejord.ca' },
              { key: 'address', label: 'Adresse / Région', placeholder: 'Québec, Canada' },
            ].map(({ key, label, placeholder }) => (
              <div key={key}>
                <label className="block text-white/50 text-xs uppercase tracking-wider mb-2">{label}</label>
                <input
                  type="text"
                  value={(contact as any)[key]}
                  onChange={e => setContact(p => ({ ...p, [key]: e.target.value }))}
                  placeholder={placeholder}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:border-[#3b82f6]/50 outline-none transition-all text-sm"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="bg-[#060f1e] border border-white/8 rounded-2xl p-6">
          <h2 className="text-white mb-5" style={{ fontWeight: 600 }}>Liste des services</h2>
          <div className="space-y-2 mb-4">
            {services.map(s => (
              <div key={s} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/8 group">
                <p className="text-white/80 text-sm">{s}</p>
                <button onClick={() => removeService(s)} className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-white/30 hover:text-red-400 hover:bg-red-500/10 transition-all">
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={newService}
              onChange={e => setNewService(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addService()}
              placeholder="Nouveau service..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:border-[#3b82f6]/50 outline-none transition-all text-sm"
            />
            <button onClick={addService} className="px-3 py-2.5 rounded-xl bg-[#1e5aad]/30 border border-[#3b82f6]/30 text-[#60a5fa] hover:bg-[#1e5aad]/50 transition-all">
              <Plus size={16} />
            </button>
          </div>
        </div>

        {/* Availability */}
        <div className="bg-[#060f1e] border border-white/8 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <Clock size={18} className="text-[#c9a84c]" />
            <h2 className="text-white" style={{ fontWeight: 600 }}>Disponibilités</h2>
          </div>
          <div className="space-y-4 overflow-y-auto" style={{ maxHeight: '320px' }}>
            {DAYS.map(day => (
              <div key={day}>
                <p className="text-white/60 text-xs uppercase tracking-wider mb-2">{day}</p>
                <div className="flex flex-wrap gap-1.5">
                  {TIME_SLOTS_AVAILABLE.map(slot => (
                    <button
                      key={slot}
                      onClick={() => toggleSlot(day, slot)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs transition-all ${
                        (availability[day] || []).includes(slot)
                          ? 'bg-[#1e5aad]/30 border border-[#3b82f6]/40 text-[#60a5fa]'
                          : 'bg-white/5 border border-white/10 text-white/40 hover:text-white/70'
                      }`}
                    >
                      {slot.split(' - ')[0]}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
