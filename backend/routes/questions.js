const express = require('express');
const router = express.Router();

let questions = [
  {
    id: 1,
    question: "How do I setup the development environment?",
    answer: "Install Java 21, IntelliJ IDEA, Docker, and clone the main repo.",
    expert: "Rahul Kumar",
    expertise: "Backend Expert",
    rating: 5,
    timestamp: new Date()
  }
];

// Get all questions
router.get('/', (req, res) => {
  res.json(questions);
});

// Post new question
router.post('/', (req, res) => {
  const { question, team } = req.body;
  
  // AI-powered answer generation
  const generateAnswer = (question) => {
    const aiResponses = {
      'setup': 'Install Java 21, Maven 3.8+, Docker Desktop. Clone repository and run `mvn clean install`.',
      'deployment': 'Use GitLab CI/CD pipeline. Push to feature branch → Create MR → Auto-deploy to staging.',
      'kubernetes': 'Use `kubectl apply -f deployment.yaml` to deploy. Check status with `kubectl get pods`.',
      'maven': 'Maven lifecycle: `mvn clean` → `mvn compile` → `mvn test` → `mvn package`.',
      'git': 'Git workflow: `git checkout -b feature/branch` → `git add .` → `git commit` → `git push`.',
      'ericsson': 'Use SIGNUM credentials. Access internal tools via VPN. Follow security guidelines.'
    };
    
    const lowerQuestion = question.toLowerCase();
    for (const [key, response] of Object.entries(aiResponses)) {
      if (lowerQuestion.includes(key)) {
        return response;
      }
    }
    return 'Based on documentation analysis, please check team-specific guides or contact an expert.';
  };
  
  const newQuestion = {
    id: questions.length + 1,
    question,
    answer: generateAnswer(question),
    expert: "Luna AI Assistant",
    expertise: "Documentation Analysis",
    rating: 0,
    timestamp: new Date()
  };
  
  questions.unshift(newQuestion);
  res.json(newQuestion);
});

module.exports = router;