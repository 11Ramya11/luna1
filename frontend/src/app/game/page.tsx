'use client'
import { useState } from 'react'
import { Trophy, Star, ArrowLeft, CheckCircle, X } from 'lucide-react'

export default function Game() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [showResult, setShowResult] = useState(false)
  const [completedCategories, setCompletedCategories] = useState<string[]>([])
  const [showCompletionPopup, setShowCompletionPopup] = useState(false)

  const categories = [
    {
      id: 'java',
      title: 'Java Fundamentals',
      icon: '☕',
      color: 'from-orange-500 to-red-600',
      description: 'Test your Java programming knowledge'
    },
    {
      id: 'docker',
      title: 'Docker Basics',
      icon: '🐳',
      color: 'from-blue-500 to-cyan-600',
      description: 'Learn containerization with Docker'
    },
    {
      id: 'kubernetes',
      title: 'Kubernetes',
      icon: '⚙️',
      color: 'from-purple-500 to-indigo-600',
      description: 'Master container orchestration'
    },
    {
      id: 'git',
      title: 'Git Commands',
      icon: '🔀',
      color: 'from-green-500 to-teal-600',
      description: 'Version control mastery'
    },
    {
      id: 'maven',
      title: 'Maven Build Tool',
      icon: '🔨',
      color: 'from-yellow-500 to-orange-600',
      description: 'Build automation and dependency management'
    }
  ]

  const quizData: { [key: string]: any } = {
    java: [
      {
        question: "What is the correct way to declare a main method in Java?",
        options: [
          "public static void main(String[] args)",
          "public void main(String[] args)",
          "static void main(String[] args)",
          "public main(String[] args)"
        ],
        correct: 0
      },
      {
        question: "Which keyword is used to create a subclass in Java?",
        options: ["implements", "extends", "inherits", "super"],
        correct: 1
      },
      {
        question: "What is the size of int data type in Java?",
        options: ["16 bits", "32 bits", "64 bits", "8 bits"],
        correct: 1
      },
      {
        question: "Which collection class allows duplicate elements?",
        options: ["Set", "HashSet", "ArrayList", "TreeSet"],
        correct: 2
      },
      {
        question: "What does JVM stand for?",
        options: ["Java Virtual Machine", "Java Variable Method", "Java Version Manager", "Java Visual Model"],
        correct: 0
      }
    ],
    docker: [
      {
        question: "What command is used to build a Docker image?",
        options: ["docker create", "docker build", "docker make", "docker compile"],
        correct: 1
      },
      {
        question: "Which file contains Docker build instructions?",
        options: ["docker.txt", "Dockerfile", "build.docker", "container.conf"],
        correct: 1
      },
      {
        question: "What command runs a Docker container?",
        options: ["docker start", "docker execute", "docker run", "docker launch"],
        correct: 2
      },
      {
        question: "Which command lists all running containers?",
        options: ["docker list", "docker ps", "docker show", "docker containers"],
        correct: 1
      },
      {
        question: "What does the -d flag do in docker run?",
        options: ["Delete container", "Debug mode", "Detached mode", "Development mode"],
        correct: 2
      }
    ],
    kubernetes: [
      {
        question: "What is the smallest deployable unit in Kubernetes?",
        options: ["Container", "Pod", "Service", "Node"],
        correct: 1
      },
      {
        question: "Which command is used to apply Kubernetes configurations?",
        options: ["kubectl create", "kubectl apply", "kubectl deploy", "kubectl start"],
        correct: 1
      },
      {
        question: "What manages a set of identical pods in Kubernetes?",
        options: ["Service", "Deployment", "ConfigMap", "Secret"],
        correct: 1
      },
      {
        question: "Which component schedules pods to nodes?",
        options: ["kubelet", "kube-proxy", "kube-scheduler", "etcd"],
        correct: 2
      },
      {
        question: "What exposes pods to network traffic?",
        options: ["Deployment", "Service", "Pod", "Node"],
        correct: 1
      }
    ],
    git: [
      {
        question: "Which command creates a new Git repository?",
        options: ["git create", "git init", "git new", "git start"],
        correct: 1
      },
      {
        question: "What command stages files for commit?",
        options: ["git stage", "git add", "git prepare", "git ready"],
        correct: 1
      },
      {
        question: "How do you create a new branch?",
        options: ["git branch new-branch", "git create new-branch", "git checkout new-branch", "git new new-branch"],
        correct: 0
      },
      {
        question: "Which command shows commit history?",
        options: ["git history", "git log", "git commits", "git show"],
        correct: 1
      },
      {
        question: "What merges changes from remote repository?",
        options: ["git fetch", "git pull", "git merge", "git sync"],
        correct: 1
      }
    ],
    maven: [
      {
        question: "What is the Maven configuration file called?",
        options: ["build.xml", "pom.xml", "maven.xml", "config.xml"],
        correct: 1
      },
      {
        question: "Which command compiles a Maven project?",
        options: ["mvn build", "mvn compile", "mvn make", "mvn create"],
        correct: 1
      },
      {
        question: "What Maven phase runs tests?",
        options: ["compile", "test", "verify", "package"],
        correct: 1
      },
      {
        question: "Which command creates a new Maven project?",
        options: ["mvn create", "mvn new", "mvn archetype:generate", "mvn init"],
        correct: 2
      },
      {
        question: "What does &apos;mvn clean&apos; do?",
        options: ["Formats code", "Removes target directory", "Updates dependencies", "Runs tests"],
        correct: 1
      }
    ]
  }

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId)
    setCurrentQuestion(0)
    setAnswers([])
    setShowResult(false)
  }

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = answerIndex
    setAnswers(newAnswers)

    const questions = quizData[selectedCategory!]
    const isCorrect = answerIndex === questions[currentQuestion].correct
    
    if (isCorrect) {
      setScore(score + 20)
    }

    setShowResult(true)

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setShowResult(false)
      } else {
        // Quiz completed
        if (!completedCategories.includes(selectedCategory!)) {
          setCompletedCategories([...completedCategories, selectedCategory!])
        }
        setShowCompletionPopup(true)
      }
    }, 1500)
  }

  const resetQuiz = () => {
    setSelectedCategory(null)
    setCurrentQuestion(0)
    setAnswers([])
    setShowResult(false)
    setShowCompletionPopup(false)
  }

  const currentQuestions = selectedCategory ? quizData[selectedCategory] : []
  const currentQuestionData = currentQuestions[currentQuestion]

  if (showCompletionPopup) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-orange-50 flex items-center justify-center">
        <div className="bg-white rounded-3xl shadow-2xl p-12 text-center max-w-md mx-4">
          <div className="text-6xl mb-6">🎉</div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Congratulations!</h2>
          <p className="text-lg text-gray-600 mb-6">
            You&apos;ve completed the {categories.find(c => c.id === selectedCategory)?.title} quiz!
          </p>
          <div className="mb-6">
            <div className="text-2xl font-bold text-green-600">
              Score: {Math.round((answers.filter((ans, i) => ans === currentQuestions[i]?.correct).length / currentQuestions.length) * 100)}%
            </div>
          </div>
          <button
            onClick={resetQuiz}
            className="bg-gradient-to-r from-purple-600 to-orange-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-orange-700 transform hover:scale-105 transition-all duration-200"
          >
            Back to Categories
          </button>
        </div>
      </div>
    )
  }

  if (selectedCategory) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-orange-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center mb-8">
            <button
              onClick={resetQuiz}
              className="flex items-center text-gray-600 hover:text-gray-800 mr-4"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Categories
            </button>
            <h1 className="text-3xl font-bold text-gray-900">
              {categories.find(c => c.id === selectedCategory)?.title} Quiz
            </h1>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex justify-between items-center mb-6">
              <div className="text-sm text-gray-500">
                Question {currentQuestion + 1} of {currentQuestions.length}
              </div>
              <div className="text-lg font-semibold text-purple-600">
                Score: {score}
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                {currentQuestionData?.question}
              </h2>

              <div className="space-y-3">
                {currentQuestionData?.options.map((option: string, index: number) => {
                  let buttonClass = "w-full p-4 text-left border-2 rounded-lg transition-all duration-200 hover:border-purple-300"
                  
                  if (showResult) {
                    if (index === currentQuestionData.correct) {
                      buttonClass += " bg-green-100 border-green-500 text-green-800"
                    } else if (answers[currentQuestion] === index) {
                      buttonClass += " bg-red-100 border-red-500 text-red-800"
                    } else {
                      buttonClass += " border-gray-200 text-gray-500"
                    }
                  } else {
                    buttonClass += " border-gray-200 hover:bg-purple-50"
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => !showResult && handleAnswerSelect(index)}
                      disabled={showResult}
                      className={buttonClass}
                    >
                      <div className="flex items-center justify-between">
                        <span>{option}</span>
                        {showResult && index === currentQuestionData.correct && (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        )}
                        {showResult && answers[currentQuestion] === index && index !== currentQuestionData.correct && (
                          <X className="h-5 w-5 text-red-600" />
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-purple-600 to-orange-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / currentQuestions.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-orange-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Learning Challenges</h1>
          <p className="text-xl text-gray-600">Choose a category to test your knowledge</p>
        </div>

        {/* Score Display */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <Trophy className="h-8 w-8 text-yellow-500 mr-3" />
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{score} Points</h2>
              <p className="text-gray-600">Categories Completed: {completedCategories.length}/{categories.length}</p>
            </div>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              onClick={() => handleCategorySelect(category.id)}
              className={`relative bg-gradient-to-br ${category.color} p-0.5 rounded-3xl cursor-pointer hover:shadow-2xl transform hover:scale-105 transition-all duration-300`}
            >
              <div className="bg-white p-8 rounded-3xl h-full hover:bg-gradient-to-br hover:from-gray-50 hover:to-white transition-all duration-300">
                <div className="text-center">
                  <div className="text-4xl mb-4">{category.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{category.title}</h3>
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  <div className="text-sm text-gray-500">5 Questions</div>
                  {completedCategories.includes(category.id) && (
                    <div className="mt-4">
                      <CheckCircle className="h-6 w-6 text-green-500 mx-auto" />
                      <span className="text-green-600 text-sm font-medium">Completed</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}