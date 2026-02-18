import { useState } from 'react';
import './FAQ.css';

interface FAQItemData {
  question: string;
  answer: string;
}

const faqData: FAQItemData[][] = [
  [
    {
      question: 'WHERE CAN I LEARN HOW TO USE ADCENTRL?',
      answer:
        'We provide video tutorials, guides, and a comprehensive knowledge base accessible from your dashboard. Our support team is also available via live chat.',
    },
    {
      question: 'CAN I HOST AND USE ADCENTRL ON MY OWN SERVER?',
      answer:
        'AdCentrl is a cloud-based SaaS product. Self-hosting is not currently available, but enterprise arrangements may be discussed with our team.',
    },
    {
      question: 'MY NEEDS EXCEED ALL THE MONTHLY PLANS. WHAT ARE MY OPTIONS?',
      answer:
        'Contact us to discuss a custom enterprise plan tailored to your exact volume and feature requirements.',
    },
    {
      question: 'WHAT ARE EVENTS?',
      answer:
        'Events are any tracked actions — impressions, clicks, conversions, and custom-defined interactions your campaign generates.',
    },
    {
      question: 'WILL MY TRACKING STOP AFTER I REACH THE MONTHLY PLAN LIMIT?',
      answer:
        'No. Tracking continues and overages are billed at $0.02 per 1,000 additional events so you never lose data.',
    },
    {
      question: 'WHAT ARE THE OVERAGES?',
      answer:
        "Overage charges apply at $0.02 per every 1,000 events beyond your plan's monthly event cap.",
    },
  ],
  [
    {
      question: 'HOW OFTEN WILL I BE CHARGED?',
      answer:
        'Monthly plans are billed every 30 days. Yearly plans are billed once per year with a 20% discount applied.',
    },
    {
      question: 'WHEN CAN I UNSUBSCRIBE AND CANCEL MY PLAN?',
      answer:
        'You can cancel any time from your account settings. Your plan stays active until the end of the current billing period.',
    },
    {
      question: 'WHAT CAN I TRACK IN ADCENTRL?',
      answer:
        'You can track paid media clicks, organic traffic, impressions, conversions, landing page performance, offer performance, and much more.',
    },
    {
      question: 'DO I NEED TO ALSO PURCHASE ADDITIONAL HOSTING?',
      answer:
        'No additional hosting is required. AdCentrl is fully hosted in the cloud and included in your subscription.',
    },
    {
      question: 'IS MY DATA REMOVED AND LOST AFTER THE RETENTION PERIOD?',
      answer:
        'After the retention period ends, older data is archived. Upgrading your plan extends your data retention history.',
    },
    {
      question: 'WHAT MAKES ADCENTRL BETTER THAN OTHER POPULAR TRACKERS?',
      answer:
        'Our proprietary database gives unmatched drill-down depth, we process millions of clicks with minimal latency, and our pricing includes features others charge extra for.',
    },
  ],
];

const FAQItem = ({ question, answer }: FAQItemData) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`faq-item reveal ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
      <div className="faq-q">
        {question}
        <span className="chevron">▼</span>
      </div>
      {isOpen && <div className="faq-a">{answer}</div>}
    </div>
  );
};

const FAQ = () => {
  return (
    <section id="faq">
      <div className="container">
        <div className="reveal">
          <div className="section-eyebrow">◆ Support</div>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className="faq-grid">
          {faqData.map((column, colIndex) => (
            <div key={colIndex}>
              {column.map((item, itemIndex) => (
                <FAQItem key={itemIndex} question={item.question} answer={item.answer} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
