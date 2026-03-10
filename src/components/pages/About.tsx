import React from 'react';
import { Heart, Brain, Shield, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">About MindCare AI</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Empowering college students with AI-driven mental health support, 
          personalized wellness tools, and compassionate care when they need it most.
        </p>
      </div>

      {/* Mission Section */}
      <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
        <div className="flex items-center mb-4">
          <Heart className="w-8 h-8 text-red-500 mr-3" />
          <h2 className="text-2xl font-semibold text-gray-800">Our Mission</h2>
        </div>
        <p className="text-gray-600 leading-relaxed">
          We believe that every student deserves access to quality mental health support. 
          Our AI companion is designed specifically for college and university students, 
          understanding the unique challenges of academic life, social pressures, and the 
          transition to independence. We combine cutting-edge artificial intelligence with 
          evidence-based mental health practices to provide personalized, accessible, and 
          stigma-free support.
        </p>
      </div>

      {/* Key Features */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <Brain className="w-12 h-12 text-blue-500 mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Intelligent Analysis</h3>
          <p className="text-gray-600">
            Our AI uses advanced natural language processing and sentiment analysis to 
            understand your emotional state and provide personalized recommendations 
            based on your unique patterns and needs.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <Shield className="w-12 h-12 text-green-500 mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Crisis Prevention</h3>
          <p className="text-gray-600">
            Advanced machine learning algorithms continuously monitor for signs of 
            emotional distress, providing early intervention and immediate connection 
            to professional help when needed.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <Heart className="w-12 h-12 text-purple-500 mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Personalized Care</h3>
          <p className="text-gray-600">
            Every interaction is tailored to your specific situation, learning from 
            your responses to provide increasingly relevant support, coping strategies, 
            and wellness recommendations.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <Users className="w-12 h-12 text-orange-500 mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Community Support</h3>
          <p className="text-gray-600">
            Connect with campus resources, find peer support groups, and access 
            professional counseling services seamlessly integrated into your 
            wellness journey.
          </p>
        </div>
      </div>

      {/* Privacy & Security */}
      <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Privacy & Security</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          Your mental health data is deeply personal, and we treat it with the utmost care. 
          All conversations and data are encrypted and stored securely, following HIPAA 
          guidelines and best practices for mental health technology.
        </p>
        <ul className="text-gray-600 space-y-2">
          <li>• End-to-end encryption for all communications</li>
          <li>• HIPAA-compliant data storage and processing</li>
          <li>• Anonymous data analysis for personalized insights</li>
          <li>• Option to delete your data at any time</li>
        </ul>
      </div>

      {/* Team Section */}
      <div className="text-center bg-white rounded-xl shadow-sm p-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Built by Experts</h2>
        <p className="text-gray-600 leading-relaxed">
          MindCare AI was developed by a team of mental health professionals, 
          AI researchers, and university counseling center directors who understand 
          the unique challenges facing today's students. Our advisory board includes 
          licensed psychologists, psychiatrists, and student wellness advocates.
        </p>
      </div>
    </div>
  );
};

export default About;