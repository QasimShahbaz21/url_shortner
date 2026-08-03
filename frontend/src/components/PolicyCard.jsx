import React from 'react';
import { ShieldCheck } from 'lucide-react';

export default function PolicyCard() {
  return (
    <section className="glass-panel policy-card animate-fade-in delay-200">
      <div className="policy-icon">
        <ShieldCheck size={28} />
      </div>
      <div className="policy-content">
        <h3 className="policy-title">Secure &amp; Traceable Analytics</h3>
        <p className="policy-desc">
          Create a free membership account to collect detailed breakdowns of user device distributions, operating systems, and traffic origins, secured with anonymous hashing algorithms.
        </p>
      </div>
    </section>
  );
}
