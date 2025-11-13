import React, { useState } from 'react';
import Header from './components/Header';
import Tabs from './components/Tabs';
import ImageGenerator from './components/ImageGenerator';
import ImageEditor from './components/ImageEditor';
import VideoGenerator from './components/VideoGenerator';

type Tab = 'image' | 'edit' | 'video';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('image');

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans antialiased">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="mt-8">
          {activeTab === 'image' && <ImageGenerator />}
          {activeTab === 'edit' && <ImageEditor />}
          {activeTab === 'video' && <VideoGenerator />}
        </div>
      </main>
      <footer className="text-center py-4 text-gray-500 text-sm">
        <p>Powered by Developer Samir</p>
      </footer>
    </div>
  );
};

export default App;