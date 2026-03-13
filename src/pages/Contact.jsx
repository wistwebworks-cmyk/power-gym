import React, { useState } from 'react'
import { sendContact } from '../api/contact'

const Contact = () => {
  const [form, setForm] = useState({
    first:'', last:'', email:'', phone:'', interest:'Membership Enquiry', message:''
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await sendContact(form);
      if (res.ok) {
        setSent(true);
        setForm({ first:'', last:'', email:'', phone:'', interest:'Membership Enquiry', message:'' });
      } else {
        alert('Oops, something went wrong. Please try again later.');
      }
    } catch (err) {
      console.error(err);
      alert('Network error. Please try again later.');
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <div className="page" id="page-contact">
        <div className="contact-hero">
          <div className="contact-hero-bg" />
          <div className="contact-hero-ov" />
          <div style={{position:"relative",zIndex:2}}>
            <div className="page-hero-tag">Get In Touch</div>
            <div className="page-hero-title">Contact <span>Us</span></div>
          </div>
        </div>
        <div className="contact-body">
          <div className="c-info rv-l">
            <div className="tag">Contact Info</div>
            <h2 className="h1" style={{marginBottom:"18px"}}>Come <span>Today</span></h2>
            <p className="c-info-desc">Come in for a free trial session or reach out with any questions. Our team is ready to help you begin your transformation.</p>
            <div className="c-dets">
              <div className="c-det">
                <div className="c-ico">📍</div>
                <div>
                  <div className="c-lbl">Location</div>
                  <div className="c-val">142 Surge Street, Downtown District</div>
                </div>
              </div>
              <div className="c-det">
                <div className="c-ico">📞</div>
                <div>
                  <div className="c-lbl">Phone</div>
                  <div className="c-val"><a href="tel:01904485009">01904 485 009</a></div>
                </div>
              </div>
              <div className="c-det">
                <div className="c-ico">✉️</div>
                <div>
                  <div className="c-lbl">Email</div>
                  <div className="c-val">hello@powersurgegym.com</div>
                </div>
              </div>
              <div className="c-det">
                <div className="c-ico">🕐</div>
                <div>
                  <div className="c-lbl">Hours</div>
                  <div className="c-val">Open 24/7 — Never Closed</div>
                </div>
              </div>
            </div>
            <div className="social-row">
              <a href="#" className="soc-btn">𝕏</a>
              <a href="#" className="soc-btn">in</a>
              <a href="#" className="soc-btn">ig</a>
              <a href="#" className="soc-btn">fb</a>
            </div>
          </div>
          <div className="c-form-wrap rv-r">
            <div className="tag" style={{marginBottom:"24px"}}>Send a Message</div>
            {sent ? (
              <div className="form-success" style={{padding:'24px',background:'#333',color:'#fff',textAlign:'center'}}>
                Thank you, your message has been sent.
              </div>
            ) : (
              <form className="c-form" onSubmit={handleSubmit}>
                <div className="f-row">
                  <div className="f-g">
                    <label className="f-lbl">First Name</label>
                    <input name="first" value={form.first} onChange={handleChange} type="text" className="f-i" placeholder="Your name" />
                  </div>
                  <div className="f-g">
                    <label className="f-lbl">Last Name</label>
                    <input name="last" value={form.last} onChange={handleChange} type="text" className="f-i" placeholder="Last name" />
                  </div>
                </div>
                <div className="f-g">
                  <label className="f-lbl">Email</label>
                  <input name="email" value={form.email} onChange={handleChange} type="email" className="f-i" placeholder="Your email" />
                </div>
                <div className="f-g">
                  <label className="f-lbl">Phone</label>
                  <input name="phone" value={form.phone} onChange={handleChange} type="tel" className="f-i" placeholder="01904 485 009" />
                </div>
                <div className="f-g">
                  <label className="f-lbl">I'm Interested In</label>
                  <select name="interest" value={form.interest} onChange={handleChange} className="f-s">
                    <option>Membership Enquiry</option>
                    <option>Personal Training</option>
                    <option>Free Trial</option>
                    <option>Class Schedule</option>
                    <option>Corporate Membership</option>
                  </select>
                </div>
                <div className="f-g">
                  <label className="f-lbl">Message</label>
                  <textarea name="message" value={form.message} onChange={handleChange} className="f-t" placeholder="Write your message..."></textarea>
                </div>
                <button type="submit" className="f-sub" disabled={loading}>
                  {loading ? 'Sending...' : 'Send Message →'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default Contact

