import React from 'react';
import { Calendar, TrendingUp, BookOpen, Zap, Clock, Users } from 'lucide-react';

interface DashboardProps {
  latestDigest: any;
  onGenerateNew: () => void;
  onViewDigest: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ latestDigest, onGenerateNew, onViewDigest }) => {
  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInHours = Math.floor((now.getTime() - time.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-slate-900">Welcome to Your AI Intelligence Hub</h2>
        <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
          Your multi-agent crew continuously monitors AI trends, analyzes industry impacts, 
          and delivers personalized learning recommendations to keep you ahead in the technology landscape.
        </p>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-600">Active Agents</p>
              <p className="text-2xl font-bold text-slate-900">4</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-600">Sources Monitored</p>
              <p className="text-2xl font-bold text-slate-900">12+</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <BookOpen className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-600">Learning Paths</p>
              <p className="text-2xl font-bold text-slate-900">15+</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Clock className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-600">Last Updated</p>
              <p className="text-lg font-bold text-slate-900">
                {latestDigest ? formatTimeAgo(latestDigest.timestamp) : 'Never'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Latest Digest Preview */}
      {latestDigest ? (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-slate-600" />
                <h3 className="text-lg font-semibold text-slate-900">Latest Daily Digest</h3>
                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                  Fresh
                </span>
              </div>
              <button
                onClick={onViewDigest}
                className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
              >
                View Full Digest →
              </button>
            </div>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div>
                <h4 className="font-medium text-slate-900 mb-2">🚀 Top Headlines</h4>
                <div className="space-y-2">
                  {latestDigest.rawData?.news?.headlines?.slice(0, 3).map((headline: any, index: number) => (
                    <p key={index} className="text-sm text-slate-600 line-clamp-2">
                      • {headline.title}
                    </p>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-medium text-slate-900 mb-2">🏢 Market Insight</h4>
                <p className="text-sm text-slate-600 line-clamp-4">
                  {latestDigest.rawData?.analysis?.marketOutlook?.substring(0, 150)}...
                </p>
              </div>
              
              <div>
                <h4 className="font-medium text-slate-900 mb-2">🎯 Learning Goal</h4>
                <p className="text-sm text-slate-600 line-clamp-3">
                  {latestDigest.rawData?.learning?.dailyGoal}
                </p>
                <p className="text-xs text-slate-500 mt-2">
                  {latestDigest.rawData?.learning?.timeEstimate} • {latestDigest.rawData?.learning?.difficulty}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
          <div className="max-w-md mx-auto">
            <Zap className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No Digest Available</h3>
            <p className="text-slate-600 mb-6">
              Generate your first daily digest to start receiving AI and IT industry insights.
            </p>
            <button
              onClick={onGenerateNew}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-lg hover:shadow-xl"
            >
              Generate First Digest
            </button>
          </div>
        </div>
      )}

      {/* Agent Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-blue-100 rounded-lg">
              <TrendingUp className="h-5 w-5 text-blue-600" />
            </div>
            <h4 className="font-medium text-slate-900">Tech News Researcher</h4>
          </div>
          <p className="text-sm text-slate-600">
            Monitors 12+ sources for breaking AI and IT developments in the last 24 hours.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <Users className="h-5 w-5 text-green-600" />
            </div>
            <h4 className="font-medium text-slate-900">Industry Analyst</h4>
          </div>
          <p className="text-sm text-slate-600">
            Analyzes market implications, job trends, and strategic industry shifts.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-purple-100 rounded-lg">
              <BookOpen className="h-5 w-5 text-purple-600" />
            </div>
            <h4 className="font-medium text-slate-900">Learning Coach</h4>
          </div>
          <p className="text-sm text-slate-600">
            Recommends actionable daily learning goals based on trending topics.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Zap className="h-5 w-5 text-orange-600" />
            </div>
            <h4 className="font-medium text-slate-900">Digest Writer</h4>
          </div>
          <p className="text-sm text-slate-600">
            Synthesizes all insights into a professional, executive-ready report.
          </p>
        </div>
      </div>
    </div>
  );
};