import React from 'react';

// Generic CTA band used across multiple pages. Accepts bilingual text and button props.
const CtaBand = ({
  en,          // english/html string
  bn,          // bengali/html string
  btnText,     // button inner text
  href = '#',  // link href
  onClick,     // optional click handler
  btnClass = 'btn-w' // default button class
}) => (
  <div className="cta-band">
    <div className="cta-left">
      <div className="cta-en" dangerouslySetInnerHTML={{ __html: en }} />
      <div className="cta-bn" dangerouslySetInnerHTML={{ __html: bn }} />
    </div>
    <a
      href={href}
      onClick={onClick ? onClick : (e) => e.preventDefault()}
      className={btnClass}
    >
      {btnText}
    </a>
  </div>
);

export default CtaBand;
