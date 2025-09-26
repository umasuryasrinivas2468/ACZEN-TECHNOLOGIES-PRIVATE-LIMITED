import React from 'react';
import BrowserControls from './BrowserControls';

interface BrowserViewProps {
  url: string;
  onClose: () => void;
}

// The proxy server is expected to run on port 3001
const PROXY_BASE_URL = 'http://localhost:3001/proxy?url=';

const BrowserView: React.FC<BrowserViewProps> = ({ url, onClose }) => {
  // Use a key on the iframe to force a full reload when the URL changes.
  // This is more reliable than just changing the src.
  const proxyUrl = `${PROXY_BASE_URL}${encodeURIComponent(url)}`;

  return (
    <div className="flex flex-col h-full bg-gray-800">
      <BrowserControls currentUrl={url} onClose={onClose} />
      <div className="flex-1 bg-white">
        <iframe
          key={url}
          src={proxyUrl}
          className="w-full h-full border-none"
          title="Web Content"
          sandbox="allow-forms allow-modals allow-pointer-lock allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
        ></iframe>
      </div>
    </div>
  );
};

export default BrowserView;