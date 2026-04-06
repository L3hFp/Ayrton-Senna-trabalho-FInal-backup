// pages/Legacy.jsx
import React from 'react';
import '../styles/Legacy.css';

const Legacy = () => {
  // Ícones SVG customizados
  const icons = {
    crown: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/>
      </svg>
    ),
    shield: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <path d="M9 12l2 2 4-4"/>
      </svg>
    ),
    heart: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    ),
    flag: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/>
        <line x1="4" y1="22" x2="4" y2="15"/>
      </svg>
    ),
    lightning: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
      </svg>
    ),
    quote: (
      <svg viewBox="0 0 24 24" fill="currentColor" stroke="none">
        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
      </svg>
    )
  };

  const pillars = [
    {
      title: 'Safety Revolution',
      desc: 'His tragic passing at Imola 1994 transformed Formula 1 safety forever, saving countless lives through mandatory changes.',
      icon: icons.shield,
      number: '0',
      label: 'Driver fatalities since 1994'
    },
    {
      title: 'Instituto Ayrton Senna',
      desc: 'Educational foundation created by his sister Viviane, providing opportunities to millions of Brazilian children.',
      icon: icons.heart,
      number: '3M+',
      label: 'Lives transformed'
    },
    {
      title: 'National Hero',
      desc: 'Elevated Brazil on the world stage, becoming the ultimate symbol of determination, faith and excellence.',
      icon: icons.flag,
      number: '#1',
      label: 'Greatest Brazilian sportsman'
    },
    {
      title: 'Driving Mastery',
      desc: 'Revolutionized wet weather performance and qualifying precision, setting standards that remain unmatched.',
      icon: icons.lightning,
      number: '65',
      label: 'Pole positions record'
    }
  ];

  const memories = [
    {
      year: '1988',
      moment: 'First World Title',
      detail: '8 wins, 13 poles - Dominant season with McLaren',
      color: '#e85e00'
    },
    {
      year: '1990',
      moment: 'Second Crown',
      detail: 'Epic battle with Prost at Suzuka',
      color: '#e85e00'
    },
    {
      year: '1991',
      moment: 'Third Championship',
      detail: 'Victory at home in Brazil, driving with only 6 gears',
      color: '#e85e00'
    },
    {
      year: '1994',
      moment: 'Eternal Legacy',
      detail: 'Imola, May 1st - Forever remembered',
      color: '#e85e00'
    }
  ];

  const words = [
    {
      quote: "And suddenly I realized that I was no longer driving the car consciously. I was driving it by a kind of instinct, only I was in a different dimension.",
      source: "Monaco 1988 Qualifying"
    },
    {
      quote: "Racing, competing, is in my blood. It's part of me, it's part of my life; I have been doing it all my life and it stands out above everything else.",
      source: "On his passion for racing"
    },
    {
      quote: "Money is a strange thing. It ranks with love as our greatest source of joy, and with death as our greatest source of anxiety.",
      source: "Interview, 1991"
    }
  ];

  return (
    <div className="legacy-page">
      {/* Hero Section */}
      <section className="legacy-hero">
        <div className="hero-pattern"></div>
        <div className="hero-content">
          <div className="crown-trio">
            <span className="crown-icon">{icons.crown}</span>
            <span className="crown-icon">{icons.crown}</span>
            <span className="crown-icon">{icons.crown}</span>
          </div>
          <h1 className="hero-title">
            <span className="title-outline">ETERNAL</span>
            <span className="title-solid">LEGACY</span>
          </h1>
          <p className="hero-tagline">"Heroes never die, they just drive faster"</p>
          <div className="lifetime">1960 — 1994</div>
        </div>
        <div className="hero-helmet-glow"></div>
      </section>

      {/* Impact Grid */}
      <section className="impact-section">
        <div className="section-header">
          <span className="section-number">01</span>
          <h2>Lasting Impact</h2>
        </div>
        <div className="pillars-grid">
          {pillars.map((pillar, index) => (
            <div key={index} className="pillar-card" style={{ animationDelay: `${index * 0.15}s` }}>
              <div className="pillar-glow"></div>
              <div className="pillar-icon">{pillar.icon}</div>
              <h3>{pillar.title}</h3>
              <p>{pillar.desc}</p>
              <div className="pillar-stat">
                <span className="stat-big">{pillar.number}</span>
                <span className="stat-small">{pillar.label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Championship Moments */}
      <section className="moments-section">
        <div className="section-header dark">
          <span className="section-number">02</span>
          <h2>Championship Moments</h2>
        </div>
        <div className="moments-timeline">
          {memories.map((memory, index) => (
            <div key={index} className="moment-node" style={{ '--moment-color': memory.color }}>
              <div className="node-year">{memory.year}</div>
              <div className="node-content">
                <h4>{memory.moment}</h4>
                <p>{memory.detail}</p>
              </div>
              <div className="node-line"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Quotes */}
      <section className="words-section">
        <div className="section-header">
          <span className="section-number">03</span>
          <h2>Words of a Champion</h2>
        </div>
        <div className="quotes-container">
          {words.map((item, index) => (
            <div key={index} className="quote-block">
              <div className="quote-mark">{icons.quote}</div>
              <blockquote>{item.quote}</blockquote>
              <cite>
                <span className="cite-line"></span>
                {item.source}
              </cite>
            </div>
          ))}
        </div>
      </section>

      {/* Final Tribute */}
      <section className="tribute-final">
        <div className="tribute-content">
          <h2>Senna Sempre</h2>
          <p>
            Ayrton Senna da Silva transcended motorsport. He was a symbol of perfection, 
            a humanitarian who cared deeply for his people, and an inspiration to millions 
            who strive for excellence. His spirit lives on in every driver who pushes beyond 
            limits, in every child educated by his foundation, and in every Brazilian heart 
            that beats with pride.
          </p>
          <div className="tribute-signature">
            <div className="signature-text">Always Remembered</div>
            <div className="signature-year">1960 — 1994</div>
          </div>
        </div>
        <div className="tribute-visual">
          {/* Fogo Eterno Melhorado */}
          <div className="eternal-flame-container">
            <div className="flame-glow"></div>
            <div className="flames-wrapper">
              <div className="flame-outer"></div>
              <div className="flame-middle"></div>
              <div className="flame-inner"></div>
              <div className="flame-core"></div>
              <div className="spark"></div>
              <div className="spark"></div>
              <div className="spark"></div>
              <div className="spark"></div>
              <div className="spark"></div>
              <div className="spark"></div>
            </div>
            <div className="flame-base-structure">
              <span className="flame-base-text">S12</span>
            </div>
          </div>
        </div>
      </section>

      {/* Checkered Flag Bottom */}
      <div className="checkered-end"></div>
    </div>
  );
};

export default Legacy;