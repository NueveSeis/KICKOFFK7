import React, { useState, useEffect } from 'react';
import UploadView from './components/UploadView';
import WallView from './components/WallView';

function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Simple routing
  if (path === '/upload') {
    return <UploadView />;
  }

  return <WallView />;
}

export default App;
