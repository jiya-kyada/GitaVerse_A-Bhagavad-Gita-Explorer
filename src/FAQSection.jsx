// Mirrors the "Frequently Asked Questions" section on bhagavadgita.com:
// spaced rounded cards with serif questions and a terracotta + / x icon.
const FAQS = [
  {
    q: 'How many chapters are in the Bhagavad Gita?',
    a: 'The Bhagavad Gita contains 18 chapters with a total of 700 verses (shlokas). It is part of the Indian epic Mahabharata and presents a conversation between Lord Krishna and Arjuna on the battlefield of Kurukshetra.',
  },
  {
    q: 'Who wrote the Bhagavad Gita?',
    a: 'The Bhagavad Gita is traditionally attributed to the sage Ved Vyasa, who composed it as part of the Mahabharata. It records the dialogue between Lord Krishna and the warrior Arjuna.',
  },
  {
    q: 'What are the benefits of reading the Bhagavad Gita?',
    a: 'Readers often find clarity on duty, purpose, and detachment from outcomes, along with practical guidance for facing difficult decisions, managing the mind, and cultivating inner peace.',
  },
  {
    q: 'Is the Bhagavad Gita available with commentaries?',
    a: 'Yes. Every verse here includes commentary alongside the Sanskrit text, transliteration, and translation, to help explain the meaning and context in greater depth.',
  },
  {
    q: 'Can I read Bhagavad Gita in Hindi and English?',
    a: 'Yes, use the language switcher in the navbar (EN / HI) to toggle translations and commentary between English and Hindi on any chapter or verse page.',
  },
  {
    q: 'What is the main message of the Bhagavad Gita?',
    a: 'At its core, the Gita teaches performing one\u2019s duty selflessly, without attachment to the results, while cultivating devotion, knowledge, and equanimity of mind.',
  },
  {
    q: 'What are the different yogas explained in Bhagavad Gita?',
    a: 'The Gita describes several paths to the divine: Karma Yoga (selfless action), Bhakti Yoga (devotion), Jnana Yoga (knowledge), and Dhyana Yoga (meditation), among others.',
  },
];

export default function FAQSection() {
  return (
    <section className="gita-section">
      <div className="gita-container-narrow">
        <div className="text-center">
          <h2 className="gita-section__title">Frequently Asked Questions</h2>
          <p className="gita-section__subtitle">
            Everything you need to know about the Bhagavad Gita
          </p>
        </div>

        <div className="accordion gita-faq-list" id="gitaFaqAccordion">
          {FAQS.map((item, i) => (
            <div className="gita-faq-item" key={i}>
              <h3 className="accordion-header m-0" id={`faq-heading-${i}`}>
                <button
                  className={`accordion-button ${i === 0 ? '' : 'collapsed'}`}
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#faq-collapse-${i}`}
                  aria-expanded={i === 0 ? 'true' : 'false'}
                  aria-controls={`faq-collapse-${i}`}
                >
                  <span>{item.q}</span>
                  <span className="gita-faq-icon" aria-hidden="true">+</span>
                </button>
              </h3>
              <div
                id={`faq-collapse-${i}`}
                className={`accordion-collapse collapse ${i === 0 ? 'show' : ''}`}
                aria-labelledby={`faq-heading-${i}`}
                data-bs-parent="#gitaFaqAccordion"
              >
                <div className="accordion-body">{item.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
