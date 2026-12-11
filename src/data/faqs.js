export const faqs = [
  {
    question: "What areas do you deliver to?",
    answer:
      "We deliver purified drinking water across Nairobi and surrounding areas, with plans to expand nationwide. Share your delivery location with our team and we will confirm availability and timing.",
  },
  {
    question: "How often should dispensers be serviced?",
    answer:
      "We recommend servicing your water dispenser every three to six months for hygiene and performance. Regular cleaning helps keep every pour fresh and your dispenser working reliably.",
  },
  {
    question: "Do you offer bulk water supply for offices?",
    answer:
      "Yes. We provide tailored bottled water and refill solutions for offices, schools, hotels, restaurants and other institutions. Tell us your team size and we will recommend a suitable plan.",
  },
  {
    question: "How do I place an order?",
    answer:
      "You can order through our website order page, call +254 780 818 238, or send us a message on WhatsApp. Our team will confirm availability, pricing and delivery details with you.",
  },
  {
    question: "Is your water certified and safe?",
    answer:
      "Yes. Our water is produced using modern purification and filtration systems and is handled under strict quality and hygiene procedures. Every bottle is prepared with care before delivery.",
  },
  {
    question: "What bottle sizes do you offer?",
    answer:
      "Our range includes 300ml, 500ml, 1.5-litre and 5-litre bottles, plus larger 10-litre and 20-litre refill containers for homes and offices. Availability may vary by product.",
  },
  {
    question: "Do you supply water dispensers?",
    answer:
      "We support homes and offices with water dispensing solutions and dispenser servicing. Contact us with your requirements and our team will help you choose the right setup.",
  },
  {
    question: "Can I schedule a repeat delivery?",
    answer:
      "Yes. For regular home or office supply, talk to our team about a repeat delivery arrangement so your water is replenished before you run out.",
  },
];

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};
