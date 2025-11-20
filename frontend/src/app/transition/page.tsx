'use client'
import { useState } from 'react'
import { CheckCircle, Download } from 'lucide-react'

export default function Transition() {
  const [currentTeam, setCurrentTeam] = useState('')
  const [newTeam, setNewTeam] = useState('')
  const [skills, setSkills] = useState('')
  const [plan, setPlan] = useState<any>(null)

  const teams = ['CPI', 'NTF', 'CPM', 'CM', 'NUM', 'ERMS', 'RMCA', 'CHA', 'EDM', 'INV', 'FIN']
  
  const generatePlan = () => {
    // Ericsson team-specific transition plans based on wiki data
    const ericssonTeamPlans: { [key: string]: any } = {
      CPI: {
        fullName: 'Customer Product Integration',
        mustLearn: ['Java 21', 'Spring Boot', 'Kafka', 'Ericsson Service Framework', 'REST APIs'],
        toolsToInstall: ['IntelliJ IDEA', 'Docker Desktop', 'Postman', 'GitLab (SIGNUM)', 'Maven 3.8+', 'Ericsson VPN Client'],
        importantDocs: [
          'CPI Team Wiki - https://wiki.lmera.ericsson.se/wiki/CPI',
          'Ericsson Service Framework Guide',
          'Customer Integration Procedures',
          'API Documentation Standards',
          'SIGNUM & GitLab Setup Guide'
        ],
        firstTasks: [
          'Setup SIGNUM account and VPN access',
          'Clone CPI repositories from GitLab',
          'Run local development environment',
          'Complete Ericsson security training',
          'Review customer integration workflows'
        ]
      },
      NTF: {
        fullName: 'Network Test Framework',
        mustLearn: ['Python 3.9+', 'Kubernetes', 'Test Automation', 'Ericsson Network APIs', 'CI/CD Pipelines'],
        toolsToInstall: ['PyCharm', 'kubectl', 'Docker', 'Grafana', 'Jenkins', 'Ericsson Test Tools'],
        importantDocs: [
          'NTF Team Wiki - https://wiki.lmera.ericsson.se/wiki/NTF',
          'Network Testing Procedures',
          'Kubernetes Cluster Access Guide',
          'Test Framework Architecture',
          'Ericsson Network Standards'
        ],
        firstTasks: [
          'Get Kubernetes cluster access',
          'Setup test environment locally',
          'Run sample network tests',
          'Learn Ericsson network protocols',
          'Join NTF team meetings'
        ]
      },
      CPM: {
        fullName: 'Customer Product Management',
        mustLearn: ['Product Management', 'Customer Requirements', 'Ericsson Portfolio', 'Agile/Scrum', 'Market Analysis'],
        toolsToInstall: ['Jira', 'Confluence', 'MS Office Suite', 'Ericsson Product Tools', 'Customer Portal Access'],
        importantDocs: [
          'CPM Team Wiki - https://wiki.lmera.ericsson.se/wiki/CPM',
          'Product Management Guidelines',
          'Customer Engagement Procedures',
          'Ericsson Product Portfolio',
          'Market Requirements Process'
        ],
        firstTasks: [
          'Review current product portfolio',
          'Meet key customer contacts',
          'Understand market positioning',
          'Learn customer feedback process',
          'Attend product planning meetings'
        ]
      }
    }
    
    const teamPlan = ericssonTeamPlans[newTeam] || ericssonTeamPlans.CPI
    
    const plan = {
      teamInfo: teamPlan,
      mustLearn: teamPlan.mustLearn,
      toolsToInstall: teamPlan.toolsToInstall,
      importantDocs: teamPlan.importantDocs,
      firstTasks: teamPlan.firstTasks,
      questionsForManager: [
        'What are the current team priorities and roadmap?',
        'Who are the key stakeholders I should connect with?',
        'What Ericsson-specific processes should I learn first?',
        'Are there any ongoing customer projects I can contribute to?',
        'What team meetings should I attend regularly?',
        'How does our team fit into the broader Ericsson organization?'
      ],
      wikiReference: 'https://wiki.lmera.ericsson.se'
    }
    setPlan(plan)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Generate Your Transition Plan</h1>
          <p className="text-xl text-gray-600">Get a personalized roadmap for your new role</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border hover:shadow-xl transition-shadow duration-300">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Current Team</label>
              <select 
                value={currentTeam} 
                onChange={(e) => setCurrentTeam(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">Select your current team</option>
                {teams.map(team => <option key={team} value={team}>{team}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">New Team</label>
              <select 
                value={newTeam} 
                onChange={(e) => setNewTeam(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">Select your new team</option>
                {teams.map(team => <option key={team} value={team}>{team}</option>)}
              </select>
            </div>
          </div>
          
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Your Skills</label>
            <input 
              type="text" 
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              placeholder="e.g., React, Node.js, Python, AWS"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          <button 
            onClick={generatePlan}
            disabled={!currentTeam || !newTeam}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-200"
          >
            Generate My Transition Plan
          </button>
        </div>

        {plan && (
          <div className="bg-white rounded-xl shadow-lg p-8 border">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">Your Personalized Transition Plan</h2>
                  {plan.teamInfo && (
                    <p className="text-lg text-gray-600 mt-2">
                      Transitioning to: <span className="font-semibold text-blue-600">{plan.teamInfo.fullName} ({newTeam})</span>
                    </p>
                  )}
                </div>
                <div className="flex space-x-3">
                  <button className="flex items-center text-blue-600 hover:text-blue-700 hover:scale-105 transition-all duration-200">
                    <Download className="h-5 w-5 mr-2" />
                    Download PDF
                  </button>
                  <a 
                    href={`https://wiki.lmera.ericsson.se/wiki/${newTeam}`}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:from-green-700 hover:to-blue-700 text-sm transform hover:scale-105 transition-all duration-200"
                  >
                    📚 {newTeam} Wiki
                  </a>
                </div>
              </div>
              
              {/* Wiki Reference */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-blue-800">
                  📖 <strong>Reference:</strong> This plan is based on Ericsson internal documentation. 
                  Visit <a href="https://wiki.lmera.ericsson.se" target="_blank" className="underline hover:text-blue-900">wiki.lmera.ericsson.se</a> for detailed information.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  Must Learn First
                </h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700 ml-7">
                  {plan.mustLearn.map((item: string, i: number) => <li key={i}>{item}</li>)}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  Tools to Install
                </h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700 ml-7">
                  {plan.toolsToInstall.map((item: string, i: number) => <li key={i}>{item}</li>)}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  Important Documents
                </h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700 ml-7">
                  {plan.importantDocs.map((item: string, i: number) => <li key={i}>{item}</li>)}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  First Tasks to Try
                </h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700 ml-7">
                  {plan.firstTasks.map((item: string, i: number) => <li key={i}>{item}</li>)}
                </ul>
              </div>


            </div>
          </div>
        )}
      </div>
    </div>
  )
}