import React from 'react';
import { AlertCircle, RefreshCw, Zap } from 'lucide-react';

export default function QRForm({
  qrUrl,
  setQrUrl,
  qrError,
  setQrError,
  qrLoading,
  setQrLoading,
  handleGenerateQR,
  qrImage,
  setQrImage,
}) {
  return (
    <div className="app-container">
      <form onSubmit={handleGenerateQR} className="form-group">
        <div className="input-container">
          <input
            type="text"
            className={`input-field ${qrError ? 'input-error' : ''}`}
            placeholder="Enter URL to generate QR code..."
            value={qrUrl}
            onChange={(e) => {
              setQrUrl(e.target.value);
              if (qrError) setQrError('');
            }}
            disabled={qrLoading}
          />
        </div>
        {qrError && (
          <div className="error-msg text-shake">
            <AlertCircle size={16} />
            <span>{qrError}</span>
          </div>
        )}
        <button type="submit" className="btn-primary glow-button" disabled={qrLoading}>
          {qrLoading ? (
            <>
              <RefreshCw className="spinner" size={20} />
              <span>Generating QR...</span>
            </>
          ) : (
            <>
              <Zap size={20} />
              <span>Generate QR</span>
            </>
          )}
        </button>
        {qrImage && (
          <div className="output-card animate-slide-up" style={{ marginTop: '1.5rem' }}>
            <div className="output-header-row">
              <span className="output-label">✓ QR Code Generated</span>
            </div>
            <div className="output-group">
              <img src={qrImage} alt="QR Code" style={{ maxWidth: '200px' }} />
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
