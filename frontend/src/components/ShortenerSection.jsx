import React from 'react';
import ShortenerForm from './ShortenerForm';
import QRForm from './QRForm';

export default function ShortenerSection({
  isQRMode,
  originalUrl,
  setOriginalUrl,
  error,
  setError,
  isLoading,
  handleShorten,
  shortenedUrl,
  setShortenedUrl,
  handleCopy,
  copied,
  setCopied,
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
    <>{!isQRMode ? (
      <ShortenerForm
        originalUrl={originalUrl}
        setOriginalUrl={setOriginalUrl}
        error={error}
        setError={setError}
        isLoading={isLoading}
        handleShorten={handleShorten}
        shortenedUrl={shortenedUrl}
        setShortenedUrl={setShortenedUrl}
        handleCopy={handleCopy}
        copied={copied}
        setCopied={setCopied}
      />
    ) : (
      <QRForm
        qrUrl={qrUrl}
        setQrUrl={setQrUrl}
        qrError={qrError}
        setQrError={setQrError}
        qrLoading={qrLoading}
        setQrLoading={setQrLoading}
        handleGenerateQR={handleGenerateQR}
        qrImage={qrImage}
        setQrImage={setQrImage}
      />
    )}</>
  );
}
