import React from 'react';

const Terms = () => {
  return (
    <div className="page-container">
      <header className="page-header animate-fade-in">
        <h2>Terms of Service</h2>
        <p>Terms and conditions for using QShort.ly</p>
      </header>
      <main className="content-prose animate-slide-up">
        <h3>1. Acceptance of Terms</h3>
        <p>
          By accessing and using QShort.ly, you accept and agree to be bound by the terms and provision of this agreement. 
          In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services.
        </p>

        <h3>2. Description of Service</h3>
        <p>
          QShort.ly provides users with a url shortening and click analytics service. You agree that the service may include advertisements, which are necessary for QShort.ly to provide the service (such as Google Ads). The service is provided "AS-IS", and QShort.ly assumes no responsibility for the timeliness, deletion, mis-delivery or failure to store any user communications or personalization settings.
        </p>

        <h3>3. Acceptable Use</h3>
        <p>
          You agree not to use QShort.ly to shrink links that route to malicious, illegal, or abusive content. We reserve the right to immediately terminate or suspend any shortened URL or user account that violates this provision, without prior notice or liability. Specifically prohibited uses include, but are not limited to:
        </p>
        <ul>
          <li>Spam or unsolicited bulk messaging</li>
          <li>Malware, viruses, or phishing</li>
          <li>Material that infringes on the intellectual property of others</li>
          <li>Pornographic or severely explicit content</li>
        </ul>

        <h3>4. Modifications to Service</h3>
        <p>
          QShort.ly reserves the right at any time and from time to time to modify or discontinue, temporarily or permanently, the Service (or any part thereof) with or without notice. You agree that QShort.ly shall not be liable to you or to any third party for any modification, suspension or discontinuance of the Service.
        </p>

        <h3>5. Limitation of Liability</h3>
        <p>
          In no event shall QShort.ly, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
        </p>
      </main>
    </div>
  );
};

export default Terms;
