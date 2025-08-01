import React, { useState, useEffect } from 'react';
import { Brain, Search, BarChart3, BookOpen, FileText, CheckCircle, Loader2 } from 'lucide-react';

interface GenerationProgressProps {
  isGenerating: boolean;
  status: any;
}

export const GenerationProgress: React.FC<GenerationProgressProps> = ({ isGenerating, status }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const steps = [
    {
      icon: Search,
      title: "Tech News Researcher",
      description: "Scanning AI and IT news sources for breaking developments",
      details: "Analyzing RSS feeds, news APIs, and trending topics from the last 24 hours"
    },
    {
      icon: BarChart3,
      title: "Industry Analyst",
      description: "Analyzing market implications and industry trends",
      details: "Evaluating impact on job market, technology companies, and strategic shifts"
    },
    {
      icon: BookOpen,
      title: "Learning Coach",
      description: "Creating personalized learning recommendations",
      details: "Selecting actionable daily goals based on trending topics and market needs"
    },
    {
      icon: FileText,
      title: "Digest Writer",
      description: "Synthesizing comprehensive daily report",
      details: "Combining insights into executive-ready format with clear structure"
    }
  ];

  useEffect(() => {
    if (isGenerating) {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 1;
        });
        
        // Update current step based on progress
        if (progress >= 25 && currentStep < 1) setCurrentStep(1);
        if (progress >= 50 && currentStep < 2) setCurrentStep(2);
        if (progress >= 75 && currentStep < 3) setCurrentStep(3);
      }, 200);

      return () => clearInterval(interval);
    }
  }, [isGenerating, progress, currentStep]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-3">
          <Brain className="h-8 w-8 text-blue-600 animate-pulse" />
          <h2 className="text-3xl font-bold text-slate-900">Generating Your Daily Digest</h2>
        </div>
        <p className="text-xl text-slate-600">
          Your AI crew is working together to analyze the latest developments
        </p>
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-700">Overall Progress</span>
            <span className="text-sm font-medium text-slate-700">{progress}%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Current Task */}
        <div className="text-center">
          <p className="text-lg font-medium text-slate-900 mb-2">
            {steps[currentStep]?.title}
          </p>
          <p className="text-slate-600">
            {steps[currentStep]?.description}
          </p>
        </div>
      </div>

      {/* Agent Steps */}
      <div className="space-y-4">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;
          const isUpcoming = index > currentStep;

          return (
            <div
              key={index}
              className={`bg-white rounded-xl shadow-sm border transition-all duration-300 ${
                isActive
                  ? 'border-blue-300 shadow-md ring-2 ring-blue-100'
                  : isCompleted
                  ? 'border-green-200 bg-green-50/30'
                  : 'border-slate-200'
              } p-6`}
            >
              <div className="flex items-start space-x-4">
                <div
                  className={`p-3 rounded-lg ${
                    isCompleted
                      ? 'bg-green-100'
                      : isActive
                      ? 'bg-blue-100'
                      : 'bg-slate-100'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  ) : isActive ? (
                    <Loader2 className="h-6 w-6 text-blue-600 animate-spin" />
                  ) : (
                    <Icon className="h-6 w-6 text-slate-500" />
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3
                      className={`text-lg font-semibold ${
                        isCompleted
                          ? 'text-green-900'
                          : isActive
                          ? 'text-blue-900'
                          : 'text-slate-600'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded-full ${
                        isCompleted
                          ? 'bg-green-100 text-green-800'
                          : isActive
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {isCompleted ? 'Completed' : isActive ? 'In Progress' : 'Pending'}
                    </span>
                  </div>
                  
                  <p
                    className={`mb-2 ${
                      isCompleted || isActive ? 'text-slate-700' : 'text-slate-500'
                    }`}
                  >
                    {step.description}
                  </p>
                  
                  <p
                    className={`text-sm ${
                      isCompleted || isActive ? 'text-slate-600' : 'text-slate-400'
                    }`}
                  >
                    {step.details}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Status Message */}
      {progress === 100 && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
          <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-green-900 mb-2">Digest Generated Successfully!</h3>
          <p className="text-green-700">
            Your daily AI & IT digest is ready. Redirecting to view...
          </p>
        </div>
      )}
    </div>
  );
};