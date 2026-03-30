import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Person, Expense, Settlement } from '@/types/expense';
import { simplifyDebts, generateWhatsAppSummary } from '@/utils/settlement';

interface SettlementViewProps {
  people: Person[];
  expenses: Expense[];
  sessionName: string;
}

const SettlementView = ({ people, expenses, sessionName }: SettlementViewProps) => {
  const settlements = simplifyDebts(people, expenses);
  const nameMap = new Map(people.map((p) => [p.id, p.name]));
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  });

  const topHalfY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const bottomHalfY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const tearOpacity = useTransform(scrollYProgress, [0.2, 0.6], [0, 1]);
  const tearGap = useTransform(scrollYProgress, [0, 1], [0, 24]);

  const handleWhatsApp = () => {
    const text = generateWhatsAppSummary(sessionName, people, settlements);
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const handleCopyText = () => {
    const text = generateWhatsAppSummary(sessionName, people, settlements);
    navigator.clipboard.writeText(text);
  };

  const handleExportPDF = () => {
    window.print();
  };

  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);

  return (
    <div className="space-y-6">
      {/* Receipt Tear Animation */}
      <div ref={containerRef} className="relative">
        <div className="overflow-hidden">
          {/* Top half of receipt */}
          <motion.div
            style={{ y: topHalfY }}
            className="neo-card receipt-texture p-6 relative"
          >
            <div className="text-center">
              <h3 className="text-3xl font-bold font-display uppercase">🧾 THE BILL</h3>
              <p className="font-mono-neo text-sm text-muted-foreground mt-1">{sessionName}</p>
              <div className="border-b-[3px] border-dashed border-foreground my-4" />
              <div className="flex justify-between font-mono-neo text-sm mb-1">
                <span>Total Expenses</span>
                <span className="font-bold">₹{totalExpenses.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-mono-neo text-sm mb-1">
                <span>People</span>
                <span className="font-bold">{people.length}</span>
              </div>
              <div className="flex justify-between font-mono-neo text-sm">
                <span>Transactions</span>
                <span className="font-bold">{expenses.length}</span>
              </div>
            </div>
            {/* Torn edge */}
            <div className="absolute bottom-0 left-0 right-0 h-4 overflow-hidden">
              <svg viewBox="0 0 400 16" className="w-full" preserveAspectRatio="none">
                <path
                  d="M0,0 L10,12 L20,4 L30,14 L40,2 L50,10 L60,6 L70,16 L80,4 L90,12 L100,2 L110,14 L120,6 L130,10 L140,4 L150,16 L160,2 L170,12 L180,6 L190,14 L200,4 L210,10 L220,2 L230,16 L240,6 L250,12 L260,4 L270,14 L280,2 L290,10 L300,6 L310,16 L320,4 L330,12 L340,2 L350,14 L360,6 L370,10 L380,4 L390,16 L400,8 L400,16 L0,16 Z"
                  fill="hsl(var(--background))"
                />
              </svg>
            </div>
          </motion.div>

          {/* Tear gap */}
          <motion.div style={{ height: tearGap }} />

          {/* Bottom half - Settlement Summary */}
          <motion.div
            style={{ y: bottomHalfY, opacity: tearOpacity }}
            className="neo-card p-6 bg-primary text-primary-foreground relative"
          >
            {/* Torn edge top */}
            <div className="absolute top-0 left-0 right-0 h-4 overflow-hidden -translate-y-full">
              <svg viewBox="0 0 400 16" className="w-full rotate-180" preserveAspectRatio="none">
                <path
                  d="M0,0 L10,12 L20,4 L30,14 L40,2 L50,10 L60,6 L70,16 L80,4 L90,12 L100,2 L110,14 L120,6 L130,10 L140,4 L150,16 L160,2 L170,12 L180,6 L190,14 L200,4 L210,10 L220,2 L230,16 L240,6 L250,12 L260,4 L270,14 L280,2 L290,10 L300,6 L310,16 L320,4 L330,12 L340,2 L350,14 L360,6 L370,10 L380,4 L390,16 L400,8 L400,16 L0,16 Z"
                  fill="hsl(var(--primary))"
                />
              </svg>
            </div>

            <h3 className="text-2xl font-bold font-display uppercase text-center mb-4">
              ✂️ SETTLE UP
            </h3>

            {settlements.length === 0 ? (
              <p className="text-center font-mono-neo">All settled! No payments needed 🎉</p>
            ) : (
              <div className="space-y-3">
                <p className="text-center font-mono-neo text-sm opacity-80">
                  Only {settlements.length} transaction{settlements.length > 1 ? 's' : ''} needed!
                </p>
                {settlements.map((s: Settlement, i: number) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center justify-between border-[2px] border-primary-foreground p-3"
                    style={{ boxShadow: '3px 3px 0px hsl(var(--primary-foreground) / 0.3)' }}
                  >
                    <div className="font-bold">
                      <span>{nameMap.get(s.from)}</span>
                      <span className="mx-2">→</span>
                      <span>{nameMap.get(s.to)}</span>
                    </div>
                    <span className="font-mono-neo font-bold text-lg">₹{s.amount.toFixed(0)}</span>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Export Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button onClick={handleWhatsApp} className="neo-btn bg-secondary text-secondary-foreground flex-1">
          📱 Share on WhatsApp
        </button>
        <button onClick={handleCopyText} className="neo-btn bg-muted text-foreground flex-1">
          📋 Copy Summary
        </button>
        <button onClick={handleExportPDF} className="neo-btn bg-primary text-primary-foreground flex-1">
          📄 Export PDF
        </button>
      </div>
    </div>
  );
};

export default SettlementView;
