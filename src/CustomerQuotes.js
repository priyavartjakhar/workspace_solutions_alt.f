import React from 'react';
import './workspace_css/CustomerQuotes.css';

const quotes = [
  {
    text: "It felt like an actual office, not a borrowed space. That made a difference to our clients.",
    author: "Rahul G.",
    title: "Founder, recruitment firm"
  },
  {
    text: "The virtual office process was surprisingly smooth. We were registered in 3 days.",
    author: "Devika M.",
    title: "Partner, law firm"
  },
  {
    text: "We finally found a space that matched our brand without breaking the bank.",
    author: "Karan S.",
    title: "Creative Director, media agency"
  },
  {
    text: "Clients loved visiting our new space. It feels professional and polished.",
    author: "Sneha T.",
    title: "Consultant, business services"
  },
  {
    text: "Quick setup, no nonsense, and great support. Just what we needed.",
    author: "Amit R.",
    title: "CEO, tech startup"
  },
  {
    text: "Everything was clear, clean, and client-ready from day one.",
    author: "Neha D.",
    title: "Co-founder, design studio"
  },
  {
    text: "From onboarding to setup, the process was seamless and professional.",
    author: "Rohan M.",
    title: "Operations Lead, SaaS company"
  },
  {
    text: "Their team understood our needs better than we did. Exceptional service!",
    author: "Isha P.",
    title: "Founder, wellness startup"
  },
  {
    text: "The vibe here is unmatched. It’s inspiring just walking in every day.",
    author: "Mehul S.",
    title: "Product Manager, fintech firm"
  },
  {
    text: "Highly recommend for startups looking for credibility without huge overheads.",
    author: "Ananya R.",
    title: "Co-founder, edtech platform"
  },
  {
    text: "We switched from a coworking giant, and this feels way more personal.",
    author: "Tushar K.",
    title: "Head of Marketing, D2C brand"
  },
  {
    text: "Fast, responsive, and reliable. A total game-changer for our remote team.",
    author: "Vidhi L.",
    title: "People Ops, remote-first agency"
  }
];

export default function CustomerQuotes() {
  return (
    <div className="wps-quotes-section">
      <h2 className="wps-quotes-title">Testimonials</h2>
      <div className="wps-fade-mask">
        <div className="wps-scrolling-container">
          {quotes.map((quote, index) => (
            <div className="wps-quote-card" key={index}>
              <p className="wps-quote-text">“{quote.text}”</p>
              <div className="wps-quote-author">— {quote.author}, <span>{quote.title}</span></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
