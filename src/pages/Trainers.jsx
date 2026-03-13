import React from 'react'
import CtaBand from '../components/CtaBand'
import trainers from '../data/trainers'

const Trainers = () => {
  return (
    <>
      <div className="page" id="page-trainers">
        <div className="trainers-hero">
          <div className="trainers-hero-bg" />
          <div className="trainers-hero-ov" />
          <div style={{position:"relative",zIndex:2}}>
            <div className="page-hero-tag">Our Trainers</div>
            <div className="page-hero-title">Elite <span>Coaching</span></div>
          </div>
        </div>
        <section className="sec" style={{background:"var(--blk)"}}>
          <div className="rv" style={{marginBottom:"38px"}}>
            <div className="tag">Meet The Team</div>
            <h2 className="h1">Our <span>Coaches</span></h2>
          </div>
          <div className="trainers-grid-full rv">
            {trainers.map((t, idx) => (
              <div key={idx} className="tr-card">
                <div className="tr-bg">
                  {t.img ? (
                    <img src={t.img} alt="Trainer" />
                  ) : (
                    <div
                      style={{
                        fontSize: '80px',
                        background: 'linear-gradient(160deg,#150000,#0c0c0c)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      {t.icon}
                    </div>
                  )}
                </div>
                <div className="tr-fade" />
                {t.badge && <div className="tr-badge">{t.badge}</div>}
                <div className="tr-body">
                  <div className="tr-nm">{t.name}</div>
                  <div className="tr-role">{t.role}</div>
                  <div className="tr-bio">{t.bio}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
        <CtaBand
          en="Best <em>Coaches</em><br />For <strong>Your Training</strong>"
          btnText="Book Session"
          onClick={e => e.preventDefault()}
          btnClass="btn-w"
        />
      </div>
    </>
  )
}

export default Trainers

