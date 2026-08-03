import React from 'react';

const About = () => {
  return (
    <div className="page-container">
      <header className="page-header animate-fade-in">
        <h2>About QShort.ly</h2>
        <p>Simplifying connection through smart link management</p>
      </header>
      <main className="content-prose animate-slide-up">
        <h3>Our Mission</h3>
        <p>
          At QShort.ly, we believe that long, unwieldy URLs shouldn't get in the way of sharing great content. 
          Our mission is to provide an ultra-fast, highly secure, and aesthetically pleasing platform to condense and manage your links.
        </p>

        <h3>Why Choose Us?</h3>
        <p>
          Unlike legacy url shorteners that are overloaded with clunky features, QShort.ly is designed for the modern web:
        </p>
        <ul>
          <li><strong>Lightning Fast:</strong> Backed by a high-performance FastAPI engine.</li>
          <li><strong>Deep Analytics:</strong> Understand your audience with comprehensive tracking on browsers, operating systems, and geolocation.</li>
          <li><strong>Privacy First:</strong> We build transparent software. We explicitly declare how we manage your information.</li>
        </ul>

        <h3>Monetization & Google Ads</h3>
        <p>
          To keep our core service free for everyone, QShort.ly utilizes advertising platforms such as Google Ads. We maintain strict compliance with Google's serving policies and ensure that the placement of ads never compromises the user experience of creating and sharing links.
        </p>
      </main>
    </div>
  );
};

export default About;
