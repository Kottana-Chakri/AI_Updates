# AI Daily Digest Crew

An intelligent daily digest system that uses AI agents to research, analyze, and curate personalized tech news and learning content.

## 🚀 Features

- **Multi-Agent Architecture**: Specialized AI agents for research, analysis, coaching, and content writing
- **Automated Daily Digests**: Scheduled generation of personalized tech news summaries
- **Real-time Generation**: On-demand digest creation with progress tracking
- **Modern Frontend**: React + TypeScript interface with Tailwind CSS
- **RESTful API**: Express.js backend with structured endpoints

## 🛠️ Tech Stack

**Frontend:**
- React 18 with TypeScript
- Vite for fast development
- Tailwind CSS for styling
- Lucide React for icons

**Backend:**
- Node.js with Express
- Google Gemini AI integration
- Node-cron for scheduling
- File-based storage system

**AI Agents:**
- TechNewsResearcher: Gathers latest tech news
- IndustryAnalyst: Analyzes trends and insights
- LearningCoach: Provides personalized learning recommendations
- DigestWriter: Compiles everything into readable format

## 📋 Prerequisites

- Node.js 18+ 
- Google Gemini API key
- npm or yarn

## 🚀 Installation & Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd AI_IT-main
```

2. Install dependencies:
```bash
# Frontend dependencies
npm install

# Backend dependencies
cd server
npm install
cd ..
```

3. Environment Setup:
```bash
# Create .env file in server directory
cp server/.env.example server/.env
```

Add your Google Gemini API key to `server/.env`:
```
GEMINI_API_KEY=your_api_key_here
PORT=3001
```

4. Run the application:
```bash
# Terminal 1: Start frontend
npm run dev

# Terminal 2: Start backend
npm run server
```

## 🌐 Usage

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

### API Endpoints

- `GET /api/digest/latest` - Get the most recent digest
- `GET /api/digest/history/:days` - Get digest history
- `POST /api/digest/generate` - Generate new digest
- `GET /api/status` - Get system status

## 🏗️ Project Structure

```
├── src/                    # Frontend React application
│   ├── components/         # React components
│   └── App.tsx            # Main application component
├── server/                # Backend Express server
│   ├── crew/              # AI agent system
│   │   ├── agents/        # Individual AI agents
│   │   └── CrewSystem.js  # Main orchestration
│   └── storage/           # Data persistence layer
└── docs/                  # Documentation (planned)
```

## 🤖 AI Agent Architecture

The system uses a collaborative multi-agent approach:

1. **TechNewsResearcher**: Scrapes and gathers latest technology news
2. **IndustryAnalyst**: Analyzes trends and provides insights
3. **LearningCoach**: Creates personalized learning recommendations
4. **DigestWriter**: Synthesizes all information into a cohesive digest

## 🔮 Future Enhancements

- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] User authentication and personalization
- [ ] Email delivery system
- [ ] Advanced filtering and categorization
- [ ] Analytics dashboard
- [ ] Docker containerization
- [ ] CI/CD pipeline

## 📝 License

MIT License - see LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📧 Contact

Your Name - your.email@example.com
Project Link: [https://github.com/yourusername/ai-daily-digest-crew](https://github.com/yourusername/ai-daily-digest-crew)
