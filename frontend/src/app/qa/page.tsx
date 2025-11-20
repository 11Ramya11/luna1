'use client'
import { useState } from 'react'
import { Send, Star, User, Bot } from 'lucide-react'

export default function QA() {
  const [question, setQuestion] = useState('')
  const [questions, setQuestions] = useState([
    {
      id: 1,
      question: "How do I access Ericsson wiki and internal resources?",
      answer: "Use your SIGNUM credentials to access wiki.lmera.ericsson.se. Connect via Ericsson VPN for internal resources. Enable MFA for security. Check the 'New Employee' section for complete setup guide.\n\n📚 Reference: Ericsson Wiki - https://wiki.lmera.ericsson.se",
      expert: "Luna AI Assistant",
      expertise: "Documentation Analysis",
      rating: 0
    },
    {
      id: 2,
      question: "What's the GitLab workflow at Ericsson?",
      answer: "Use GitLab with SIGNUM credentials. Branch naming: feature/JIRA-123-description. Commit format: 'JIRA-123: Description'. Follow code review process documented in wiki. Push to feature branch → Create MR → Team review → Merge.\n\n📚 Reference: Ericsson Wiki - https://wiki.lmera.ericsson.se",
      expert: "Luna AI Assistant",
      expertise: "Documentation Analysis",
      rating: 0
    }
  ])

  const experts = [
    { name: "Rahul Kumar", expertise: "Java, Spring Boot, Ericsson GitLab", rating: 5, team: "CPI" },
    { name: "Priya Singh", expertise: "Kubernetes, CI/CD, Ericsson Cloud", rating: 5, team: "NTF" },
    { name: "Amit Sharma", expertise: "React, Ericsson UI Framework", rating: 4, team: "CPM" },
    { name: "Sneha Patel", expertise: "Python, Ericsson Analytics, SIGNUM", rating: 5, team: "CM" },
    { name: "Lars Andersson", expertise: "Ericsson Wiki, Documentation", rating: 5, team: "NUM" },
    { name: "Maria Gonzalez", expertise: "Security, VPN, MFA Setup", rating: 4, team: "ERMS" }
  ]

  const generateAIAnswer = (question: string) => {
    // AI responses based on general Ericsson knowledge and wiki guidance
    const aiResponses: { [key: string]: string } = {
      'setup': 'For development setup: Install Java 21, Maven 3.8+, Docker Desktop. Use SIGNUM credentials for GitLab access. Check your team-specific setup guide in the Ericsson wiki.',
      'deployment': 'Ericsson deployment: Use GitLab CI/CD pipelines. Push to feature branch → Create MR → Auto-deploy to staging → Production requires team lead approval.',
      'kubernetes': 'Kubernetes at Ericsson: Use `kubectl` with company cluster configs. Deploy with `kubectl apply -f deployment.yaml`. Monitor with internal Grafana dashboards.',
      'maven': 'Ericsson Maven: Use company nexus repository. Build with `mvn clean install`. Check wiki for Maven settings.xml configuration.',
      'git': 'Ericsson Git workflow: Use GitLab with SIGNUM. Branch naming: feature/JIRA-123-description. Commit format: "JIRA-123: Description".',
      'signum': 'SIGNUM account: Your primary Ericsson identity for GitLab, wiki, email, and internal tools. Reset via IT Service Portal. Enable MFA for security.',
      'vpn': 'Ericsson VPN: Required for internal resources. Download client from IT Portal. Connect before accessing wiki or internal servers.',
      'wiki': 'Ericsson wiki (wiki.lmera.ericsson.se): Central knowledge base with team docs, procedures, and architecture guides. Search by team name.',
      'cha': 'CHA (Charging) team information: I cannot access the specific wiki content, but you can find detailed CHA modules, architecture, and procedures at: https://wiki.lmera.ericsson.se/wiki/CHA or search for "CHA modules" in the wiki.',
      'cpi': 'CPI team: Customer Product Integration. Check https://wiki.lmera.ericsson.se/wiki/CPI for team-specific information, processes, and documentation.',
      'ntf': 'NTF team: Network Test Framework. Visit https://wiki.lmera.ericsson.se/wiki/NTF for testing procedures and framework documentation.',
      'modules': 'For team-specific modules and architecture: Please check your team\'s wiki page at https://wiki.lmera.ericsson.se/wiki/[TEAM_NAME] for detailed module information.'
    }
    
    const lowerQuestion = question.toLowerCase()
    for (const [key, response] of Object.entries(aiResponses)) {
      if (lowerQuestion.includes(key)) {
        return `${response}\n\n📚 Reference: Ericsson Wiki - https://wiki.lmera.ericsson.se`
      }
    }
    return 'I cannot access the specific content of the Ericsson wiki, but you can find detailed information at https://wiki.lmera.ericsson.se. Try searching for your team name or specific technology. For immediate help, contact a team expert or check your team\'s wiki page directly.'
  }

  const askQuestion = () => {
    if (question.trim()) {
      const aiAnswer = generateAIAnswer(question)
      const newQuestion = {
        id: questions.length + 1,
        question: question,
        answer: aiAnswer,
        expert: "Luna AI Assistant",
        expertise: "Documentation Analysis",
        rating: 0
      }
      setQuestions([newQuestion, ...questions])
      setQuestion('')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Ask an Expert</h1>
          <p className="text-xl text-gray-600">Get answers from the right people instantly</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Ask Question Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border hover:shadow-xl transition-shadow duration-300">
              <h2 className="text-xl font-semibold mb-4">Ask Your Question</h2>
              <div className="flex space-x-4 mb-4">
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Type your question here..."
                  className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  onKeyPress={(e) => e.key === 'Enter' && askQuestion()}
                />
                <button
                  onClick={askQuestion}
                  className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-green-700 flex items-center transform hover:scale-105 transition-all duration-200"
                >
                  <Send className="h-5 w-5" />
                </button>
              </div>

            </div>

            {/* Questions & Answers */}
            <div className="space-y-6">
              {questions.map((qa) => (
                <div key={qa.id} className="bg-white rounded-xl shadow-lg p-6 border hover:shadow-xl transition-shadow duration-300">
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{qa.question}</h3>
                    <p className="text-gray-700">{qa.answer}</p>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center">
                      {qa.expert === "Luna AI Assistant" ? (
                        <Bot className="h-4 w-4 mr-1 text-blue-500" />
                      ) : (
                        <User className="h-4 w-4 mr-1" />
                      )}
                      <span className="font-medium">{qa.expert}</span>
                      <span className="mx-2">•</span>
                      <span>{qa.expertise}</span>
                    </div>
                    {qa.rating > 0 && (
                      <div className="flex items-center">
                        {[...Array(qa.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experts Directory */}
          <div>
            <div className="bg-white rounded-xl shadow-lg p-6 border">
              <h2 className="text-xl font-semibold mb-4">Available Experts</h2>
              <div className="space-y-4">
                {experts.map((expert, i) => (
                  <div key={i} className="border-b border-gray-200 pb-4 last:border-b-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">{expert.name}</h3>
                        <p className="text-sm text-gray-600 mb-1">{expert.team} Team</p>
                        <p className="text-sm text-gray-500">{expert.expertise}</p>
                      </div>
                      <div className="flex items-center">
                        {[...Array(expert.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}