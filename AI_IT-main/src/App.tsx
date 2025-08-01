import React, { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { DigestViewer } from './components/DigestViewer';
import { GenerationProgress } from './components/GenerationProgress';
import { Navigation } from './components/Navigation';
import { Brain, Zap } from 'lucide-react';

function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'digest' | 'generate'>('dashboard');
  const [latestDigest, setLatestDigest] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStatus, setGenerationStatus] = useState(null);

  useEffect(() => {
    fetchLatestDigest();
  }, []);

  const fetchLatestDigest = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/digest/latest');
      if (response.ok) {
        const digest = await response.json();
        setLatestDigest(digest);
      }
    } catch (error) {
      console.error('Error fetching latest digest:', error);
    }
  };

  const generateNewDigest = async () => {
    setIsGenerating(true);
    setCurrentView('generate');
    
    try {
      // Start generation
      const response = await fetch('http://localhost:3001/api/digest/generate', {
        method: 'POST'
      });
      
      if (response.ok) {
        const newDigest = await response.json();
        setLatestDigest(newDigest);
        setCurrentView('digest');
      }
    } catch (error) {
      console.error('Error generating digest:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Brain className="h-8 w-8 text-blue-600" />
                <Zap className="h-4 w-4 text-orange-500 absolute -top-1 -right-1" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">AI Daily Digest Crew</h1>
                <p className="text-sm text-slate-600">Multi-Agent Intelligence System</p>
              </div>
            </div>
            
            <Navigation currentView={currentView} onViewChange={setCurrentView} />
            
            <button
              onClick={generateNewDigest}
              disabled={isGenerating}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 shadow-lg hover:shadow-xl"
            >
              <Zap className={`h-4 w-4 ${isGenerating ? 'animate-pulse' : ''}`} />
              <span>{isGenerating ? 'Generating...' : 'Generate Digest'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'dashboard' && (
          <Dashboard 
            latestDigest={latestDigest} 
            onGenerateNew={generateNewDigest}
            onViewDigest={() => setCurrentView('digest')}
          />
        )}
        
        {currentView === 'digest' && latestDigest && (
          <DigestViewer digest={latestDigest} />
        )}
        
        {currentView === 'generate' && (
          <GenerationProgress 
            isGenerating={isGenerating}
            status={generationStatus}
          />
        )}
      </main>
    </div>
  );
}

export default App;