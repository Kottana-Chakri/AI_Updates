import { TechNewsResearcher } from './agents/TechNewsResearcher.js';
import { IndustryAnalyst } from './agents/IndustryAnalyst.js';
import { LearningCoach } from './agents/LearningCoach.js';
import { DigestWriter } from './agents/DigestWriter.js';
import { GoogleGenerativeAI } from '@google/generative-ai';

export class CrewSystem {
  constructor() {
    // Initialize Gemini AI client
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    this.agents = {
      researcher: new TechNewsResearcher(),
      analyst: new IndustryAnalyst(model),
      coach: new LearningCoach(model), // Pass model here
      writer: new DigestWriter(model)  // (if DigestWriter also needs model)
    };
    
    this.status = {
      isRunning: false,
      currentTask: null,
      progress: 0,
      lastRun: null,
      errors: []
    };
  }

  async generateDailyDigest() {
    try {
      this.updateStatus('Starting daily digest generation...', 0, true);
      
      // Step 1: Research tech news (25% progress)
      this.updateStatus('Researching latest AI & tech news...', 25);
      const newsData = await this.agents.researcher.execute();
      
      // Step 2: Analyze industry trends (50% progress)
      this.updateStatus('Analyzing industry trends and implications...', 50);
      const analysisData = await this.agents.analyst.execute(newsData);
      
      // Step 3: Generate learning recommendations (75% progress)
      this.updateStatus('Creating personalized learning recommendations...', 75);
      let learningData;
      try {
        learningData = await this.agents.coach.execute({ news: newsData, analysis: analysisData });
      } catch (error) {
        console.error('LearningCoach failed, using fallback data:', error);
        learningData = {
          dailyGoal: "Stay updated with AI and technology trends",
          resource: {
            title: "General Tech Learning",
            url: "https://developer.mozilla.org/",
            description: "Continue learning modern web development and AI concepts"
          },
          difficulty: "Intermediate",
          timeEstimate: "30 minutes",
          reasoning: "Based on current tech trends, staying updated with AI developments is crucial for career advancement.",
          alternativeGoals: ["Learn React", "Study Machine Learning", "Practice DevOps"],
          createdAt: new Date().toISOString()
        };
      }
      
      // Step 4: Write final digest (100% progress)
      this.updateStatus('Synthesizing final daily digest...', 100);
      const finalDigest = await this.agents.writer.execute({
        news: newsData,
        analysis: analysisData,
        learning: learningData
      });

      this.updateStatus('Daily digest completed successfully', 100, false);
      this.status.lastRun = new Date().toISOString();
      
      return {
        ...finalDigest,
        timestamp: new Date().toISOString(),
        id: `digest-${Date.now()}`
      };
      
    } catch (error) {
      this.status.errors.push({
        message: error.message,
        timestamp: new Date().toISOString()
      });
      this.updateStatus(`Error: ${error.message}`, this.status.progress, false);
      throw error;
    }
  }

  updateStatus(task, progress, isRunning = null) {
    this.status.currentTask = task;
    this.status.progress = progress;
    if (isRunning !== null) {
      this.status.isRunning = isRunning;
    }
  }

  async getStatus() {
    return { ...this.status };
  }
}