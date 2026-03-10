import React from 'react';
import { 
  Brain, 
  MessageCircle, 
  TrendingUp, 
  Shield, 
  Clock, 
  Heart,
  AlertTriangle,
  Users,
  Phone,
  BookOpen
} from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Sentiment Analysis',
      description: 'Advanced natural language processing analyzes your messages to understand your emotional state and provide personalized support.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      icon: MessageCircle,
      title: '24/7 AI Companion',
      description: 'Chat anytime with our compassionate AI that learns from your interactions to provide increasingly relevant support.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      icon: TrendingUp,
      title: 'Mood Tracking & Insights',
      description: 'Track your daily mood and receive detailed insights about patterns, triggers, and progress over time.',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      icon: AlertTriangle,
      title: 'Crisis Detection & Support',
      description: 'Machine learning algorithms detect signs of distress and immediately connect you with appropriate professional help.',
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    },
    {
      icon: Heart,
      title: 'Mindfulness & Wellness Tools',
      description: 'Access guided meditations, breathing exercises, and personalized wellness activities tailored to your needs.',
      color: 'text-pink-600',
      bgColor: 'bg-pink-100'
    },
    {
      icon: Clock,
      title: 'Study-Life Balance',
      description: 'Receive reminders and suggestions to maintain healthy boundaries between academic work and personal well-being.',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100'
    },
    {
      icon: Users,
      title: 'Campus Resource Integration',
      description: 'Seamlessly connect with campus counseling centers, support groups, and mental health professionals.',
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      icon: Shield,
      title: 'Privacy & Security',
      description: 'Your data is protected with enterprise-grade security and HIPAA-compliant encryption standards.',
      color: 'text-teal-600',
      bgColor: 'bg-teal-100'
    },
    {
      icon: BookOpen,
      title: 'Educational Resources',
      description: 'Access evidence-based mental health education, coping strategies, and self-help materials.',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Comprehensive Mental Health Features</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Discover all the ways MindCare AI supports your mental wellness journey with cutting-edge technology and compassionate care.
        </p>
      </div>

      {/* Feature Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {features.map((feature, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-shadow">
            <div className={`w-12 h-12 rounded-lg ${feature.bgColor} flex items-center justify-center mb-4`}>
              <feature.icon className={`w-6 h-6 ${feature.color}`} />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">{feature.title}</h3>
            <p className="text-gray-600 leading-relaxed">{feature.description}</p>
          </div>
        ))}
      </div>

      {/* How It Works Section */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8 mb-12">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">How MindCare AI Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-xl">1</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Start Chatting</h3>
            <p className="text-gray-600">Begin a conversation with your AI companion about anything on your mind - no judgment, just support.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-xl">2</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">AI Analysis</h3>
            <p className="text-gray-600">Advanced algorithms analyze your emotional state and identify patterns to provide personalized insights.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-xl">3</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Get Support</h3>
            <p className="text-gray-600">Receive tailored recommendations, wellness activities, and professional resources when needed.</p>
          </div>
        </div>
      </div>

      {/* Crisis Support Highlight */}
      <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-xl mb-8">
        <div className="flex items-start">
          <AlertTriangle className="w-6 h-6 text-red-600 mt-1 mr-3 flex-shrink-0" />
          <div>
            <h3 className="text-lg font-semibold text-red-800 mb-2">Crisis Support</h3>
            <p className="text-red-700 mb-3">
              If you're experiencing a mental health crisis, MindCare AI can immediately connect you with:
            </p>
            <ul className="text-red-700 space-y-1">
              <li>• Campus counseling services</li>
              <li>• National crisis hotlines</li>
              <li>• Emergency mental health professionals</li>
              <li>• Local mental health resources</li>
            </ul>
            <p className="text-sm text-red-600 mt-3 font-medium">
              Remember: If you're in immediate danger, please call 911 or your local emergency services.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center bg-white rounded-xl shadow-sm p-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Ready to Start Your Wellness Journey?</h2>
        <p className="text-gray-600 mb-6">
          Join thousands of students who are taking control of their mental health with MindCare AI.
        </p>
        <div className="flex justify-center space-x-4">
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
            Try the AI Companion
          </button>
          <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default Features;