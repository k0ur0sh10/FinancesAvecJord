import { useRef } from 'react';
import { Link } from 'react-router';
import { motion, useInView } from 'motion/react';
import {
  Users, Calendar, MessageSquare, TrendingUp,
  ArrowUpRight, Clock, ArrowRight
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';

const monthlyData = [
  { month: 'Jan', bookings: 12, clients: 8 },
  { month: 'Fév', bookings: 18, clients: 12 },
  { month: 'Mar', bookings: 15, clients: 10 },
  { month: 'Avr', bookings: 22, clients: 16 },
  { month: 'Mai', bookings: 28, clients: 20 },
  { month: 'Jun', bookings: 24, clients: 18 },
  { month: 'Jul', bookings: 32, clients: 25 },
  { month: 'Aoû', bookings: 38, clients: 30 },
  { month: 'Sep', bookings: 35, clients: 27 },
  { month: 'Oct', bookings: 42, clients: 35 },
  { month: 'Nov', bookings: 48, clients: 40 },
  { month: 'Déc', bookings: 52, clients: 45 },
];

const upcomingAppointments = [
  { client: 'Marie Dubois', date: 'Mer 5 Mars, 2026', time: '09:30', service: 'Planification retraite', status: 'confirmed' },
  { client: 'Pierre Martin', date: 'Mer 5 Mars, 2026', time: '11:00', service: "Solutions d'assurance", status: 'confirmed' },
  { client: 'Sophie Tremblay', date: 'Jeu 6 Mars, 2026', time: '14:00', service: "Stratégies d'investissement", status: 'pending' },
  { client: 'Jean-François Roy', date: 'Ven 7 Mars, 2026', time: '10:30', service: 'Planification financière', status: 'confirmed' },
  { client: 'Isabelle Côté', date: 'Lun 10 Mars, 2026', time: '15:30', service: 'Protection du patrimoine', status: 'pending' },
];

const recentMessages = [
  { from: 'Michel Gagnon', preview: "Bonjour, je souhaite en savoir plus sur les REER...", time: '10 min', unread: true },
  { from: 'Laura Chen', preview: "Could you please send me information about...", time: '32 min', unread: true },
  { from: 'André Bouchard', preview: "Suite à notre conversation d'hier, j'aimerais...", time: '1h', unread: true },
  { from: 'Nathalie Fortin', preview: "Merci pour votre aide lors de notre rendez-vous...", time: '3h', unread: false },
];

function StatCard({ icon: Icon, label, value, change, color }: { icon: any; label: string; value: string; change: string; color: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="bg-[#060f1e] border border-white/8 rounded-2xl p-6 relative overflow-hidden group hover:border-white/15 transition-all duration-300"
    >
      <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-10 group-hover:opacity-20 transition-opacity" style={{ background: color }} />
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${color}20`, border: `1px solid ${color}30` }}>
          <Icon size={18} style={{ color }} />
        </div>
        <span className="flex items-center gap-1 text-green-400 text-xs">
          <ArrowUpRight size={12} />
          {change}
        </span>
      </div>
      <p className="text-white text-2xl mb-1" style={{ fontWeight: 700 }}>{value}</p>
      <p className="text-white/40 text-sm">{label}</p>
    </motion.div>
  );
}

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-white" style={{ fontSize: '1.5rem', fontWeight: 700 }}>Tableau de bord</h1>
          <p className="text-white/40 text-sm mt-1">Bienvenue, Jordan 👋 — Mercredi 4 Mars 2026</p>
        </div>
        <Link
          to="/admin/appointments"
          className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#1e5aad] to-[#3b82f6] text-white text-sm hover:from-[#2563eb] hover:to-[#60a5fa] transition-all"
          style={{ fontWeight: 600 }}
        >
          <Calendar size={16} />
          Nouveau RDV
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Clients totaux" value="124" change="+12%" color="#3b82f6" />
        <StatCard icon={Calendar} label="RDV ce mois" value="48" change="+18%" color="#c9a84c" />
        <StatCard icon={MessageSquare} label="Messages non lus" value="3" change="Nouveaux" color="#10b981" />
        <StatCard icon={TrendingUp} label="Taux de conversion" value="87%" change="+5%" color="#8b5cf6" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bookings chart */}
        <div className="lg:col-span-2 bg-[#060f1e] border border-white/8 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-white" style={{ fontWeight: 600 }}>Statistiques mensuelles</h3>
              <p className="text-white/40 text-sm mt-0.5">Réservations et nouveaux clients</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5 text-white/50">
                <div className="w-3 h-3 rounded-full bg-[#3b82f6]" />
                Réservations
              </div>
              <div className="flex items-center gap-1.5 text-white/50">
                <div className="w-3 h-3 rounded-full bg-[#c9a84c]" />
                Clients
              </div>
            </div>
          </div>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="bookGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="clientGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#c9a84c" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#c9a84c" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip
                  contentStyle={{ background: '#0a1628', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: 'white', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="bookings" stroke="#3b82f6" fill="url(#bookGrad)" strokeWidth={2} dot={false} />
                <Area type="monotone" dataKey="clients" stroke="#c9a84c" fill="url(#clientGrad)" strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar chart */}
        <div className="bg-[#060f1e] border border-white/8 rounded-2xl p-6">
          <h3 className="text-white mb-1" style={{ fontWeight: 600 }}>RDV par service</h3>
          <p className="text-white/40 text-sm mb-6">Ce trimestre</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                layout="vertical"
                data={[
                  { name: 'Planification', value: 28 },
                  { name: 'Assurance', value: 22 },
                  { name: 'Investissement', value: 18 },
                  { name: 'Retraite', value: 15 },
                  { name: 'Protection', value: 10 },
                ]}
                margin={{ left: 0, right: 10 }}
              >
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} axisLine={false} tickLine={false} width={80} />
                <Tooltip
                  contentStyle={{ background: '#0a1628', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: 'white', fontSize: '12px' }}
                />
                <Bar dataKey="value" fill="#3b82f6" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Appointments + Messages */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Upcoming appointments */}
        <div className="lg:col-span-3 bg-[#060f1e] border border-white/8 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-white" style={{ fontWeight: 600 }}>Prochains rendez-vous</h3>
            <Link to="/admin/appointments" className="text-[#3b82f6] text-xs hover:underline flex items-center gap-1">
              Voir tout <ArrowRight size={12} />
            </Link>
          </div>
          <div className="space-y-3">
            {upcomingAppointments.map((apt) => (
              <div key={apt.client} className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/10 transition-all">
                <div className="w-10 h-10 rounded-xl bg-[#1e5aad]/20 border border-[#1e5aad]/20 flex items-center justify-center text-white text-sm shrink-0" style={{ fontWeight: 700 }}>
                  {apt.client.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm truncate" style={{ fontWeight: 500 }}>{apt.client}</p>
                  <p className="text-white/40 text-xs truncate">{apt.service}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-white/70 text-xs">{apt.date}</p>
                  <div className="flex items-center gap-1 justify-end mt-0.5">
                    <Clock size={10} className="text-white/30" />
                    <p className="text-white/40 text-xs">{apt.time}</p>
                  </div>
                </div>
                <span className={`shrink-0 px-2 py-0.5 rounded-full text-xs ${
                  apt.status === 'confirmed'
                    ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                    : 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
                }`}>
                  {apt.status === 'confirmed' ? 'Confirmé' : 'En attente'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Messages */}
        <div className="lg:col-span-2 bg-[#060f1e] border border-white/8 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-white" style={{ fontWeight: 600 }}>Messages récents</h3>
            <Link to="/admin/messages" className="text-[#3b82f6] text-xs hover:underline flex items-center gap-1">
              Voir tout <ArrowRight size={12} />
            </Link>
          </div>
          <div className="space-y-3">
            {recentMessages.map((msg) => (
              <Link
                key={msg.from}
                to="/admin/messages"
                className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/10 hover:bg-white/[0.05] transition-all"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1e5aad]/30 to-[#3b82f6]/20 border border-[#3b82f6]/20 flex items-center justify-center text-white text-xs shrink-0" style={{ fontWeight: 700 }}>
                  {msg.from[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-white text-xs truncate" style={{ fontWeight: msg.unread ? 600 : 400 }}>{msg.from}</p>
                    <p className="text-white/30 text-xs shrink-0 ml-2">{msg.time}</p>
                  </div>
                  <p className="text-white/40 text-xs truncate mt-0.5">{msg.preview}</p>
                </div>
                {msg.unread && <div className="w-2 h-2 rounded-full bg-[#3b82f6] shrink-0 mt-1" />}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
