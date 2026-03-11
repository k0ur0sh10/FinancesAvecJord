import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Search, Pencil, Trash2, X, User, Calendar, Clock, FileText, Briefcase, Eye } from 'lucide-react';

interface Appointment {
  id: string;
  client: string;
  date: string;
  time: string;
  service: string;
  notes: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}

const SERVICES = [
  'Planification financière',
  "Solutions d'assurance",
  "Stratégies d'investissement",
  'Planification retraite',
  'Protection du patrimoine',
  "Stratégies d'épargne",
];

const TIME_SLOTS = ['9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'];

const initialAppointments: Appointment[] = [
  { id: '1', client: 'Marie Dubois', date: '2026-03-05', time: '09:30', service: 'Planification retraite', notes: 'Révision du plan de retraite 2026.', status: 'confirmed' },
  { id: '2', client: 'Pierre Martin', date: '2026-03-05', time: '11:00', service: "Solutions d'assurance", notes: 'Discussion couverture vie et invalidité.', status: 'confirmed' },
  { id: '3', client: 'Sophie Tremblay', date: '2026-03-06', time: '14:00', service: "Stratégies d'investissement", notes: 'Rebalancement du portefeuille.', status: 'pending' },
  { id: '4', client: 'Jean-François Roy', date: '2026-03-07', time: '10:30', service: 'Planification financière', notes: 'Plan fiscal annuel.', status: 'confirmed' },
  { id: '5', client: 'Isabelle Côté', date: '2026-03-10', time: '15:30', service: 'Protection du patrimoine', notes: 'Première rencontre.', status: 'pending' },
  { id: '6', client: 'Michel Gagnon', date: '2026-03-12', time: '09:00', service: 'Planification retraite', notes: 'Transition retraite 2026.', status: 'confirmed' },
  { id: '7', client: 'Laura Chen', date: '2026-03-14', time: '13:00', service: "Stratégies d'investissement", notes: 'REER deadline discussion.', status: 'pending' },
];

const STATUS_LABELS = { confirmed: 'Confirmé', pending: 'En attente', cancelled: 'Annulé' };
const STATUS_COLORS = {
  confirmed: 'bg-green-500/10 text-green-400 border-green-500/20',
  pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  cancelled: 'bg-red-500/10 text-red-400 border-red-500/20',
};

function AppointmentModal({ appt, onClose, onSave }: { appt: Partial<Appointment> | null; onClose: () => void; onSave: (a: Appointment) => void }) {
  const [form, setForm] = useState<Partial<Appointment>>(appt || { client: '', date: '', time: '', service: '', notes: '', status: 'pending' });

  const handleSave = () => {
    if (!form.client?.trim() || !form.date || !form.time) return;
    onSave({ id: form.id || Date.now().toString(), client: form.client, date: form.date, time: form.time, service: form.service || '', notes: form.notes || '', status: form.status || 'pending' });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="relative bg-[#0a1628] border border-white/10 rounded-3xl p-6 w-full max-w-lg shadow-2xl z-10 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white" style={{ fontWeight: 700 }}>{form.id ? 'Modifier le rendez-vous' : 'Nouveau rendez-vous'}</h2>
          <button onClick={onClose} className="p-2 rounded-xl text-white/40 hover:text-white hover:bg-white/10 transition-all"><X size={18} /></button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-white/50 text-xs uppercase tracking-wider mb-2">Nom du client *</label>
            <div className="relative">
              <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25" />
              <input type="text" value={form.client || ''} onChange={e => setForm(p => ({ ...p, client: e.target.value }))} placeholder="Nom du client" className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:border-[#3b82f6]/50 outline-none transition-all text-sm" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-white/50 text-xs uppercase tracking-wider mb-2">Date *</label>
              <div className="relative">
                <Calendar size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25" />
                <input type="date" value={form.date || ''} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-[#3b82f6]/50 outline-none transition-all text-sm" style={{ colorScheme: 'dark' }} />
              </div>
            </div>
            <div>
              <label className="block text-white/50 text-xs uppercase tracking-wider mb-2">Heure *</label>
              <div className="relative">
                <Clock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25" />
                <select value={form.time || ''} onChange={e => setForm(p => ({ ...p, time: e.target.value }))} className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-[#3b82f6]/50 outline-none transition-all text-sm appearance-none" style={{ background: 'rgba(255,255,255,0.05)' }}>
                  <option value="" style={{ background: '#0a1628' }}>Choisir...</option>
                  {TIME_SLOTS.map(t => <option key={t} value={t} style={{ background: '#0a1628' }}>{t}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-white/50 text-xs uppercase tracking-wider mb-2">Service</label>
            <div className="relative">
              <Briefcase size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25" />
              <select value={form.service || ''} onChange={e => setForm(p => ({ ...p, service: e.target.value }))} className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-[#3b82f6]/50 outline-none transition-all text-sm appearance-none" style={{ background: 'rgba(255,255,255,0.05)' }}>
                <option value="" style={{ background: '#0a1628' }}>Choisir...</option>
                {SERVICES.map(s => <option key={s} value={s} style={{ background: '#0a1628' }}>{s}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-white/50 text-xs uppercase tracking-wider mb-2">Statut</label>
            <div className="flex gap-2">
              {(['confirmed', 'pending', 'cancelled'] as const).map(s => (
                <button key={s} type="button" onClick={() => setForm(p => ({ ...p, status: s }))} className={`flex-1 py-2.5 rounded-xl text-xs transition-all border ${form.status === s ? STATUS_COLORS[s] : 'bg-white/5 border-white/10 text-white/40 hover:text-white/70'}`} style={{ fontWeight: form.status === s ? 600 : 400 }}>
                  {STATUS_LABELS[s]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-white/50 text-xs uppercase tracking-wider mb-2">Notes</label>
            <div className="relative">
              <FileText size={14} className="absolute left-3.5 top-3.5 text-white/25" />
              <textarea rows={3} value={form.notes || ''} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))} placeholder="Notes du rendez-vous..." className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:border-[#3b82f6]/50 outline-none transition-all text-sm resize-none" />
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 py-3 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:text-white transition-all text-sm">Annuler</button>
          <button onClick={handleSave} className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#1e5aad] to-[#3b82f6] text-white text-sm transition-all" style={{ fontWeight: 600 }}>Enregistrer</button>
        </div>
      </motion.div>
    </div>
  );
}

function DetailModal({ appt, onClose }: { appt: Appointment; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative bg-[#0a1628] border border-white/10 rounded-3xl p-6 w-full max-w-md shadow-2xl z-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white" style={{ fontWeight: 700 }}>Détails du rendez-vous</h2>
          <button onClick={onClose} className="p-2 rounded-xl text-white/40 hover:text-white hover:bg-white/10 transition-all"><X size={18} /></button>
        </div>
        <div className="space-y-4">
          {[
            { label: 'Client', value: appt.client, icon: User },
            { label: 'Date', value: new Date(appt.date).toLocaleDateString('fr-CA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }), icon: Calendar },
            { label: 'Heure', value: appt.time, icon: Clock },
            { label: 'Service', value: appt.service, icon: Briefcase },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/8">
              <Icon size={16} className="text-[#3b82f6] shrink-0 mt-0.5" />
              <div>
                <p className="text-white/40 text-xs uppercase tracking-wider">{label}</p>
                <p className="text-white text-sm mt-0.5">{value}</p>
              </div>
            </div>
          ))}
          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/8">
            <p className="text-white/40 text-xs uppercase tracking-wider mb-1">Notes</p>
            <p className="text-white/70 text-sm">{appt.notes || 'Aucune note.'}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1.5 rounded-full text-xs border ${STATUS_COLORS[appt.status]}`} style={{ fontWeight: 600 }}>
              {STATUS_LABELS[appt.status]}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState<'create' | 'edit' | 'detail' | null>(null);
  const [selected, setSelected] = useState<Appointment | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const filtered = appointments.filter(a =>
    a.client.toLowerCase().includes(search.toLowerCase()) ||
    a.service.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = (appt: Appointment) => {
    setAppointments(prev => {
      const idx = prev.findIndex(a => a.id === appt.id);
      if (idx >= 0) { const u = [...prev]; u[idx] = appt; return u; }
      return [appt, ...prev];
    });
    setModal(null); setSelected(null);
  };

  const handleDelete = (id: string) => {
    setAppointments(prev => prev.filter(a => a.id !== id));
    setDeleteConfirm(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-white" style={{ fontSize: '1.5rem', fontWeight: 700 }}>Rendez-vous</h1>
          <p className="text-white/40 text-sm mt-1">{appointments.length} rendez-vous</p>
        </div>
        <button onClick={() => { setSelected(null); setModal('create'); }} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#1e5aad] to-[#3b82f6] text-white text-sm hover:from-[#2563eb] hover:to-[#60a5fa] transition-all" style={{ fontWeight: 600 }}>
          <Plus size={16} />
          Nouveau RDV
        </button>
      </div>

      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
        <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher..." className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-[#3b82f6]/50 outline-none transition-all text-sm" />
      </div>

      <div className="bg-[#060f1e] border border-white/8 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left px-6 py-4 text-white/40 text-xs uppercase tracking-wider">Client</th>
                <th className="text-left px-6 py-4 text-white/40 text-xs uppercase tracking-wider hidden sm:table-cell">Date & Heure</th>
                <th className="text-left px-6 py-4 text-white/40 text-xs uppercase tracking-wider hidden lg:table-cell">Service</th>
                <th className="text-left px-6 py-4 text-white/40 text-xs uppercase tracking-wider">Statut</th>
                <th className="text-right px-6 py-4 text-white/40 text-xs uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(appt => (
                <motion.tr key={appt.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1e5aad]/30 to-[#3b82f6]/20 border border-[#3b82f6]/20 flex items-center justify-center text-white text-xs" style={{ fontWeight: 700 }}>
                        {appt.client.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <p className="text-white text-sm" style={{ fontWeight: 500 }}>{appt.client}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 hidden sm:table-cell">
                    <p className="text-white/70 text-sm">{new Date(appt.date).toLocaleDateString('fr-CA', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                    <p className="text-white/40 text-xs flex items-center gap-1 mt-0.5"><Clock size={11} /> {appt.time}</p>
                  </td>
                  <td className="px-6 py-4 hidden lg:table-cell">
                    <p className="text-white/60 text-sm">{appt.service}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs border ${STATUS_COLORS[appt.status]}`} style={{ fontWeight: 500 }}>
                      {STATUS_LABELS[appt.status]}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => { setSelected(appt); setModal('detail'); }} className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-all"><Eye size={15} /></button>
                      <button onClick={() => { setSelected(appt); setModal('edit'); }} className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-all"><Pencil size={15} /></button>
                      <button onClick={() => setDeleteConfirm(appt.id)} className="p-2 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <Calendar size={40} className="text-white/10 mx-auto mb-3" />
            <p className="text-white/30 text-sm">Aucun rendez-vous trouvé</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {(modal === 'create' || modal === 'edit') && (
          <AppointmentModal appt={modal === 'edit' ? selected : null} onClose={() => { setModal(null); setSelected(null); }} onSave={handleSave} />
        )}
        {modal === 'detail' && selected && (
          <DetailModal appt={selected} onClose={() => { setModal(null); setSelected(null); }} />
        )}
        {deleteConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setDeleteConfirm(null)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative bg-[#0a1628] border border-white/10 rounded-2xl p-6 max-w-sm w-full z-10 text-center shadow-2xl">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-4"><Trash2 size={20} className="text-red-400" /></div>
              <h3 className="text-white mb-2" style={{ fontWeight: 600 }}>Annuler ce rendez-vous ?</h3>
              <p className="text-white/50 text-sm mb-6">Cette action est irréversible.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white/70 text-sm transition-all hover:text-white">Annuler</button>
                <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 py-2.5 rounded-xl bg-red-500/20 border border-red-500/30 text-red-400 text-sm transition-all hover:bg-red-500/30" style={{ fontWeight: 600 }}>Confirmer</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
