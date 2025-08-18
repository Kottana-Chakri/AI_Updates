export class LearningCoach {
  constructor(model) { // Accept model as parameter
    this.model = model; // Store model for use in generateReasoning
    this.learningPaths = {
      'AI Development': [
        {
          goal: "Master RAG (Retrieval Augmented Generation) implementation for enterprise search",
          resource: "https://python.langchain.com/docs/tutorials/rag",
          description: "Learn to build production-ready RAG systems using LangChain",
          difficulty: "Intermediate",
          timeEstimate: "2-3 hours"
        },
        {
          goal: "Understand transformer architecture and attention mechanisms",
          resource: "https://jalammar.github.io/illustrated-transformer/",
          description: "Visual guide to understanding how modern AI models work",
          difficulty: "Advanced",
          timeEstimate: "1-2 hours"
        },
        {
          goal: "Build your first AI agent with LangChain and OpenAI",
          resource: "https://docs.langchain.com/docs/use-cases/agents",
          description: "Step-by-step guide to creating autonomous AI agents",
          difficulty: "Beginner",
          timeEstimate: "1 hour"
        }
      ],
      'Cloud Infrastructure': [
        {
          goal: "Deploy AI workloads on Kubernetes with GPU scheduling",
          resource: "https://kubernetes.io/docs/tasks/manage-gpus/scheduling-gpus/",
          description: "Learn to orchestrate AI training jobs on Kubernetes clusters",
          difficulty: "Intermediate",
          timeEstimate: "2 hours"
        },
        {
          goal: "Master Terraform for cloud infrastructure automation",
          resource: "https://learn.hashicorp.com/terraform",
          description: "Infrastructure as Code fundamentals for cloud deployment",
          difficulty: "Intermediate",
          timeEstimate: "3 hours"
        },
        {
          goal: "Implement CI/CD pipelines for ML model deployment",
          resource: "https://dvc.org/doc/use-cases/ci-cd-for-machine-learning",
          description: "Automate ML model training and deployment workflows",
          difficulty: "Advanced",
          timeEstimate: "2-3 hours"
        }
      ],
      'Enterprise Solutions': [
        {
          goal: "Design microservices architecture for AI applications",
          resource: "https://microservices.io/patterns/microservices.html",
          description: "Learn scalable patterns for enterprise AI system design",
          difficulty: "Advanced",
          timeEstimate: "2 hours"
        },
        {
          goal: "Master API design for AI service integration",
          resource: "https://swagger.io/resources/articles/best-practices-in-api-design/",
          description: "Best practices for designing AI-powered REST APIs",
          difficulty: "Intermediate",
          timeEstimate: "1 hour"
        }
      ],
      'Developer Tools': [
        {
          goal: "Maximize productivity with GitHub Copilot advanced features",
          resource: "https://docs.github.com/en/copilot/using-github-copilot/getting-started-with-github-copilot",
          description: "Advanced techniques for AI-assisted development",
          difficulty: "Beginner",
          timeEstimate: "30 minutes"
        },
        {
          goal: "Build VS Code extensions for AI development workflows",
          resource: "https://code.visualstudio.com/api/get-started/your-first-extension",
          description: "Create custom tools to enhance AI development experience",
          difficulty: "Intermediate",
          timeEstimate: "2 hours"
        }
      ],
      'Security': [
        {
          goal: "Implement AI model security and privacy protection",
          resource: "https://owasp.org/www-project-machine-learning-security-top-10/",
          description: "Learn the top 10 ML security risks and mitigation strategies",
          difficulty: "Advanced",
          timeEstimate: "1.5 hours"
        },
        {
          goal: "Master prompt injection prevention techniques",
          resource: "https://learnprompting.org/docs/prompt_hacking/injection",
          description: "Secure AI applications against prompt-based attacks",
          difficulty: "Intermediate",
          timeEstimate: "1 hour"
        }
      ]
    };
  }

  async execute(data) {
    try {
      console.log('LearningCoach: Starting execution with data:', data?.news ? 'News data available' : 'No news data');
      
      if (!data || !data.news || !data.news.headlines || !Array.isArray(data.news.headlines)) {
        throw new Error('No valid news headlines array provided for learning recommendations');
      }

      const headlines = data.news.headlines;
      const trendingTopics = this.identifyTrendingTopics(headlines);
      const recommendedLearning = this.selectLearningGoal(trendingTopics);
      const analysis = data.analysis || {};

      console.log('LearningCoach: Generated trending topics:', trendingTopics);
      console.log('LearningCoach: Selected learning goal:', recommendedLearning?.goal);

      // Generate reasoning for the recommendation with timeout
      let reasoning;
      try {
        const reasoningPromise = this.generateReasoning(
          headlines, 
          trendingTopics, 
          recommendedLearning, 
          analysis
        );
        
        // Add 30 second timeout
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Reasoning generation timeout')), 30000)
        );
        
        reasoning = await Promise.race([reasoningPromise, timeoutPromise]);
        console.log('LearningCoach: Generated reasoning successfully');
      } catch (error) {
        console.error('LearningCoach: Failed to generate reasoning, using fallback:', error);
        reasoning = `Based on current tech trends, this learning goal aligns with industry demands and will enhance your professional development.`;
      }

      const result = {
        dailyGoal: recommendedLearning.goal,
        resource: {
          title: recommendedLearning.resource,
          url: recommendedLearning.resource,
          description: recommendedLearning.description
        },
        difficulty: recommendedLearning.difficulty,
        timeEstimate: recommendedLearning.timeEstimate,
        reasoning: reasoning,
        alternativeGoals: this.getAlternatives(trendingTopics, recommendedLearning),
        createdAt: new Date().toISOString()
      };

      console.log('LearningCoach: Execution completed successfully');
      return result;

    } catch (error) {
      console.error('Error in LearningCoach:', error);
      throw new Error(`Failed to generate learning recommendations: ${error.message}`);
    }
  }

  identifyTrendingTopics(headlines) {
    const topicKeywords = {
      'AI Development': ['gpt', 'ai', 'llm', 'machine learning', 'openai', 'model'],
      'Cloud Infrastructure': ['cloud', 'azure', 'kubernetes', 'infrastructure', 'docker'],
      'Enterprise Solutions': ['enterprise', 'saas', 'api', 'integration', 'business'],
      'Developer Tools': ['copilot', 'development', 'code', 'programming', 'tools'],
      'Security': ['security', 'vulnerability', 'privacy', 'compliance', 'safety']
    };

    const topicScores = {};
    const allText = headlines.map(h => `${h.title} ${h.description}`).join(' ').toLowerCase();

    Object.entries(topicKeywords).forEach(([topic, keywords]) => {
      const score = keywords.reduce((acc, keyword) => {
        const matches = (allText.match(new RegExp(keyword, 'g')) || []).length;
        return acc + matches;
      }, 0);
      topicScores[topic] = score;
    });

    // Return topics sorted by relevance
    return Object.entries(topicScores)
      .sort(([,a], [,b]) => b - a)
      .map(([topic]) => topic);
  }

  selectLearningGoal(trendingTopics) {
    // Select from the most trending topic
    const primaryTopic = trendingTopics[0] || 'AI Development';
    const availableGoals = this.learningPaths[primaryTopic] || this.learningPaths['AI Development'];
    
    // Rotate through goals based on day of year to provide variety
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
    const selectedIndex = dayOfYear % availableGoals.length;
    
    return availableGoals[selectedIndex];
  }

  async generateReasoning(headlines, trendingTopics, selectedGoal, analysis) {
    try {
      // Provide fallback values if data is missing
      const topics = Array.isArray(trendingTopics) && trendingTopics.length > 0 
        ? trendingTopics 
        : ['AI', 'Machine Learning', 'Web Development'];
      
      const goal = selectedGoal && selectedGoal.goal 
        ? selectedGoal 
        : { goal: 'Learn modern web development' };
      
      const newsContext = topics.join(', ');
      const analysisContext = analysis && analysis.marketOutlook ? analysis.marketOutlook : 'Growing demand for tech skills';

      const prompt = `Explain in 1-2 sentences why this learning goal is relevant based on today's tech news:

TODAY'S NEWS: ${newsContext}
MARKET ANALYSIS: ${analysisContext}
LEARNING GOAL: ${goal.goal}

Provide a compelling, specific reason why this learning goal is timely and valuable:`;

      const result = await this.model.generateContent(prompt);
      return result.response.text().trim();
    } catch (error) {
      console.error('Error generating reasoning:', error);
      const topTopic = Array.isArray(trendingTopics) && trendingTopics[0] ? trendingTopics[0] : 'AI Development';
      return `Based on today's trending topics in ${topTopic.toLowerCase()}, this skill will help you stay current with industry developments and advance your career.`;
    }
  }

  getAlternatives(trendingTopics, selectedGoal) {
    const alternatives = [];
    
    // Get alternative goals from the same topic
    const primaryTopic = trendingTopics[0] || 'AI Development';
    const topicGoals = this.learningPaths[primaryTopic] || [];
    
    topicGoals.forEach(goal => {
      if (goal.goal !== selectedGoal.goal) {
        alternatives.push({
          goal: goal.goal,
          difficulty: goal.difficulty,
          timeEstimate: goal.timeEstimate
        });
      }
    });

    return alternatives.slice(0, 2); // Return up to 2 alternatives
  }
}