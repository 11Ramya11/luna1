const express = require('express');
const router = express.Router();

// Generate transition plan
router.post('/generate', (req, res) => {
  const { currentTeam, newTeam, skills } = req.body;
  
  // Generate personalized transition plan
  const generatePlan = (currentTeam, newTeam, skills) => {
    const teamRequirements = {
      CPI: {
        mustLearn: ['Java 21', 'Spring Boot', 'Kafka', 'Microservices'],
        tools: ['IntelliJ IDEA', 'Docker', 'Postman', 'GitLab'],
        docs: ['CPI API Documentation', 'Service Architecture', 'Build Guide'],
        tasks: ['Setup development environment', 'Run hello-world service', 'Fix simple integration bug']
      },
      NTF: {
        mustLearn: ['Python', 'Kubernetes', 'REST APIs', 'Testing Frameworks'],
        tools: ['PyCharm', 'Kubectl', 'Postman', 'Grafana'],
        docs: ['NTF Testing Guide', 'Framework Setup', 'Best Practices'],
        tasks: ['Setup test environment', 'Run sample test', 'Create basic test case']
      }
    };
    
    const newTeamReqs = teamRequirements[newTeam] || teamRequirements.CPI;
    
    return {
      mustLearn: newTeamReqs.mustLearn,
      toolsToInstall: newTeamReqs.tools,
      importantDocs: newTeamReqs.docs,
      firstTasks: newTeamReqs.tasks,
      questionsForManager: [
        'What are the current team priorities?',
        'Who are the key stakeholders I should know?',
        'What should I focus on in my first week?',
        'Are there any ongoing projects I can contribute to?'
      ]
    };
  };
  
  const plan = generatePlan(currentTeam, newTeam, skills);
  res.json(plan);
});

module.exports = router;