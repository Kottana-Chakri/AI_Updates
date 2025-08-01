import React from 'react';
import { Calendar, ExternalLink, Clock, BarChart3, BookOpen, TrendingUp } from 'lucide-react';

interface DigestViewerProps {
  digest: any;
}

export const DigestViewer: React.FC<DigestViewerProps> = ({ digest }) => {
  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Calendar className="h-6 w-6 text-blue-600" />
            <h1 className="text-2xl font-bold text-slate-900">{digest.title}</h1>
          </div>
          <div className="flex items-center space-x-4 text-sm text-slate-600">
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{digest.metadata?.readingTime}</span>
            </div>
            <div className="flex items-center space-x-1">
              <BarChart3 className="h-4 w-4" />
              <span>{digest.metadata?.wordCount} words</span>
            </div>
          </div>
        </div>

        {/* Topics Tags */}
        {digest.metadata?.topics && digest.metadata.topics.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {digest.metadata.topics.map((topic: string, index: number) => (
              <span
                key={index}
                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full"
              >
                {topic}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <div className="prose prose-slate max-w-none">
          <div className="whitespace-pre-line text-slate-800 leading-relaxed">
            {digest.content}
          </div>
        </div>
      </div>

      {/* Detailed Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* News Headlines Detail */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-slate-900">News Sources</h3>
          </div>
          <div className="space-y-4">
            {digest.rawData?.news?.headlines?.slice(0, 5).map((headline: any, index: number) => (
              <div key={index} className="border-l-4 border-blue-200 pl-4">
                <h4 className="font-medium text-slate-900 mb-1">{headline.title}</h4>
                <p className="text-sm text-slate-600 mb-2">{headline.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">{headline.source}</span>
                  <a
                    href={headline.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 text-sm flex items-center space-x-1"
                  >
                    <span>Read more</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Resource Detail */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <BookOpen className="h-5 w-5 text-purple-600" />
            <h3 className="text-lg font-semibold text-slate-900">Learning Resource</h3>
          </div>
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-slate-900 mb-2">
                {digest.rawData?.learning?.dailyGoal}
              </h4>
              <p className="text-sm text-slate-600 mb-3">
                {digest.rawData?.learning?.resource?.description}
              </p>
              <div className="flex items-center space-x-4 mb-3">
                <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded">
                  {digest.rawData?.learning?.difficulty}
                </span>
                <span className="text-sm text-slate-600">
                  {digest.rawData?.learning?.timeEstimate}
                </span>
              </div>
              <a
                href={digest.rawData?.learning?.resource?.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                <span>Start Learning</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            {/* Alternative Goals */}
            {digest.rawData?.learning?.alternativeGoals && digest.rawData.learning.alternativeGoals.length > 0 && (
              <div className="border-t pt-4">
                <h5 className="font-medium text-slate-900 mb-2">Alternative Goals</h5>
                <div className="space-y-2">
                  {digest.rawData.learning.alternativeGoals.map((goal: any, index: number) => (
                    <div key={index} className="text-sm text-slate-600">
                      <span className="font-medium">{goal.goal}</span>
                      <div className="text-xs text-slate-500 mt-1">
                        {goal.timeEstimate} • {goal.difficulty}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Analysis Details */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Detailed Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-slate-900 mb-2">Key Insights</h4>
            <ul className="space-y-1">
              {digest.rawData?.analysis?.keyInsights?.map((insight: string, index: number) => (
                <li key={index} className="text-sm text-slate-600">• {insight}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-slate-900 mb-2">Opportunities</h4>
            <ul className="space-y-1">
              {digest.rawData?.analysis?.opportunities?.map((opportunity: string, index: number) => (
                <li key={index} className="text-sm text-slate-600">• {opportunity}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center py-4">
        <p className="text-sm text-slate-500">
          Generated on {formatDate(digest.timestamp)} by AI Daily Digest Crew
        </p>
      </div>
    </div>
  );
};