import React from 'react'
import CtaBand from '../components/CtaBand'

const heroSlides = [
  {
    id: 'hs0',
    bg: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&q=80',
    eye: 'Powersurge Gym — Est. 2018',
    title: ['Unleash The Beast', 'Inside You'],
    desc: 'World-class equipment. Elite coaches. A community that refuses to quit.',
    btn1: { type: 'r', text: 'Join Now' },
    btn2: { type: 'o', text: 'About Us →' }
  },
  {
    id: 'hs1',
    bg: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1600&q=80',
    eye: 'Strength Training',
    title: ['Forge Raw', 'Strength'],
    desc: '20 power racks, Olympic platforms, full barbell range.',
    btn1: { type: 'r', text: 'Pricing' },
    btn2: { type: 'o', text: 'Contact Us →' }
  },
  {
    id: 'hs2',
    bg: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1600&q=80',
    eye: 'Elite Coaching',
    title: ['Train With', 'The Best'],
    redFirst: true,
    desc: '50+ elite certified coaches. Former champions. Real results.',
    btn1: { type: 'r', text: 'Our Trainers' },
    btn2: { type: 'o', text: 'Join Today →' }
  },
  {
    id: 'hs3',
    bg: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=1600&q=80',
    eye: 'Cardio Zone',
    title: ['Fight For', 'Your Limits'],
    redFirst: true,
    desc: 'All necessary equipment for high-intensity cardio training and metabolic conditioning.',
    btn1: { type: 'r', text: 'Check Our Schedule' },
    btn2: { type: 'o', text: 'Contact Us →' }
  }
];

const Home = () => {
  return (
    <>
      <div className="page" id="page-home">
        {/* HERO SLIDER */}
        <div className="hero-wrap">
          {heroSlides.map((s, i) => (
            <div
              key={s.id}
              className={`h-slide${i === 0 ? ' on' : ''}`}
              id={s.id}
            >
              <div
                className="h-bg"
                style={{ backgroundImage: `url('${s.bg}')` }}
              />
              <div className="h-ov1" />
              <div className="h-ov2" />
              <div className="h-grid" />
              <div className="h-vbar" />
              <div className="h-content">
                <div className="h-eye">{s.eye}</div>
                <h1 className="h-title">
                  {s.redFirst && <span className="red">{s.title[0]}</span>}
                  {!s.redFirst && <span>{s.title[0]}</span>}
                  <span className={s.redFirst ? '' : 'ol'}>{s.title[1]}</span>
                </h1>
                <p className="h-desc">{s.desc}</p>
                <div className="h-acts">
                  <a href="#" onClick={e => e.preventDefault()} className={`btn-${s.btn1.type}`}>{s.btn1.text}</a>
                  <a href="#" onClick={e => e.preventDefault()} className={`btn-${s.btn2.type}`}>{s.btn2.text}</a>
                </div>
              </div>
            </div>
          ))}
          <div className="s-arrows">
            <button className="s-arr s-prev" id="hPrev">←</button>
            <button className="s-arr s-next" id="hNext">→</button>
          </div>
          <div className="s-dots" id="hDots">
            <div className="s-dot on" data-i="0" />
            <div className="s-dot" data-i="1" />
            <div className="s-dot" data-i="2" />
            <div className="s-dot" data-i="3" />
          </div>
          <div className="s-prog" id="sProg" />
        </div>

        {/* TICKER */}
        <div className="ticker">
          <div className="ticker-t">
            <span>Powerlifting</span><span className="dot">✦</span>
            <span>HIIT Surge</span><span className="dot">✦</span>
            <span>Combat Boxing</span><span className="dot">✦</span>
            <span>Cardio</span><span className="dot">✦</span>
            <span>Olympic Lifting</span><span className="dot">✦</span>
            <span>Nutrition Coaching</span><span className="dot">✦</span>
            <span>Powerlifting</span><span className="dot">✦</span>
            <span>HIIT Surge</span><span className="dot">✦</span>
            <span>Combat Boxing</span><span className="dot">✦</span>
            <span>Cardio</span><span className="dot">✦</span>
            <span>Olympic Lifting</span><span className="dot">✦</span>
            <span>Nutrition Coaching</span><span className="dot">✦</span>
          </div>
        </div>

        {/* STATS */}
        <div className="stats-row">
          <div className="stat rv">
            <div className="stat-n">12<em>K+</em></div>
            <div className="stat-l">Active Members</div>
          </div>
          <div className="stat rv">
            <div className="stat-n">50<em>+</em></div>
            <div className="stat-l">Elite Trainers</div>
          </div>
          <div className="stat rv">
            <div className="stat-n">25<em>K</em></div>
            <div className="stat-l">Sq Ft Facility</div>
          </div>
          <div className="stat rv">
            <div className="stat-n">8<em>Y</em></div>
            <div className="stat-l">Years Strong</div>
          </div>
        </div>

        {/* ABOUT STRIP */}
        <div className="home-about">
          <div className="ha-img rv-l">
            <img src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=900&q=80" alt="Gym" />
            <div className="ha-badge">
              <strong>8</strong>YEARS
            </div>
          </div>
          <div className="ha-content rv-r">
            <div className="tag">About Us</div>
            <h2 className="h1">Powerhouse, For<br /><span> GYM Maniacs</span></h2>
            <p className="body-txt mt-16">More than a gym — Powersurge is where champions are made. Since 2018, we've been the city's premier destination for athletes who demand the best.</p>
            <ul className="ha-feats">
              <li><div className="dot-r" />25,000 sq ft facility</li>
              <li><div className="dot-r" />8AM - 11PM</li>
              <li><div className="dot-r" />Elite certified coaches</li>
              <li><div className="dot-r" />Nutrition & recovery programs</li>
            </ul>
            <a href="#" onClick={e => e.preventDefault()} className="btn-r">Learn More</a>
          </div>
        </div>

        {/* CLASSES PREVIEW */}
        <section className="cls-prev sec">
          <div className="rv flex-between-end">
            <div>
              <div className="tag">Training Programs</div>
              <h2 className="h1">Our <span>Equipments</span></h2>
            </div>
            <a href="#" onClick={e => e.preventDefault()} className="btn-o">View All Classes →</a>
          </div>
          <div className="cls-grid rv">
            <div className="cls-card">
              <div className="cls-no">01 — Strength</div>
              <span className="cls-ico">🏋️</span>
              <div className="cls-nm">Powerlifting</div>
              <p className="cls-ds">Build raw strength through the fundamental lifts.</p>
            </div>
            <div className="cls-card">
              <div className="cls-no">02 — Cardio</div>
              <span className="cls-ico">⚡</span>
              <div className="cls-nm">HIIT Surge</div>
              <p className="cls-ds">Maximum fat burn. Maximum energy. Minimum time.</p>
            </div>
            <div className="cls-card">
              <div className="cls-no">03 — Combat</div>
              <span className="cls-ico">🥊</span>
              <div className="cls-nm">Combat Boxing</div>
              <p className="cls-ds">Power, speed, coordination — all in one brutal session.</p>
            </div>
          </div>
          <div className="rv center-link">
            <a href="#" onClick={e => e.preventDefault()} className="btn-r">View All 6 Classes</a>
          </div>
        </section>

        {/* GALLERY */}
        <div className="gallery-strip">
          <div className="gs-header rv">
            <div>
              <div className="tag">Inside Powersurge</div>
              <h2 className="h1">Our <span>Gallery</span></h2>
            </div>
            <a href="#" onClick={e => e.preventDefault()} className="btn-o">View More →</a>
          </div>
          <div className="gs-track-wrap">
            <div className="gs-track" id="gsTrack">
              <div className="gs-card">
                <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&q=80" alt="Main floor" />
                <div className="gs-top-tag">Main Floor</div>
                <div className="gs-card-info">
                  <div className="gs-card-tag">Strength Zone</div>
                  <div className="gs-card-name">The Power Floor</div>
                </div>
              </div>
              <div className="gs-card">
                <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=700&q=80" alt="Lifting" />
                <div className="gs-top-tag">Strength Zone</div>
                <div className="gs-card-info">
                  <div className="gs-card-tag">Olympic Zone</div>
                  <div className="gs-card-name">Olympic Platforms</div>
                </div>
              </div>
              <div className="gs-card">
                <img src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=700&q=80" alt="Cardio" />
                <div className="gs-top-tag">Cardio</div>
                <div className="gs-card-info">
                  <div className="gs-card-tag">Cardio Hub</div>
                  <div className="gs-card-name">Conditioning Area</div>
                </div>
              </div>
              <div className="gs-card">
                <img src="https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=700&q=80" alt="Boxing" />
                <div className="gs-top-tag">Boxing</div>
                <div className="gs-card-info">
                  <div className="gs-card-tag">Combat Zone</div>
                  <div className="gs-card-name">Boxing Arena</div>
                </div>
              </div>
              <div className="gs-card">
                <img src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=700&q=80" alt="Racks" />
                <div className="gs-top-tag">Rack Zone</div>
                <div className="gs-card-info">
                  <div className="gs-card-tag">Free Weights</div>
                  <div className="gs-card-name">Power Rack Row</div>
                </div>
              </div>
              <div className="gs-card">
                <img src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=700&q=80" alt="Dumbbells" />
                <div className="gs-top-tag">Dumbbells</div>
                <div className="gs-card-info">
                  <div className="gs-card-tag">Free Weights</div>
                  <div className="gs-card-name">Dumbbell Bay</div>
                </div>
              </div>
              <div className="gs-card">
                <div className="gs-card-info">
                  <div className="gs-card-tag">Functional Zone</div>
                  <div className="gs-card-name">CrossFit Open Box</div>
                </div>
              </div>
              <div className="gs-card">
                <div className="gs-card-info">
                  <div className="gs-card-tag">Cardio</div>
                  <div className="gs-card-name">Cardio Machines</div>
                </div>
              </div>
            </div>
          </div>
          <div className="gs-controls rv">
            <button className="g-btn" id="gPrev">←</button>
            <button className="g-btn" id="gNext">→</button>
            <div className="g-dots" id="gDots">
              <div className="g-dot on" />
              <div className="g-dot" />
              <div className="g-dot" />
              <div className="g-dot" />
            </div>
          </div>
        </div>

        {/* EQUIPMENT */}
        <section className="equip-sec sec">
          <div className="rv flex-between-end mb-0" style={{marginBottom:"38px"}}>
            <div>
              <div className="tag">World-Class Equipment</div>
              <h2 className="h1">Our <span>Equipments</span></h2>
            </div>
          </div>
          <div className="eq-grid rv">
            <div className="eq-card">
              <img className="eq-img" src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&q=80" alt="Main floor" />
              <div className="eq-badge">25,000 Sq Ft</div>
              <div className="eq-info">
                <div className="eq-nm">The Main Power Floor</div>
              </div>
            </div>
            <div className="eq-card">
              <img className="eq-img" src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80" alt="Racks" />
              <div className="eq-badge">20 Racks</div>
              <div className="eq-info">
                <div className="eq-nm">Power Racks</div>
              </div>
            </div>
            <div className="eq-card">
              <img className="eq-img" src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&q=80" alt="Dumbbells" />
              <div className="eq-badge">5–150 lbs</div>
              <div className="eq-info">
                <div className="eq-nm">Free Weights</div>
              </div>
            </div>
            <div className="eq-card">
              <img className="eq-img" src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&q=80" alt="Cardio" />
              <div className="eq-badge">80 Units</div>
              <div className="eq-info">
                <div className="eq-nm">Cardio Machines</div>
              </div>
            </div>
            <div className="eq-card">
              <img className="eq-img" src="https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=600&q=80" alt="Boxing" />
              <div className="eq-badge">Full Ring</div>
              <div className="eq-info">
                <div className="eq-nm">Combat Area</div>
              </div>
            </div>
          </div>
        </section>

        {/* GYM TOUR */}
        <section className="tour-sec">
          <div className="tour-header rv">
            <div className="tag">Virtual Tour</div>
            <h2 className="h1">Gym <span>Tour</span></h2>
          </div>
          <div className="tour-wrap">
            <div className="tour-track" id="tourTrack">
              <div className="tour-panel">
                <img className="tour-img" src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&q=80" alt="Main" />
                <div className="tour-cap">
                  <div className="tour-zone">Zone 01 — Main Floor</div>
                  <div className="tour-title">Main Power Floor</div>
                  <p className="tour-desc">20 power racks, Olympic platforms, full barbell range. Where strength is built daily.</p>
                </div>
                <div className="tour-nav">
                  <button className="t-arr" id="tPrev">←</button>
                  <button className="t-arr" id="tNext">→</button>
                </div>
              </div>
              <div className="tour-panel">
                <img className="tour-img" src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1600&q=80" alt="Cardio" />
                <div className="tour-cap">
                  <div className="tour-zone">Zone 02 — Cardio Hub</div>
                  <div className="tour-title">Cardio & Conditioning Hub</div>
                  <p className="tour-desc">80 premium cardio machines. Treadmills, assault bikes, rowers, ski ergs.</p>
                </div>
              </div>
              <div className="tour-panel">
                <img className="tour-img" src="https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=1600&q=80" alt="Boxing" />
                <div className="tour-cap">
                  <div className="tour-zone">Zone 03 — Combat Arena</div>
                  <div className="tour-title">Boxing & Combat Arena</div>
                  <p className="tour-desc">Full-size boxing ring, 30 heavy bags, speed bags. MMA conditioning space.</p>
                </div>
              </div>
              <div className="tour-panel">
                <img className="tour-img" src="https://images.unsplash.com/photo-1577221084712-45b0445d2b00?w=1600&q=80" alt="CrossFit" />
                <div className="tour-cap">
                  <div className="tour-zone">Zone 04 — Functional Zone</div>
                  <div className="tour-title">CrossFit & Functional Zone</div>
                  <p className="tour-desc">Full CrossFit rig, rings, kettlebells, turf for sled pushes and sprints.</p>
                </div>
              </div>
              <div className="tour-panel">
                <img className="tour-img" src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1600&q=80" alt="Recovery" />
                <div className="tour-cap">
                  <div className="tour-zone">Zone 05 — Recovery Studio</div>
                  <div className="tour-title">Recovery & Mobility Studio</div>
                  <p className="tour-desc">Dedicated recovery space with foam rollers, massage chairs, cold/hot therapy.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="tour-thumbs" id="tourThumbs">
            <div className="t-thumb on" data-i="0">
              <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=60" alt="" />
              <div className="t-thumb-lbl">Main Floor</div>
            </div>
            <div className="t-thumb" data-i="1">
              <img src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=400&q=60" alt="" />
              <div className="t-thumb-lbl">Cardio Hub</div>
            </div>
            <div className="t-thumb" data-i="2">
              <img src="https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=400&q=60" alt="" />
              <div className="t-thumb-lbl">Combat Arena</div>
            </div>
            <div className="t-thumb" data-i="3">
              <img src="https://images.unsplash.com/photo-1577221084712-45b0445d2b00?w=400&q=60" alt="" />
              <div className="t-thumb-lbl">CrossFit Zone</div>
            </div>
            <div className="t-thumb" data-i="4">
              <img src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&q=60" alt="" />
              <div className="t-thumb-lbl">Recovery Studio</div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="testi-sec sec">
          <div className="rv">
            <div className="tag">Real Results</div>
            <h2 className="h1">What They <span>Say</span></h2>
          </div>
          <div className="t-grid rv">
            <div className="t-card">
              <div className="t-stars">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <span className="t-q">"</span>
              <p className="t-txt">Powersurge transformed my training completely. Gained 18lbs of muscle in 8 months.</p>
              <div className="t-auth">
                <div className="t-av">👤</div>
                <div>
                  <div className="t-nm">James Okafor</div>
                  <div className="t-since">Member 2022</div>
                </div>
              </div>
            </div>
            <div className="t-card">
              <div className="t-stars">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <span className="t-q">"</span>
              <p className="t-txt">HIIT Surge is brutal in the best way. Lost 30lbs in 5 months. This gym delivers.</p>
              <div className="t-auth">
                <div className="t-av">👤</div>
                <div>
                  <div className="t-nm">Rachel Torres</div>
                  <div className="t-since">Member 2023</div>
                </div>
              </div>
            </div>
            <div className="t-card">
              <div className="t-stars">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <span className="t-q">"</span>
              <p className="t-txt">Best equipment and coaching I've ever trained with. Not even close to any other gym.</p>
              <div className="t-auth">
                <div className="t-av">👤</div>
                <div>
                  <div className="t-nm">Tyler Morrison</div>
                  <div className="t-since">Member 2021</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SCHEDULE PREVIEW */}
        <section className="sched-sec sec">
          <div className="rv">
            <div className="tag">Weekly Schedule</div>
            <h2 className="h1">Class <span>Schedule</span></h2>
          </div>
          <div className="rv overflow-x-auto mt-0">
            <table className="sched-tbl">
              <thead>
                <tr>
                  <th>Time</th>
                  <th className="rc">Monday</th>
                  <th>Tuesday</th>
                  <th className="rc">Wednesday</th>
                  <th>Thursday</th>
                  <th className="rc">Friday</th>
                  <th>Saturday</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="tc">6AM</td>
                  <td><span className="sp">HIIT Surge</span></td>
                  <td>—</td>
                  <td><span className="sp">HIIT Surge</span></td>
                  <td>—</td>
                  <td><span className="sp">HIIT Surge</span></td>
                  <td>—</td>
                </tr>
                <tr>
                  <td className="tc">9AM</td>
                  <td><span className="sp">Powerlifting</span></td>
                  <td><span className="sp dk">Boxing</span></td>
                  <td><span className="sp">Powerlifting</span></td>
                  <td><span className="sp dk">Boxing</span></td>
                  <td><span className="sp">Olympic Lift</span></td>
                  <td><span className="sp">HIIT Surge</span></td>
                </tr>
                <tr>
                  <td className="tc">12PM</td>
                  <td><span className="sp dk">Mobility</span></td>
                  <td><span className="sp">Olympic Lift</span></td>
                  <td><span className="sp dk">Mobility</span></td>
                  <td><span className="sp">CrossFit WOD</span></td>
                  <td><span className="sp dk">Mobility</span></td>
                  <td><span className="sp">Powerlifting</span></td>
                </tr>
                <tr>
                  <td className="tc">5PM</td>
                  <td><span className="sp">CrossFit WOD</span></td>
                  <td><span className="sp dk">HIIT Surge</span></td>
                  <td><span className="sp">CrossFit WOD</span></td>
                  <td><span className="sp dk">HIIT Surge</span></td>
                  <td><span className="sp">CrossFit WOD</span></td>
                  <td><span className="sp dk">Boxing</span></td>
                </tr>
                <tr>
                  <td className="tc">7PM</td>
                  <td><span className="sp dk">Boxing</span></td>
                  <td><span className="sp">Powerlifting</span></td>
                  <td><span className="sp dk">Boxing</span></td>
                  <td><span className="sp">Olympic Lift</span></td>
                  <td><span className="sp dk">Mobility</span></td>
                  <td>—</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* CTA */}
        <CtaBand
          en="Stop <em>Waiting.</em><br />Start <strong>Today.</strong>"
          btnText="Free Trial"
          onClick={e => e.preventDefault()}
          btnClass="btn-w"
        />

      </div>
    </>
  )
}

export default Home

