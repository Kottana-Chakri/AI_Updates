export class IndustryAnalyst {
  constructor(geminiModel) {
    this.model = geminiModel;
    this.analysisFramework = {
      marketImpact: ['adoption', 'competition', 'valuation', 'investment'],
      jobMarket: ['skills', 'roles', 'demand', 'salaries'],
      technology: ['innovation', 'standards', 'security', 'performance'],
      regulation: ['compliance', 'privacy', 'ethics', 'policy']
    };
  }

  async execute(newsData) {
    try {
      if (!newsData || !newsData.headlines || !Array.isArray(newsData.headlines)) {
        throw new Error('No valid news headlines array provided for analysis');
      }

      const headlines = newsData.headlines;
      const analysis = await this.generateAnalysis(headlines);
      return {
        marketOutlook: analysis.marketOutlook,
        jobMarketTrends: analysis.jobMarketTrends,
        technicalImplications: analysis.technicalImplications,
        keyInsights: analysis.keyInsights,
        riskFactors: analysis.riskFactors,
        opportunities: analysis.opportunities,
        analyzedAt: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error in IndustryAnalyst:', error);
      throw new Error(`Failed to analyze industry trends: ${error.message}`);
    }
  }

  async generateAnalysis(headlines) {
    const topics = this.extractTopics(headlines);
    const sentiment = this.analyzeSentiment(headlines);

    return {
      marketOutlook: await this.generateMarketOutlook(headlines, topics, sentiment),
      jobMarketTrends: this.generateJobMarketAnalysis(topics),
      technicalImplications: await this.generateTechnicalAnalysis(headlines),
      keyInsights: this.generateKeyInsights(headlines, topics),
      riskFactors: this.identifyRiskFactors(topics),
      opportunities: await this.identifyOpportunities(headlines, topics)
    };
  }

  extractTopics(headlines) {
    const topicMap = {
      'AI Development': ['gpt', 'llm', 'openai', 'ai model', 'machine learning'],
      'Cloud Infrastructure': ['azure', 'aws', 'cloud', 'kubernetes', 'docker'],
      'Enterprise Solutions': ['enterprise', 'saas', 'api', 'integration'],
      'Developer Tools': ['copilot', 'code', 'development', 'programming'],
      'Security': ['security', 'vulnerability', 'compliance', 'privacy']
    };

    const foundTopics = {};
    const text = headlines.map(h => `${h.title} ${h.description}`).join(' ').toLowerCase();

    Object.entries(topicMap).forEach(([topic, keywords]) => {
      const matches = keywords.filter(keyword => text.includes(keyword)).length;
      if (matches > 0) {
        foundTopics[topic] = matches;
      }
    });

    return foundTopics;
  }

  analyzeSentiment(headlines) {
    const positiveWords = ['breakthrough', 'announces', 'launches', 'improves', 'enhances', 'innovative'];
    const negativeWords = ['vulnerability', 'concern', 'challenge', 'risk', 'problem'];
    
    let positive = 0, negative = 0;
    const text = headlines.map(h => `${h.title} ${h.description}`).join(' ').toLowerCase();
    
    positiveWords.forEach(word => {
      if (text.includes(word)) positive++;
    });
    
    negativeWords.forEach(word => {
      if (text.includes(word)) negative++;
    });
    
    if (positive > negative) return 'positive';
    if (negative > positive) return 'negative';
    return 'neutral';
  }

  async generateMarketOutlook(headlines, topics, sentiment) {
    try {
      if (!Array.isArray(headlines)) return '';
      const newsContext = headlines.map(h => `${h.title}: ${h.description}`).join('\n');
      
      const prompt = `As an expert IT industry analyst, analyze these recent AI and tech news headlines and provide a comprehensive market outlook:

NEWS HEADLINES:
${newsContext}

ANALYSIS REQUIREMENTS:
- Focus on market implications for technology companies
- Assess impact on enterprise adoption trends
- Consider investment and valuation implications
- Address competitive landscape changes
- Keep analysis to 2-3 sentences, professional tone
- Base insights on the actual news provided

Provide a concise market outlook analysis:`;

      const result = await this.model.generateContent(prompt);
      return result.response.text().trim();
    } catch (error) {
      console.error('Error generating market outlook:', error);
      return "Technology markets continue to evolve rapidly with emerging innovations driving industry transformation. Market sentiment appears balanced with cautious optimism prevailing.";
    }
  }

  generateJobMarketAnalysis(topics) {
    const jobAnalysis = {
      'AI Development': "High demand for AI engineers, ML specialists, and prompt engineers. Salaries trending upward with specialized roles commanding premium compensation.",
      'Cloud Infrastructure': "DevOps engineers and cloud architects remain in high demand. Kubernetes expertise particularly valuable as organizations scale their infrastructure.",
      'Enterprise Solutions': "Solutions architects and integration specialists seeing increased opportunities as enterprises modernize their technology stacks.",
      'Developer Tools': "Traditional development roles evolving to incorporate AI-assisted workflows. Emphasis shifting toward AI literacy and tool proficiency.",
      'Security': "Cybersecurity professionals with AI/ML knowledge increasingly sought after. New roles emerging around AI safety and governance."
    };

    const dominantTopic = Object.keys(topics)[0] || 'AI Development';
    return jobAnalysis[dominantTopic] || "Technology job market remains robust with evolving skill requirements across multiple disciplines.";
  }

  async generateTechnicalAnalysis(headlines) {
    try {
      if (!Array.isArray(headlines)) return '';
      const newsContext = headlines.map(h => `${h.title}: ${h.description}`).join('\n');
      
      const prompt = `As a technical architect and industry analyst, analyze these tech developments for technical implications:

NEWS HEADLINES:
${newsContext}

TECHNICAL FOCUS:
- Infrastructure and architecture implications
- Integration challenges and opportunities
- Performance and scalability considerations
- Security and compliance impacts
- Keep to 2-3 sentences, technical but accessible

Provide technical implications analysis:`;

      const result = await this.model.generateContent(prompt);
      return result.response.text().trim();
    } catch (error) {
      console.error('Error generating technical analysis:', error);
      return "Current developments suggest accelerated convergence of AI capabilities with traditional IT infrastructure. Organizations are prioritizing interoperability, scalability, and security as they integrate advanced AI systems into production environments.";
    }
  }

  generateKeyInsights(headlines, topics) {
    const insights = [
      "AI model capabilities are advancing faster than enterprise adoption frameworks can accommodate",
      "Infrastructure automation is becoming essential as AI workloads demand more sophisticated resource management",
      "Security considerations are shifting from traditional perimeter defense to AI-aware threat detection",
      "Developer productivity gains from AI tools are creating competitive advantages for early adopters"
    ];

    return insights.slice(0, 3);
  }

  identifyRiskFactors(topics) {
    const risks = [
      "Rapid AI advancement may outpace regulatory frameworks",
      "Skills gap widening between AI-literate and traditional IT professionals",
      "Increased complexity in managing hybrid AI-traditional infrastructure"
    ];

    return risks;
  }

  async identifyOpportunities(headlines, topics) {
    try {
      if (!Array.isArray(headlines)) return [];
      const newsContext = headlines.map(h => `${h.title}: ${h.description}`).join('\n');
      
      const prompt = `Based on these tech developments, identify 3 key business and career opportunities:

NEWS HEADLINES:
${newsContext}

FOCUS ON:
- New market opportunities
- Career advancement possibilities
- Business model innovations
- Technology adoption advantages

Provide exactly 3 opportunities as a JSON array of strings:`;

      const result = await this.model.generateContent(prompt);
      const response = result.response.text().trim();
      
      try {
        const opportunities = JSON.parse(response);
        return Array.isArray(opportunities) ? opportunities.slice(0, 3) : opportunities;
      } catch (parseError) {
        const lines = response.split('\n').filter(line => line.trim().length > 0);
        return lines.slice(0, 3).map(line => line.replace(/^[-•*]\s*/, '').trim());
      }
    } catch (error) {
      console.error('Error identifying opportunities:', error);
      return [
        "Enterprise AI adoption creating new consulting and integration service markets",
        "Developer productivity improvements enabling smaller teams to tackle larger projects",
        "AI-powered automation reducing operational costs while improving reliability"
      ];
    }
  }
}