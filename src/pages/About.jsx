import React from 'react'
import CtaBand from '../components/CtaBand'

const About = () => {
  return (
    <div className="page" id="page-about">
      <div className="about-hero">
        <div className="about-hero-bg" />
        <div className="about-hero-ov" />
        <div className="about-hero-content">
          <div className="page-hero-tag">About Us</div>
          <div className="page-hero-title">Power<span>Surge</span></div>
        </div>
      </div>
      <div className="about-split">
        <div className="ab-img-col">
          <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&q=80" alt="Gym" />
        </div>
        <div className="ab-txt-col rv-r">
          <div className="tag">Our Story</div>
          <h2 className="h1">Not Just a Gym,<br /><span> A Movement</span></h2>
          <p className="body-txt" style={{marginTop:"16px"}}>Founded in 2014, Powersurge Gym was built on one belief: that everyone deserves access to world-class training. We've grown from a single room to a 25,000 sq ft powerhouse, serving 12,000+ active members.</p>
          <div className="ab-vals">
            <div className="ab-val">
              <div className="ab-val-icon">💪</div>
              <div className="ab-val-title">Strength First</div>
              <div className="ab-val-desc">Every program built around building real, functional strength that lasts a lifetime.</div>
            </div>
            <div className="ab-val">
              <div className="ab-val-icon">🏆</div>
              <div className="ab-val-title">Elite Coaching</div>
              <div className="ab-val-desc">Coaches who have competed at national & international level guiding you daily.</div>
            </div>
            <div className="ab-val">
              <div className="ab-val-icon">🤝</div>
              <div className="ab-val-title">Community</div>
              <div className="ab-val-desc">A brotherhood and sisterhood of athletes who push each other to be their best.</div>
            </div>
            <div className="ab-val">
              <div className="ab-val-icon">📊</div>
              <div className="ab-val-title">Results</div>
              <div className="ab-val-desc">Data-driven training programs with measurable outcomes. Results or refund.</div>
            </div>
          </div>
          <a href="#" onClick={e => e.preventDefault()} className="btn-r">Join Today</a>
        </div>
      </div>
      <div className="about-timeline rv">
        <div className="tl-head">
          <div>
            <div className="tag">Our Journey</div>
            <h2 className="h1">Our <span>History</span></h2>
          </div>
        </div>
        <div className="tl-items">
          <div className="tl-item">
            <div className="tl-dot" />
            <div className="tl-year">2014</div>
            <div className="tl-event">Founded</div>
            <div className="tl-desc">Started with a single gym floor and 5 coaches. 500 founding members joined in month one.</div>
          </div>
          <div className="tl-item">
            <div className="tl-dot" />
            <div className="tl-year">2017</div>
            <div className="tl-event">Expansion</div>
            <div className="tl-desc">Expanded to 15,000 sq ft. Added combat zone, Olympic platform, and CrossFit rig.</div>
          </div>
          <div className="tl-item">
            <div className="tl-dot" />
            <div className="tl-year">2020</div>
            <div className="tl-event">Recognition</div>
            <div className="tl-desc">Voted #1 gym in the city 3 years running. 50 coaches on staff. 8,000 members.</div>
          </div>
          <div className="tl-item">
            <div className="tl-dot" />
            <div className="tl-year">2024</div>
            <div className="tl-event">Today</div>
            <div className="tl-desc">25,000 sq ft. 12,000+ members. 50+ coaches. The undisputed #1 gym in the region.</div>
          </div>
        </div>
      </div>
      <CtaBand
        en="Ready?<br /><span style={{WebkitTextStroke:'1.5px var(--wht)',color:'transparent'}}>Start Today.</span>"
        btnText="Free Trial"
        onClick={e => e.preventDefault()}
        btnClass="btn-w"
      />
    </div>
  )
}

export default About

