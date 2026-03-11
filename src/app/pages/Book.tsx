import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, CheckCircle, ArrowRight, Phone, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const SERVICES_FR = [
  'Planification financière',
  "Solutions d'assurance",
  "Stratégies d'investissement",
  'Planification retraite',
  'Protection du patrimoine',
  'Analyse des besoins financiers',
  'Autre',
];

const SERVICES_EN = [
  'Financial Planning',
  'Insurance Solutions',
  'Investment Strategies',
  'Retirement Planning',
  'Wealth Protection',
  'Financial Needs Analysis',
  'Other',
];

const TIME_SLOTS = ['9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00'];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

export default function BookPage() {
  const { t, lang } = useLanguage();
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', service: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

  const monthNames = lang === 'fr'
    ? ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre']
    : ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const dayNames = lang === 'fr'
    ? ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam']
    : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const services = lang === 'fr' ? SERVICES_FR : SERVICES_EN;

  const prevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1); }
    else setCurrentMonth(m => m - 1);
  };

  const nextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1); }
    else setCurrentMonth(m => m + 1);
  };

  const isPast = (day: number) => {
    const d = new Date(currentYear, currentMonth, day);
    return d < today && !(d.toDateString() === today.toDateString());
  };

  const isWeekend = (day: number) => {
    const dow = new Date(currentYear, currentMonth, day).getDay();
    return dow === 0 || dow === 6;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-[#060f1e] min-h-screen pt-24 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-lg mx-auto px-4 text-center"
        >
          <div className="w-20 h-20 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-green-400" />
          </div>
          <h2 className="text-white mb-4" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
            {t('Consultation réservée !', 'Consultation Booked!')}
          </h2>
          <p className="text-white/60 mb-2">
            {t(
              `Votre consultation est confirmée pour le ${selectedDate} ${monthNames[currentMonth]} ${currentYear} à ${selectedTime}.`,
              `Your consultation is confirmed for ${monthNames[currentMonth]} ${selectedDate}, ${currentYear} at ${selectedTime}.`
            )}
          </p>
          <p className="text-white/40 text-sm mb-8">
            {t('Un email de confirmation vous sera envoyé sous peu.', 'A confirmation email will be sent to you shortly.')}
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="px-6 py-3 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-white/15 transition-all duration-200 text-sm"
          >
            {t('Nouvelle réservation', 'New Booking')}
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-[#060f1e] pt-24 pb-24">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[#c9a84c] text-xs uppercase tracking-widest mb-4">
            {t('Gratuit — Sans engagement', 'Free — No Commitment')}
          </p>
          <h1 className="text-white mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700, lineHeight: 1.1 }}>
            {t('Réservez votre consultation gratuite', 'Book Your Free Consultation')}
          </h1>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            {t(
              'Choisissez la date et l\'heure qui vous conviennent. Jordan vous contactera pour confirmer.',
              'Choose the date and time that suits you. Jordan will contact you to confirm.'
            )}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
          {/* Left: Calendar + Time */}
          <div className="xl:col-span-2 space-y-6">
            {/* Calendar */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={prevMonth}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
                >
                  ‹
                </button>
                <p className="text-white" style={{ fontWeight: 600 }}>
                  {monthNames[currentMonth]} {currentYear}
                </p>
                <button
                  onClick={nextMonth}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
                >
                  ›
                </button>
              </div>

              {/* Day headers */}
              <div className="grid grid-cols-7 mb-2">
                {dayNames.map(d => (
                  <div key={d} className="text-center text-white/30 text-xs py-1">{d}</div>
                ))}
              </div>

              {/* Days */}
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const past = isPast(day);
                  const weekend = isWeekend(day);
                  const isSelected = selectedDate === day;
                  const isToday = day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();
                  const disabled = past || weekend;

                  return (
                    <button
                      key={day}
                      disabled={disabled}
                      onClick={() => { setSelectedDate(day); setSelectedTime(null); }}
                      className={`aspect-square rounded-xl text-xs flex items-center justify-center transition-all duration-200 ${
                        isSelected
                          ? 'bg-gradient-to-br from-[#1e5aad] to-[#3b82f6] text-white shadow-lg shadow-blue-500/30'
                          : isToday
                          ? 'border border-[#3b82f6]/50 text-[#3b82f6]'
                          : disabled
                          ? 'text-white/15 cursor-not-allowed'
                          : 'text-white/70 hover:bg-white/10 hover:text-white cursor-pointer'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Time slots */}
            {selectedDate && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-white/5 border border-white/10 rounded-3xl p-6"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Clock size={16} className="text-[#c9a84c]" />
                  <p className="text-white text-sm" style={{ fontWeight: 600 }}>
                    {t('Choisissez une heure', 'Choose a Time')}
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {TIME_SLOTS.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`py-2.5 rounded-xl text-sm transition-all duration-200 ${
                        selectedTime === time
                          ? 'bg-gradient-to-br from-[#1e5aad] to-[#3b82f6] text-white shadow-lg shadow-blue-500/20'
                          : 'bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Contact info */}
            <div className="bg-white/[0.03] border border-white/8 rounded-3xl p-6">
              <p className="text-white/50 text-xs uppercase tracking-widest mb-4">
                {t('Ou contactez-nous', 'Or Contact Us')}
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-white/60 text-sm">
                  <Phone size={15} className="text-[#c9a84c]" />
                  438-504-5033
                </div>
                <div className="flex items-center gap-3 text-white/60 text-sm">
                  <Mail size={15} className="text-[#c9a84c]" />
                  jordan.beaulieu@agc.ia.ca
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="xl:col-span-3"
          >
            <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm h-full">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1e5aad] to-[#3b82f6] flex items-center justify-center shadow-lg shadow-blue-500/30">
                  <Calendar size={18} className="text-white" />
                </div>
                <div>
                  <h2 className="text-white" style={{ fontWeight: 600 }}>
                    {t('Vos informations', 'Your Information')}
                  </h2>
                  {selectedDate && selectedTime && (
                    <p className="text-[#3b82f6] text-xs mt-0.5">
                      {lang === 'fr'
                        ? `📅 ${selectedDate} ${monthNames[currentMonth]} — ${selectedTime}`
                        : `📅 ${monthNames[currentMonth]} ${selectedDate} — ${selectedTime}`}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-white/60 text-xs uppercase tracking-wider mb-2">
                    {t('Nom complet *', 'Full Name *')}
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                    placeholder={t('Jean Tremblay', 'John Smith')}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/25 focus:border-[#3b82f6]/50 focus:bg-white/8 outline-none transition-all duration-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-white/60 text-xs uppercase tracking-wider mb-2">
                    {t('Courriel *', 'Email *')}
                  </label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                    placeholder="jean@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/25 focus:border-[#3b82f6]/50 focus:bg-white/8 outline-none transition-all duration-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-white/60 text-xs uppercase tracking-wider mb-2">
                    {t('Téléphone *', 'Phone *')}
                  </label>
                  <input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))}
                    placeholder="+1 (514) 555-0123"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/25 focus:border-[#3b82f6]/50 focus:bg-white/8 outline-none transition-all duration-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-white/60 text-xs uppercase tracking-wider mb-2">
                    {t('Service souhaité', 'Service of Interest')}
                  </label>
                  <select
                    value={formData.service}
                    onChange={e => setFormData(p => ({ ...p, service: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-[#3b82f6]/50 outline-none transition-all duration-200 text-sm appearance-none"
                    style={{ background: 'rgba(255,255,255,0.05)' }}
                  >
                    <option value="" style={{ background: '#0a1628' }}>{t('Choisir...', 'Select...')}</option>
                    {services.map(s => (
                      <option key={s} value={s} style={{ background: '#0a1628' }}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label className="block text-white/60 text-xs uppercase tracking-wider mb-2">
                  {t('Message', 'Message')}
                </label>
                <textarea
                  rows={5}
                  value={formData.message}
                  onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                  placeholder={t(
                    'Décrivez brièvement votre situation financière ou vos objectifs...',
                    'Briefly describe your financial situation or goals...'
                  )}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/25 focus:border-[#3b82f6]/50 focus:bg-white/8 outline-none transition-all duration-200 text-sm resize-none"
                />
              </div>

              {(!selectedDate || !selectedTime) && (
                <p className="mt-4 text-[#c9a84c]/80 text-xs">
                  {t('⚠ Veuillez sélectionner une date et une heure dans le calendrier.', '⚠ Please select a date and time from the calendar.')}
                </p>
              )}

              <button
                type="submit"
                disabled={!selectedDate || !selectedTime}
                className="group w-full mt-6 py-4 rounded-xl bg-gradient-to-r from-[#1e5aad] to-[#3b82f6] text-white hover:from-[#2563eb] hover:to-[#60a5fa] transition-all duration-300 shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-[1.02] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
                style={{ fontWeight: 600 }}
              >
                <Calendar size={18} />
                {t('Réserver ma consultation gratuite', 'Book My Free Consultation')}
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <p className="text-center text-white/25 text-xs mt-4">
                {t(
                  '✓ Sans frais · ✓ Sans engagement · ✓ Confirmation par email',
                  '✓ No charge · ✓ No commitment · ✓ Email confirmation'
                )}
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
