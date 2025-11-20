const express = require('express');
const router = express.Router();

// Get all experts
router.get('/', (req, res) => {
  const experts = [
    { name: "Rahul Kumar", expertise: "Java, Spring Boot, Microservices", rating: 5, team: "CPI" },
    { name: "Priya Singh", expertise: "DevOps, CI/CD, Docker", rating: 5, team: "NTF" },
    { name: "Amit Sharma", expertise: "React, TypeScript, Frontend", rating: 4, team: "CPM" },
    { name: "Sneha Patel", expertise: "Python, Data Analysis, ML", rating: 5, team: "CM" },
    { name: "Vikram Reddy", expertise: "Kubernetes, Cloud, AWS", rating: 5, team: "ERMS" },
    { name: "Anita Gupta", expertise: "Database, PostgreSQL, MongoDB", rating: 4, team: "RMCA" }
  ];
  
  res.json(experts);
});

// Get experts by team
router.get('/team/:teamName', (req, res) => {
  const { teamName } = req.params;
  const experts = [
    { name: "Rahul Kumar", expertise: "Java, Spring Boot, Microservices", rating: 5, team: "CPI" },
    { name: "Priya Singh", expertise: "DevOps, CI/CD, Docker", rating: 5, team: "NTF" }
  ];
  
  const teamExperts = experts.filter(expert => 
    expert.team.toLowerCase() === teamName.toLowerCase()
  );
  
  res.json(teamExperts);
});

module.exports = router;