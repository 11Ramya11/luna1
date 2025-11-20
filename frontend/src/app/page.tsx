'use client'
import Link from 'next/link'
import { ArrowRight, Users, Target, MessageCircle, Gamepad2 } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function Home() {
  const [currentScene, setCurrentScene] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentScene((prev) => (prev + 1) % 4)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <h1 className="text-7xl md:text-8xl mb-6">
            <span className="font-serif italic text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text animate-pulse">Luna</span>
          </h1>
          <p className="text-2xl font-light bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent mb-8 tracking-wide">
            Your Smart Companion for Seamless Team Transitions
          </p>
          <div className="flex justify-center space-x-6">
            <Link href="/transition" className="group bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white px-10 py-4 rounded-2xl font-bold hover:from-blue-700 hover:via-purple-700 hover:to-blue-800 transform hover:scale-110 hover:shadow-2xl transition-all duration-300 flex items-center">
              <span className="group-hover:animate-bounce">🚀</span>
              <span className="mx-2">Generate Plan</span>
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform" />
            </Link>
            <Link href="/qa" className="group border-2 border-transparent bg-gradient-to-r from-purple-600 to-pink-600 p-0.5 rounded-2xl hover:shadow-2xl transform hover:scale-110 transition-all duration-300">
              <div className="bg-white px-10 py-4 rounded-2xl font-bold text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text hover:bg-gradient-to-r hover:from-white hover:to-white hover:text-purple-600 transition-all duration-300">
                <span className="group-hover:animate-bounce">💬</span>
                <span className="mx-2">Ask Expert</span>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Perfect Animated Video Section */}
      <div className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 py-24 overflow-hidden">
        {/* Floating Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-20 h-20 bg-blue-400/20 rounded-full animate-float"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-purple-400/20 rounded-full animate-float-delayed"></div>
          <div className="absolute bottom-32 left-1/4 w-12 h-12 bg-pink-400/20 rounded-full animate-float-slow"></div>
        </div>
        
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-white mb-4">🎬 Welcome to Luna</h2>
            <p className="text-xl text-gray-300">Experience seamless team transitions</p>
          </div>
          
          <div className="video-container bg-black/40 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl min-h-[500px] relative overflow-hidden">


            {/* Animated Scenes with Right-to-Left Text */}
            <div className="relative h-80 flex items-center justify-center">
              
              {/* Scene 1: Are you new? No worries! */}
              <div className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ${
                currentScene === 0 ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'
              }`}>
                <div className="text-center w-full">
                  <div className="text-8xl mb-6 animate-bounce">👋</div>
                  <div className="overflow-hidden">
                    <h3 className="text-4xl font-bold text-white mb-4 animate-slideRightToLeft">
                      Are you new?
                    </h3>
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-3xl text-blue-200 animate-slideRightToLeft-delayed">
                      No worries!
                    </p>
                  </div>
                </div>
              </div>

              {/* Scene 2: Find anything you want here */}
              <div className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ${
                currentScene === 1 ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'
              }`}>
                <div className="text-center w-full">
                  <div className="text-8xl mb-6 animate-spin-slow">🔍</div>
                  <div className="overflow-hidden">
                    <h3 className="text-4xl font-bold text-white mb-4 animate-slideRightToLeft">
                      Find anything you want here
                    </h3>
                  </div>
                </div>
              </div>

              {/* Scene 3: Switched teams? Know what your new team is like! */}
              <div className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ${
                currentScene === 2 ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'
              }`}>
                <div className="text-center w-full">
                  <div className="text-8xl mb-6 animate-wiggle">🔄</div>
                  <div className="overflow-hidden">
                    <h3 className="text-4xl font-bold text-white mb-4 animate-slideRightToLeft">
                      Switched teams?
                    </h3>
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-2xl text-purple-200 animate-slideRightToLeft-delayed">
                      Know what your new team is like!
                    </p>
                  </div>
                </div>
              </div>

              {/* Scene 4: Luna it all! */}
              <div className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ${
                currentScene === 3 ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'
              }`}>
                <div className="text-center w-full">
                  <div className="text-8xl mb-6 animate-rocket">🚀</div>
                  <div className="overflow-hidden">
                    <h3 className="text-5xl font-bold text-white animate-slideRightToLeft animate-glow">
                      Luna it all!
                    </h3>
                  </div>
                </div>
              </div>

            </div>

            {/* Progress Dots */}
            <div className="flex justify-center space-x-3 mt-8">
              {[0, 1, 2, 3].map((index) => (
                <div
                  key={index}
                  className={`w-4 h-4 rounded-full transition-all duration-300 ${
                    currentScene === index ? 'bg-white scale-125 shadow-lg' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>
          
          <div className="text-center mt-8">
            <p className="text-gray-300">🎯 Ready to experience seamless team transitions?</p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="relative bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold mb-6">
              <span className="text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text">
                What Luna Offers You
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to transition smoothly and succeed in your new role
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature Card 1 */}
            <div className="group relative bg-gradient-to-br from-blue-500 to-purple-600 p-0.5 rounded-3xl hover:shadow-2xl transform hover:scale-105 hover:-rotate-1 transition-all duration-500">
              <div className="bg-white p-8 rounded-3xl h-full hover:bg-gradient-to-br hover:from-blue-50 hover:to-purple-50 transition-all duration-300">
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-4 rounded-2xl w-fit mb-6 group-hover:animate-bounce">
                  <Target className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
                  Smart Transition Plans
                </h3>
                <p className="text-gray-600 mb-4 group-hover:text-gray-700 transition-colors">
                  Get AI-powered, personalized roadmaps tailored to your current skills and target team requirements.
                </p>
                <ul className="text-sm text-gray-500 space-y-2 group-hover:text-gray-600 transition-colors">
                  <li className="flex items-center"><span className="text-blue-500 mr-2">✨</span> Skills gap analysis</li>
                  <li className="flex items-center"><span className="text-purple-500 mr-2">🎯</span> Learning priorities</li>
                  <li className="flex items-center"><span className="text-pink-500 mr-2">⏰</span> Timeline recommendations</li>
                </ul>
              </div>
            </div>

            {/* Feature Card 2 */}
            <div className="group relative bg-gradient-to-br from-purple-500 to-pink-600 p-0.5 rounded-3xl hover:shadow-2xl transform hover:scale-105 hover:rotate-1 transition-all duration-500">
              <div className="bg-white p-8 rounded-3xl h-full hover:bg-gradient-to-br hover:from-purple-50 hover:to-pink-50 transition-all duration-300">
                <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-4 rounded-2xl w-fit mb-6 group-hover:animate-bounce">
                  <Users className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text">
                  Team Intelligence
                </h3>
                <p className="text-gray-600 mb-4 group-hover:text-gray-700 transition-colors">
                  Deep insights into team culture, tech stack, processes, and what makes each team unique.
                </p>
                <ul className="text-sm text-gray-500 space-y-2 group-hover:text-gray-600 transition-colors">
                  <li className="flex items-center"><span className="text-purple-500 mr-2">💻</span> Technology overview</li>
                  <li className="flex items-center"><span className="text-pink-500 mr-2">🔄</span> Team workflows</li>
                  <li className="flex items-center"><span className="text-blue-500 mr-2">🧠</span> Cultural insights</li>
                </ul>
              </div>
            </div>

            {/* Feature Card 3 */}
            <div className="group relative bg-gradient-to-br from-green-500 to-blue-600 p-0.5 rounded-3xl hover:shadow-2xl transform hover:scale-105 hover:-rotate-1 transition-all duration-500">
              <div className="bg-white p-8 rounded-3xl h-full hover:bg-gradient-to-br hover:from-green-50 hover:to-blue-50 transition-all duration-300">
                <div className="bg-gradient-to-br from-green-500 to-blue-600 p-4 rounded-2xl w-fit mb-6 group-hover:animate-bounce">
                  <MessageCircle className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-transparent bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text">
                  Expert Network
                </h3>
                <p className="text-gray-600 mb-4 group-hover:text-gray-700 transition-colors">
                  Connect with the right people instantly through AI-powered expert matching and smart Q&A routing.
                </p>
                <ul className="text-sm text-gray-500 space-y-2 group-hover:text-gray-600 transition-colors">
                  <li className="flex items-center"><span className="text-green-500 mr-2">⚡</span> Instant expert matching</li>
                  <li className="flex items-center"><span className="text-blue-500 mr-2">🤖</span> AI-powered answers</li>
                  <li className="flex items-center"><span className="text-purple-500 mr-2">🌐</span> Community knowledge</li>
                </ul>
              </div>
            </div>

            {/* Feature Card 4 */}
            <div className="group relative bg-gradient-to-br from-orange-500 to-red-600 p-0.5 rounded-3xl hover:shadow-2xl transform hover:scale-105 hover:rotate-1 transition-all duration-500">
              <div className="bg-white p-8 rounded-3xl h-full hover:bg-gradient-to-br hover:from-orange-50 hover:to-red-50 transition-all duration-300">
                <div className="bg-gradient-to-br from-orange-500 to-red-600 p-4 rounded-2xl w-fit mb-6 group-hover:animate-bounce">
                  <Gamepad2 className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-transparent bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text">
                  Interactive Learning
                </h3>
                <p className="text-gray-600 mb-4 group-hover:text-gray-700 transition-colors">
                  Master new skills through gamified challenges, quizzes, and hands-on tasks designed for your role.
                </p>
                <ul className="text-sm text-gray-500 space-y-2 group-hover:text-gray-600 transition-colors">
                  <li className="flex items-center"><span className="text-orange-500 mr-2">🎮</span> Skill-based challenges</li>
                  <li className="flex items-center"><span className="text-red-500 mr-2">📊</span> Progress tracking</li>
                  <li className="flex items-center"><span className="text-yellow-500 mr-2">🏆</span> Achievement system</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-6">Ready to Begin Your Transition?</h2>
          <p className="text-xl mb-8 text-gray-300">Join hundreds of employees who made seamless team transitions with Luna</p>
          <div className="flex justify-center space-x-4">
            <Link href="/transition" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all">
              🚀 Start Your Journey
            </Link>
            <Link href="/qa" className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-gray-900 transition-all">
              💬 Ask Questions
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}