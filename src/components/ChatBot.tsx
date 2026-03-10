import React, { useState, useRef, useEffect } from 'react';
import { User, ChatMessage } from '../types';
import { supabase } from '../lib/supabase';
import { MessageCircle, Send, X, Bot, User as UserIcon, AlertTriangle, TrendingUp } from 'lucide-react';

interface ChatBotProps {
  user: User | null;
  onClose: () => void;
}

const ChatBot: React.FC<ChatBotProps> = ({ user, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentMessage, setCurrentMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (user) {
      fetchChatHistory();
      // Send welcome message if no chat history
      if (messages.length === 0) {
        setMessages([{
          id: 'welcome',
          user_id: user.id,
          message: '',
          response: `Hello ${user.full_name?.split(' ')[0]}! I'm your AI mental health companion. I'm here to listen, provide support, and help you understand your emotional patterns. How are you feeling today?`,
          created_at: new Date().toISOString()
        }]);
      }
    }
  }, [user]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchChatHistory = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('chat_messages')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: true })
        .limit(50);

      if (error) throw error;
      setMessages(data || []);
    } catch (error) {
      console.error('Error fetching chat history:', error);
    }
  };

  const analyzeSentiment = (text: string): { score: number; mood: string } => {
    // Simple sentiment analysis (in a real app, you'd use a proper NLP service)
    const positiveWords = ['happy', 'good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'love', 'joy', 'excited', 'confident', 'grateful'];
    const negativeWords = ['sad', 'bad', 'terrible', 'awful', 'hate', 'angry', 'depressed', 'anxious', 'worried', 'stressed', 'overwhelmed', 'hopeless'];
    const neutralWords = ['okay', 'fine', 'normal', 'average', 'neutral'];

    const words = text.toLowerCase().split(/\s+/);
    let positiveCount = 0;
    let negativeCount = 0;
    let neutralCount = 0;

    words.forEach(word => {
      if (positiveWords.includes(word)) positiveCount++;
      if (negativeWords.includes(word)) negativeCount++;
      if (neutralWords.includes(word)) neutralCount++;
    });

    const totalSentimentWords = positiveCount + negativeCount + neutralCount;
    if (totalSentimentWords === 0) {
      return { score: 0.5, mood: 'neutral' };
    }

    const score = (positiveCount - negativeCount + totalSentimentWords) / (2 * totalSentimentWords);
    
    let mood = 'neutral';
    if (score > 0.6) mood = 'positive';
    else if (score < 0.4) mood = 'negative';

    return { score: Math.max(0, Math.min(1, score)), mood };
  };

  const generateResponse = (message: string, sentiment: { score: number; mood: string }): string => {
    const responses = {
      positive: [
        "I'm so glad to hear you're feeling good! It's wonderful that you're in a positive space. What's been contributing to these good feelings?",
        "That's fantastic! Positive emotions are so important for our well-being. Would you like to explore what's working well for you right now?",
        "I love hearing about your positive experiences! Celebrating these moments can help build resilience for challenging times."
      ],
      negative: [
        "I hear that you're going through a difficult time, and I want you to know that your feelings are valid. Would you like to talk about what's been weighing on you?",
        "It sounds like things have been tough lately. Remember, it's okay to not be okay. I'm here to listen and support you through this.",
        "Thank you for sharing how you're feeling. Difficult emotions are a normal part of life, and talking about them is a brave first step. What would be most helpful right now?"
      ],
      neutral: [
        "Thank you for sharing with me. Sometimes our emotions can be complex and mixed. Would you like to explore what you're experiencing more deeply?",
        "I appreciate you opening up. It's perfectly normal to have days where emotions feel more neutral or unclear. What's been on your mind lately?",
        "Thanks for checking in with me. How has your day been so far? I'm here to listen to whatever you'd like to share."
      ]
    };

    // Crisis detection
    const crisisKeywords = ['suicide', 'kill myself', 'end it all', 'not worth living', 'hopeless', 'can\'t go on'];
    const hasCrisisKeywords = crisisKeywords.some(keyword => message.toLowerCase().includes(keyword));
    
    if (hasCrisisKeywords || sentiment.score < 0.2) {
      return `I'm really concerned about what you've shared with me. Your safety and well-being are the most important things right now. Please consider reaching out to a crisis hotline immediately:

National Suicide Prevention Lifeline: 988
Crisis Text Line: Text HOME to 741741

If you're in immediate danger, please call 911.

I also encourage you to speak with a trusted friend, family member, or mental health professional. Would you like me to help you find local mental health resources?`;
    }

    const responseArray = responses[sentiment.mood as keyof typeof responses];
    return responseArray[Math.floor(Math.random() * responseArray.length)];
  };

  const handleSendMessage = async () => {
    if (!currentMessage.trim() || !user || loading) return;

    setLoading(true);
    const userMessage = currentMessage;
    setCurrentMessage('');

    // Analyze sentiment
    const sentiment = analyzeSentiment(userMessage);
    
    // Generate response
    const aiResponse = generateResponse(userMessage, sentiment);

    try {
      // Save to database
      const { data, error } = await supabase
        .from('chat_messages')
        .insert({
          user_id: user.id,
          message: userMessage,
          response: aiResponse,
          sentiment_score: sentiment.score,
          mood_detected: sentiment.mood,
        })
        .select()
        .single();

      if (error) throw error;

      // Add to local state
      setMessages(prev => [...prev, data]);
    } catch (error) {
      console.error('Error sending message:', error);
      // Still show the message locally even if save fails
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        user_id: user.id,
        message: userMessage,
        response: aiResponse,
        sentiment_score: sentiment.score,
        mood_detected: sentiment.mood,
        created_at: new Date().toISOString()
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const generateCrisisReport = async () => {
    if (!user) return;

    setLoading(true);
    try {
      // Fetch recent chat messages and mood entries for analysis
      const { data: chatData } = await supabase
        .from('chat_messages')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(20);

      const { data: moodData } = await supabase
        .from('mood_entries')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(10);

      // Simple ML-like analysis
      const recentChats = chatData || [];
      const recentMoods = moodData || [];

      // Calculate risk score based on sentiment and mood data
      let riskScore = 0;
      let recommendations: string[] = [];

      if (recentChats.length > 0) {
        const avgSentiment = recentChats.reduce((sum, msg) => sum + (msg.sentiment_score || 0.5), 0) / recentChats.length;
        riskScore += (1 - avgSentiment) * 40; // Lower sentiment = higher risk
      }

      if (recentMoods.length > 0) {
        const avgMood = recentMoods.reduce((sum, mood) => sum + mood.mood_score, 0) / recentMoods.length;
        riskScore += (10 - avgMood) * 6; // Lower mood = higher risk
      }

      // Generate recommendations based on risk score
      if (riskScore > 60) {
        recommendations = [
          'Consider reaching out to a mental health professional immediately',
          'Contact your campus counseling center',
          'Reach out to trusted friends or family members',
          'Consider calling a crisis hotline if you feel overwhelmed'
        ];
      } else if (riskScore > 40) {
        recommendations = [
          'Schedule an appointment with a counselor',
          'Practice daily mindfulness or meditation',
          'Maintain regular sleep schedule',
          'Engage in regular physical activity',
          'Consider joining a support group'
        ];
      } else {
        recommendations = [
          'Continue your current self-care practices',
          'Maintain regular check-ins with mental health',
          'Keep practicing stress management techniques',
          'Stay connected with friends and family'
        ];
      }

      // Save report
      const { data: reportData, error } = await supabase
        .from('crisis_reports')
        .insert({
          user_id: user.id,
          risk_score: Math.min(100, Math.max(0, riskScore)),
          recommendations: recommendations,
        })
        .select()
        .single();

      if (error) throw error;

      // Show report in modal
      setShowReportModal(true);
    } catch (error) {
      console.error('Error generating crisis report:', error);
      alert('Failed to generate report. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="fixed bottom-4 right-4 w-96 h-96 bg-white rounded-2xl shadow-2xl flex flex-col z-50">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
              <Bot className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">AI Companion</h3>
              <span className="text-xs text-green-600">● Online</span>
            </div>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={generateCrisisReport}
              className="p-1 text-gray-400 hover:text-purple-600 transition-colors"
              title="Generate Wellness Report"
            >
              <TrendingUp className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id}>
              {msg.message && (
                <div className="flex items-start justify-end mb-2">
                  <div className="bg-blue-600 text-white px-3 py-2 rounded-lg max-w-xs text-sm">
                    {msg.message}
                  </div>
                  <UserIcon className="w-6 h-6 ml-2 text-gray-400 flex-shrink-0" />
                </div>
              )}
              <div className="flex items-start">
                <Bot className="w-6 h-6 mr-2 text-blue-600 flex-shrink-0" />
                <div className="bg-gray-100 px-3 py-2 rounded-lg max-w-xs text-sm">
                  {msg.response}
                  {msg.response.includes('National Suicide Prevention') && (
                    <div className="flex items-center mt-2 p-2 bg-red-100 rounded text-red-700 text-xs">
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      Crisis Support Available
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-center">
              <Bot className="w-6 h-6 mr-2 text-blue-600" />
              <div className="bg-gray-100 px-3 py-2 rounded-lg">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex space-x-2">
            <textarea
              value={currentMessage}
              onChange={(e) => setCurrentMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Share how you're feeling..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm"
              rows={1}
            />
            <button
              onClick={handleSendMessage}
              disabled={loading || !currentMessage.trim()}
              className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Crisis Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Wellness Report</h2>
              <button
                onClick={() => setShowReportModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="text-center mb-6">
              <TrendingUp className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">
                Your wellness report has been generated successfully! This analysis is based on your recent 
                mood entries and chat interactions to provide personalized insights and recommendations.
              </p>
            </div>
            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-blue-800 mb-2">Report Summary:</h3>
              <ul className="text-blue-700 text-sm space-y-1">
                <li>• Analyzed recent mood patterns and chat sentiment</li>
                <li>• Generated personalized wellness recommendations</li>
                <li>• Identified potential areas for improvement</li>
                <li>• Provided resources for continued support</li>
              </ul>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowReportModal(false)}
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Close Report
              </button>
              <button
                onClick={() => {
                  alert('Full detailed report would be available in the complete version. This includes mood trends, risk assessment, and detailed recommendations.');
                }}
                className="flex-1 px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
              >
                View Details
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;