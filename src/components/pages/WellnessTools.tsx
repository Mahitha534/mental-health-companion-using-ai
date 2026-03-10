import React, { useState } from 'react';
import { User } from '../../types';
import { 
  Wind, 
  Heart, 
  Moon, 
  Sunrise, 
  Brain, 
  Timer,
  Play,
  Pause,
  RotateCcw
} from 'lucide-react';

interface WellnessToolsProps {
  user: User | null;
}

const WellnessTools: React.FC<WellnessToolsProps> = ({ user }) => {
  const [activeBreathing, setActiveBreathing] = useState(false);
  const [breathingTimer, setBreathingTimer] = useState(0);
  const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [completedSessions, setCompletedSessions] = useState<Set<string>>(new Set());

  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (activeBreathing) {
      interval = setInterval(() => {
        setBreathingTimer((prev) => {
          const newTime = prev + 1;
          const cycle = newTime % 12; // 4s inhale, 4s hold, 4s exhale
          if (cycle < 4) setBreathingPhase('inhale');
          else if (cycle < 8) setBreathingPhase('hold');
          else setBreathingPhase('exhale');
          return newTime;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeBreathing]);

  const tools = [
    {
      icon: Wind,
      title: 'Breathing Exercises',
      description: 'Guided breathing techniques to reduce stress and anxiety',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Heart,
      title: 'Mindfulness Meditation',
      description: 'Short meditation sessions for different situations',
      color: 'from-pink-500 to-red-500'
    },
    {
      icon: Brain,
      title: 'Focus Techniques',
      description: 'Improve concentration and mental clarity',
      color: 'from-purple-500 to-indigo-500'
    },
    {
      icon: Moon,
      title: 'Sleep Support',
      description: 'Tools to improve sleep quality and routine',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      icon: Sunrise,
      title: 'Morning Routine',
      description: 'Start your day with positive affirmations',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Timer,
      title: 'Study Breaks',
      description: 'Structured breaks for better productivity',
      color: 'from-green-500 to-teal-500'
    }
  ];

  const breathingInstructions = {
    inhale: 'Breathe in slowly...',
    hold: 'Hold your breath...',
    exhale: 'Exhale slowly...'
  };

  const handleToolClick = (toolTitle: string) => {
    setActiveTool(toolTitle);
    
    // Simulate tool completion after 3 seconds
    setTimeout(() => {
      setCompletedSessions(prev => new Set([...prev, toolTitle]));
      setActiveTool(null);
    }, 3000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Wellness Tools</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Take a moment for yourself with our collection of evidence-based wellness tools 
          designed specifically for student life.
        </p>
      </div>

      {/* Featured Breathing Exercise */}
      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-8 mb-12 text-white">
        <div className="max-w-2xl mx-auto text-center">
          <Wind className="w-16 h-16 mx-auto mb-4 opacity-90" />
          <h2 className="text-3xl font-bold mb-4">4-4-4 Breathing Exercise</h2>
          <p className="text-lg mb-6 opacity-90">
            A simple but effective technique to reduce stress and promote relaxation
          </p>
          
          <div className="bg-white/20 rounded-xl p-6 mb-6">
            <div className={`w-32 h-32 mx-auto rounded-full border-4 border-white/50 flex items-center justify-center mb-4 transition-transform duration-1000 ${
              activeBreathing ? 
                (breathingPhase === 'inhale' ? 'scale-110' : 
                 breathingPhase === 'exhale' ? 'scale-90' : 'scale-100') 
                : 'scale-100'
            }`}>
              <div className="text-center">
                <div className="text-2xl font-bold">
                  {activeBreathing ? (breathingTimer % 12) + 1 : '4'}
                </div>
                <div className="text-sm opacity-75">seconds</div>
              </div>
            </div>
            <div className="text-lg font-medium mb-2">
              {activeBreathing ? breathingInstructions[breathingPhase] : 'Ready to begin?'}
            </div>
          </div>

          <div className="flex justify-center space-x-4">
            <button
              onClick={() => setActiveBreathing(!activeBreathing)}
              className="px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors font-medium flex items-center"
            >
              {activeBreathing ? <Pause className="w-5 h-5 mr-2" /> : <Play className="w-5 h-5 mr-2" />}
              {activeBreathing ? 'Pause' : 'Start'}
            </button>
            <button
              onClick={() => {
                setActiveBreathing(false);
                setBreathingTimer(0);
                setBreathingPhase('inhale');
              }}
              className="px-6 py-3 bg-white/20 hover:bg-white/30 rounded-lg transition-colors font-medium flex items-center"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Wellness Tools Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {tools.map((tool, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
            <div className={`h-32 bg-gradient-to-br ${tool.color} flex items-center justify-center`}>
              <tool.icon className="w-12 h-12 text-white" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{tool.title}</h3>
              <p className="text-gray-600 mb-4">{tool.description}</p>
              <button 
                onClick={() => handleToolClick(tool.title)}
                disabled={activeTool === tool.title}
                className={`w-full py-2 rounded-lg font-medium transition-colors ${
                  completedSessions.has(tool.title)
                    ? 'bg-green-100 text-green-700 border border-green-300'
                    : activeTool === tool.title
                    ? 'bg-blue-100 text-blue-700 cursor-not-allowed'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                }`}
              >
                {completedSessions.has(tool.title) 
                  ? 'Completed ✓' 
                  : activeTool === tool.title 
                  ? 'In Progress...' 
                  : 'Try Now'
                }
              </button>
              {activeTool === tool.title && (
                <div className="mt-3 text-center">
                  <div className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                    <div className="animate-spin w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full mr-2"></div>
                    Starting {tool.title.toLowerCase()}...
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Tips */}
      <div className="bg-white rounded-xl shadow-sm p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Quick Wellness Tips</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Study Break Activities</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Take a 5-minute walk outside</li>
              <li>• Do some gentle stretching</li>
              <li>• Practice the 4-4-4 breathing exercise</li>
              <li>• Listen to calming music</li>
              <li>• Write down three things you're grateful for</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Signs You Need a Break</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Difficulty concentrating</li>
              <li>• Feeling overwhelmed or anxious</li>
              <li>• Physical tension or headaches</li>
              <li>• Irritability or mood changes</li>
              <li>• Decreased motivation</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WellnessTools;