import React, { useState } from 'react'
import CtaBand from '../components/CtaBand'
import plans from '../data/plans'
import faqs from '../data/faqs'

const Membership = () => {
  const [openFaqs, setOpenFaqs] = useState([]);

  return (
    <>
      <div className="page" id="page-membership">
        <div className="mem-hero">
          <div className="mem-hero-bg" />
          <div className="mem-hero-ov" />
          <div style={{position:"relative",zIndex:2}}>
            <div className="page-hero-tag">Membership Plans</div>
            <div className="page-hero-title">Membership <span>Pricing</span></div>
          </div>
        </div>
        <section className="sec bg-black">
          <div className="rv">
            <div className="tag">Pricing <span>Plans</span></div>
            <h2 className="h1">Best <span>Plan</span> For You</h2>
          </div>
          <div className="plans-wrap rv">
            {plans.map((p, i) => (
              <div key={i} className={`plan${p.badge ? ' hot' : ''}`}>
                {p.badge && (
                  <div className="plan-badge">
                    {p.badge}
                  </div>
                )}
                <div className="plan-nm">{p.name}</div>
<div className="plan-price"><span>৳</span>{p.price}</div>

                <div className="plan-cycle">{p.cycle}</div>
                <div className="plan-sep" />
                <ul className="plan-feats">
                  {p.features.map((f, fi) => (
                    <li key={fi} className={f.ok ? '' : 'off'}>
                      <span className="ck">{f.ok ? '✓' : '✗'}</span>
                      <div>{f.text}</div>
                    </li>
                  ))}
                </ul>
                <a href="#" onClick={e => e.preventDefault()} className={`p-btn ${p.badge ? 'p-fl' : 'p-ol'}`}>
                  {p.badge ? 'Join Now' : 'Get Started'}
                </a>
              </div>
            ))}
          </div>
        </section>
        <section className="faq-sec sec">
          <div className="rv">
            <div className="tag">FAQ</div>
            <h2 className="h1">Your <span>Questions</span> Answered</h2>
          </div>
          <div className="faq-wrap rv" id="faqWrap">
            {faqs.map((f, i) => {
              const isOpen = openFaqs.includes(i);
              const toggleFaq = () => {
                setOpenFaqs(prev => 
                  isOpen 
                    ? prev.filter(idx => idx !== i)
                    : [...prev, i]
                );
              };
              return (
                <div key={i} className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <div className="faq-q" onClick={toggleFaq}>
                    <div className="faq-q-txt">{f.q}</div>
                    <div className="faq-icon">{isOpen ? '−' : '+'}</div>
                  </div>
                  <div className="faq-ans">
                    <div className="faq-ans-txt">{f.a}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
        <CtaBand
          en="Join <em>Today.</em><br />First Month <strong>50% Off.</strong>"
          btnText="Contact Us"
          onClick={e => e.preventDefault()}
          btnClass="btn-w"
        />
      </div>
    </>
  )
}

export default Membership

