import { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { DigestViewer } from './components/DigestViewer';
import { GenerationProgress } from './components/GenerationProgress';
import { Navigation } from './components/Navigation';
import { Brain, Zap } from 'lucide-react';
import { config } from './config';

function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'digest' | 'generate'>('dashboard');
  const [latestDigest, setLatestDigest] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [backendAvailable, setBackendAvailable] = useState(true);
  const [generationStatus, setGenerationStatus] = useState<any>(null);

  useEffect(() => {
    fetchLatestDigest();
  }, []);

  const fetchLatestDigest = async () => {
    try {
      const response = await fetch(`${config.api.baseUrl}/api/digest/latest`);
      if (response.ok) {
        const digest = await response.json();
        setLatestDigest(digest);
        setBackendAvailable(true);
      } else {
        setBackendAvailable(false);
        // Set demo data when backend is not available
        setLatestDigest({
          id: 'demo-1',
          title: 'AI Daily Digest - Demo Mode',
          summary: 'This is a demo version of the AI Daily Digest. The backend is currently not deployed.',
          timestamp: new Date().toISOString(),
          content: {
            techNews: [
              {
                title: 'Demo: Latest AI Breakthroughs',
                summary: 'This is demo content showing how the digest would look.',
                source: 'Demo Source'
              }
            ],
            insights: [
              {
                title: 'Demo Insight',
                description: 'This shows how AI-generated insights would appear.'
              }
            ],
            learningRecommendations: [
              {
                title: 'Demo Learning Path',
                description: 'This demonstrates personalized learning recommendations.'
              }
            ]
          }
        });
      }
    } catch (error) {
      console.error('Error fetching latest digest:', error);
      setBackendAvailable(false);
      // Set demo data when backend is not available
      setLatestDigest({
        id: 'demo-1',
        title: 'AI Daily Digest - Demo Mode',
        summary: 'This is a demo version of the AI Daily Digest. The backend is currently not deployed.',
        timestamp: new Date().toISOString(),
        content: {
          techNews: [
            {
              title: 'Demo: Latest AI Breakthroughs',
              summary: 'This is demo content showing how the digest would look.',
              source: 'Demo Source'
            }
          ],
          insights: [
            {
              title: 'Demo Insight', 
              description: 'This shows how AI-generated insights would appear.'
            }
          ],
          learningRecommendations: [
            {
              title: 'Demo Learning Path',
              description: 'This demonstrates personalized learning recommendations.'
            }
          ]
        }
      });
    }
  };

  const pollGenerationStatus = async () => {
    if (!isGenerating) return;
    
    try {
      const response = await fetch(`${config.api.baseUrl}/api/digest/status`);
      if (response.ok) {
        const status = await response.json();
        setGenerationStatus(status);
        
        // Continue polling if still generating
        if (status.isRunning) {
          setTimeout(pollGenerationStatus, 1000);
        }
      }
    } catch (error) {
      console.error('Error polling status:', error);
    }
  };

  const generateNewDigest = async () => {
    setIsGenerating(true);
    setCurrentView('generate');
    setGenerationStatus(null);
    
    try {
      if (!backendAvailable) {
        // Demo mode - simulate generation
        setTimeout(() => {
          setLatestDigest({
            id: 'demo-2',
            title: 'AI Daily Digest - New Demo Generation',
            summary: 'This demonstrates the digest generation process in demo mode.',
            timestamp: new Date().toISOString(),
            content: {
              techNews: [
                {
                  title: 'Demo: AI Revolution Continues',
                  summary: 'Simulated fresh content showing new developments.',
                  source: 'Demo Tech News'
                }
              ],
              insights: [
                {
                  title: 'Demo Market Analysis',
                  description: 'This shows how real-time analysis would appear.'
                }
              ],
              learningRecommendations: [
                {
                  title: 'Updated Learning Path',
                  description: 'Fresh recommendations based on latest trends.'
                }
              ]
            }
          });
          setCurrentView('digest');
          setIsGenerating(false);
        }, 3000);
        return;
      }

      // Start status polling
      setTimeout(pollGenerationStatus, 500);

      // Real backend call
      const response = await fetch(`${config.api.baseUrl}/api/digest/generate`, {
        method: 'POST'
      });
      
      if (response.ok) {
        const newDigest = await response.json();
        setLatestDigest(newDigest);
        setCurrentView('digest');
        console.log('Generated digest:', newDigest);
      } else {
        throw new Error(`Failed to generate digest: ${response.status}`);
      }
    } catch (error) {
      console.error('Error generating digest:', error);
      setBackendAvailable(false);
      // Fallback to demo mode on error
      setLatestDigest({
        id: 'demo-error',
        title: 'AI Daily Digest - Demo Mode (Backend Unavailable)',
        summary: 'The backend service is currently unavailable. This is demo content.',
        timestamp: new Date().toISOString(),
        content: {
          techNews: [{ title: 'Demo Content', summary: 'Backend unavailable', source: 'Demo' }],
          insights: [{ title: 'Demo', description: 'Backend connection failed' }],
          learningRecommendations: [{ title: 'Demo', description: 'Please try again later' }]
        }
      });
      setCurrentView('digest');
    } finally {
      setIsGenerating(false);
      setGenerationStatus(null);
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

      {/* Demo Mode Banner */}
      {!backendAvailable && (
        <div className="bg-orange-100 border-l-4 border-orange-500 p-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Brain className="h-5 w-5 text-orange-400" />
              </div>
              <div className="ml-3">
                <p className="text-sm text-orange-700">
                  <strong>Demo Mode:</strong> Backend services are currently unavailable. 
                  This is a demonstration of the frontend interface with sample data.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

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