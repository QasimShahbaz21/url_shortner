import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="page-container">
      <header className="page-header animate-fade-in">
        <h2>Privacy Policy</h2>
        <p>Effective Date: {new Date().toLocaleDateString()}</p>
      </header>
      <main className="content-prose animate-slide-up">
        <p>
          At QShort.ly, accessible from our website, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by QShort.ly and how we use it.
        </p>

        <h3>1. Information We Collect</h3>
        <p>
          <strong>Log Files:</strong> QShort.ly follows a standard procedure of using log files. These files log visitors when they visit websites. The information collected by log files include internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable. The purpose of the information is for analyzing trends, administering the site, tracking users' movement on the website, and gathering demographic information.
        </p>
        <p>
          <strong>Account Information:</strong> When you register for an Account, we may ask for your contact information, including items such as name and email address. We do not store plain-text passwords.
        </p>

        <h3>2. Cookies and Web Beacons</h3>
        <p>
          Like any other website, QShort.ly uses 'cookies'. These cookies are used to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize the users' experience by customizing our web page content based on visitors' browser type and/or other information.
        </p>

        <h3>3. Google Ads and Third-Party Vendors</h3>
        <p>
          Google is one of a third-party vendor on our site. It also uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to our site and other sites on the internet. However, visitors may choose to decline the use of DART cookies by visiting the Google ad and content network Privacy Policy at the following URL – <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">https://policies.google.com/technologies/ads</a>.
        </p>
        <p>
          Third-party ad servers or ad networks uses technologies like cookies, JavaScript, or Web Beacons that are used in their respective advertisements and links that appear on QShort.ly, which are sent directly to users' browser. They automatically receive your IP address when this occurs. These technologies are used to measure the effectiveness of their advertising campaigns and/or to personalize the advertising content that you see on websites that you visit. Note that QShort.ly has no access to or control over these cookies that are used by third-party advertisers.
        </p>
        
        <h3>4. How We Use Your Information</h3>
        <p>We use the information we collect in various ways, including to:</p>
        <ul>
          <li>Provide, operate, and maintain our website</li>
          <li>Improve, personalize, and expand our website</li>
          <li>Understand and analyze how you use our website</li>
          <li>Develop new products, services, features, and functionality</li>
          <li>Communicate with you for customer service or updates</li>
          <li>Find and prevent fraud</li>
        </ul>

        <h3>5. Consent</h3>
        <p>
          By using our website, you hereby consent to our Privacy Policy and agree to its terms.
        </p>
      </main>
    </div>
  );
};

export default PrivacyPolicy;
