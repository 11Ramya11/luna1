const express = require('express');
const router = express.Router();

// Get all teams
router.get('/', (req, res) => {
  const teams = ['CPI', 'NTF', 'CPM', 'CM', 'NUM', 'ERMS', 'RMCA', 'CHA', 'EDM', 'INV', 'FIN'];
  res.json(teams);
});

// Get team details
router.get('/:teamName', (req, res) => {
  const { teamName } = req.params;
  
  const teamDetails = {
    CPI: {
      name: 'CPI',
      fullName: 'Customer Product Integration',
      techStack: ['Java 21', 'Spring Boot', 'Kafka', 'PostgreSQL'],
      tools: ['IntelliJ IDEA', 'GitLab', 'Jenkins', 'Docker'],
      docs: ['API Documentation', 'Setup Guide', 'Architecture Overview']
    },
    NTF: {
      name: 'NTF',
      fullName: 'Network Test Framework',
      techStack: ['Python', 'Kubernetes', 'REST APIs', 'MongoDB'],
      tools: ['PyCharm', 'Postman', 'Kubectl', 'Grafana'],
      docs: ['Testing Guide', 'Framework Setup', 'Best Practices']
    }
    // Add more teams as needed
  };
  
  const team = teamDetails[teamName.toUpperCase()];
  if (team) {
    res.json(team);
  } else {
    res.status(404).json({ error: 'Team not found' });
  }
});

module.exports = router;