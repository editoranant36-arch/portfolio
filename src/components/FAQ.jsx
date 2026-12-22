import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQ_ITEMS } from '../data/portfolioData';
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from './motionConstants';
import { SectionHeaderReveal } from './MotionPrimitives';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section id="faq" className="section">
      <div className="container">
        <SectionHeaderReveal>
          <span className="section-eyebrow">
            <HelpCircle size={14} />
            FAQ
          </span>
          <h2 className="section-title gradient-text">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Quick answers for recruiters, hiring managers, and collaborators regarding my background, training, and role readiness.
          </p>
        </SectionHeaderReveal>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-trigger-${index}`;

            return (
              <motion.div
                key={item.question}
                className={`faq-item ${isOpen ? 'open' : ''}`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.4, delay: index * 0.06, ease: EASE_OUT_EXPO }}
              >
                <button
                  id={buttonId}
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(index)}
                >
                  <span>{item.question}</span>
                  <ChevronDown size={19} className="faq-chevron" aria-hidden="true" />
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="faq-answer"
                  >
                    {item.answer}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
