import { useRef } from 'react';
import { Link } from 'react-router';
import { motion, useInView } from 'motion/react';
import {
  LineChart, Shield, TrendingUp, Home, Umbrella, PiggyBank,
  ArrowRight, CheckCircle, Calendar
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

function AnimatedSection({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, ease: 'easeOut', delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function ServicesPage() {
  const { t } = useLanguage();

  const services = [
    {
      icon: LineChart,
      color: '#3b82f6',
      title: t('Planification financière', 'Financial Planning'),
      desc: t(
        'Une stratégie financière complète et personnalisée pour atteindre vos objectifs de vie. Nous analysons votre situation actuelle et construisons un plan clair pour votre avenir.',
        'A complete and personalized financial strategy to reach your life goals. We analyze your current situation and build a clear plan for your future.'
      ),
      features: [
        t('Analyse de votre situation financière', 'Financial situation analysis'),
        t('Plan financier personnalisé', 'Personalized financial plan'),
        t("Optimisation fiscale", 'Tax optimization'),
        t('Suivis réguliers', 'Regular monitoring'),
      ],
    },
    {
      icon: Shield,
      color: '#c9a84c',
      title: t("Solutions d'assurance", 'Insurance Solutions'),
      desc: t(
        "Protégez ce qui compte le plus. Vie, invalidité, maladies graves, assurance hypothécaire — nous trouvons la protection adaptée à votre réalité.",
        'Protect what matters most. Life, disability, critical illness, mortgage insurance — we find the protection that fits your reality.'
      ),
      features: [
        t('Assurance vie', 'Life insurance'),
        t('Assurance invalidité', 'Disability insurance'),
        t('Maladies graves', 'Critical illness'),
        t('Assurance hypothécaire', 'Mortgage insurance'),
      ],
    },
    {
      icon: TrendingUp,
      color: '#10b981',
      title: t("Stratégies d'investissement", 'Investment Strategies'),
      desc: t(
        'Faites fructifier votre patrimoine avec des stratégies éprouvées. REER, CELI, fonds communs — maximisez chaque dollar investi.',
        'Grow your wealth with proven strategies. RRSP, TFSA, mutual funds — maximize every dollar invested.'
      ),
      features: [
        t('Portefeuille diversifié', 'Diversified portfolio'),
        t('REER & CELI', 'RRSP & TFSA'),
        t('Fonds communs de placement', 'Mutual funds'),
        t('Gestion du risque', 'Risk management'),
      ],
    },
    {
      icon: Home,
      color: '#8b5cf6',
      title: t('Planification retraite', 'Retirement Planning'),
      desc: t(
        'Commencez tôt, vivez sereinement. Nous bâtissons votre plan de retraite pour que vous puissiez profiter pleinement de cette étape de vie.',
        'Start early, live peacefully. We build your retirement plan so you can fully enjoy this life stage.'
      ),
      features: [
        t('Projection de retraite', 'Retirement projection'),
        t('REER et optimisation', 'RRSP and optimization'),
        t('Revenu de retraite stable', 'Stable retirement income'),
        t('Transfert de patrimoine', 'Wealth transfer'),
      ],
    },
    {
      icon: Umbrella,
      color: '#f59e0b',
      title: t('Protection du patrimoine', 'Wealth Protection'),
      desc: t(
        'Préservez le fruit de votre travail. Stratégies testamentaires, fiducies et planification successorale pour transmettre votre héritage.',
        'Preserve the fruits of your labor. Estate strategies, trusts, and succession planning to pass on your legacy.'
      ),
      features: [
        t('Planification successorale', 'Estate planning'),
        t('Stratégies testamentaires', 'Will strategies'),
        t("Protection des actifs", 'Asset protection'),
        t("Transmission d'héritage", 'Legacy transfer'),
      ],
    },
    {
      icon: PiggyBank,
      color: '#ef4444',
      title: t("Analyse des besoins financiers", 'Financial Needs Analysis'),
      desc: t(
        "Nous analysons en profondeur votre situation financière pour identifier vos besoins réels et bâtir une stratégie sur mesure.",
        "We deeply analyze your financial situation to identify your real needs and build a tailored strategy."
      ),
      features: [
        t('REEE pour les enfants', 'RESP for children'),
        t("Épargne pour l'achat immobilier", 'Real estate savings'),
        t('Compte épargne libre d\'impôt', 'Tax-free savings account'),
        t("Fonds d'urgence", 'Emergency fund'),
      ],
    },
  ];

  return (
    <div className="bg-[#060f1e] pt-24">
      {/* Header */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#1e5aad]/10 rounded-full blur-[100px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[#c9a84c] text-xs uppercase tracking-widest mb-4">
              {t('Nos services', 'Our Services')}
            </p>
            <h1 className="text-white mb-6" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700, lineHeight: 1.1 }}>
              {t('Solutions financières complètes', 'Complete Financial Solutions')}
            </h1>
            <p className="text-white/50 text-lg max-w-2xl mx-auto leading-relaxed">
              {t(
                'De la planification à la protection, chaque service est conçu pour vous accompagner à chaque étape de votre parcours financier.',
                'From planning to protection, every service is designed to support you at every stage of your financial journey.'
              )}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <AnimatedSection key={service.title} delay={i * 0.05}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="group relative p-8 rounded-3xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden"
                >
                  <div
                    className="absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity duration-500"
                    style={{ background: service.color }}
                  />

                  <div className="relative flex gap-6">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300"
                      style={{ background: `${service.color}20`, border: `1px solid ${service.color}30` }}
                    >
                      <Icon size={24} style={{ color: service.color }} />
                    </div>

                    <div className="flex-1">
                      <h3 className="text-white mb-3" style={{ fontSize: '1.15rem', fontWeight: 600 }}>
                        {service.title}
                      </h3>
                      <p className="text-white/50 text-sm leading-relaxed mb-5">{service.desc}</p>

                      <div className="grid grid-cols-2 gap-2">
                        {service.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-2 text-white/60 text-xs">
                            <CheckCircle size={12} style={{ color: service.color, flexShrink: 0 }} />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="rounded-3xl bg-gradient-to-br from-[#1e5aad]/20 to-[#3b82f6]/10 border border-[#3b82f6]/20 p-12 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-[#1e5aad]/5 to-[#c9a84c]/5" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-24 bg-[#3b82f6]/20 rounded-full blur-2xl" />
              <div className="relative">
                <Calendar size={40} className="text-[#3b82f6] mx-auto mb-6" />
                <h2 className="text-white mb-4" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', fontWeight: 700 }}>
                  {t('Discutons de vos besoins', "Let's discuss your needs")}
                </h2>
                <p className="text-white/60 mb-8 max-w-lg mx-auto">
                  {t(
                    'Chaque situation est unique. Réservez une consultation gratuite pour trouver le service qui vous convient.',
                    'Every situation is unique. Book a free consultation to find the service that suits you.'
                  )}
                </p>
                <Link
                  to="/book"
                  className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#1e5aad] to-[#3b82f6] text-white hover:from-[#2563eb] hover:to-[#60a5fa] transition-all duration-300 shadow-xl shadow-blue-500/30 hover:scale-105"
                  style={{ fontWeight: 600 }}
                >
                  {t('Consultation gratuite', 'Free Consultation')}
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
