import React, { useState, useEffect } from 'react';
import { User, MoodEntry } from '../../types';
import { supabase } from '../../lib/supabase';
import { Heart, TrendingUp, Calendar, MessageCircle } from 'lucide-react';
import MoodTracker from '../MoodTracker';

interface HomeProps {
  user: User | null;
}

const Home: React.FC<HomeProps> = ({ user }) => {
  const [recentMoods, setRecentMoods] = useState<MoodEntry[]>([]);
  const [showMoodTracker, setShowMoodTracker] = useState(false);

  useEffect(() => {
    if (user) {
      fetchRecentMoods();
    }
  }, [user]);

  const fetchRecentMoods = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('mood_entries')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(7);

      if (error) throw error;
      setRecentMoods(data || []);
    } catch (error) {
      console.error('Error fetching recent moods:', error);
    }
  };

  const getMoodColor = (score: number) => {
    if (score >= 8) return 'text-green-600';
    if (score >= 6) return 'text-yellow-600';
    if (score >= 4) return 'text-orange-600';
    return 'text-red-600';
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          {getGreeting()}, {user?.full_name?.split(' ')[0]}! 👋
        </h1>
        <p className="text-gray-600">How are you feeling today? Let's check in with your mental wellness.</p>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <button
          onClick={() => setShowMoodTracker(true)}
          className="p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow border border-gray-100 text-left"
        >
          <div className="flex items-center justify-between mb-3">
            <Heart className="w-8 h-8 text-red-500" />
            <span className="text-sm text-gray-500">Quick Action</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-1">Track Your Mood</h3>
          <p className="text-gray-600 text-sm">Log how you're feeling right now</p>
        </button>

        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <TrendingUp className="w-8 h-8 text-blue-500" />
            <span className="text-sm text-gray-500">This Week</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-1">Mood Trend</h3>
          <p className="text-gray-600 text-sm">
            {recentMoods.length > 0 
              ? `Average: ${(recentMoods.reduce((sum, mood) => sum + mood.mood_score, 0) / recentMoods.length).toFixed(1)}/10`
              : 'No data yet'
            }
          </p>
        </div>

        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <MessageCircle className="w-8 h-8 text-green-500" />
            <span className="text-sm text-gray-500">Available 24/7</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-1">AI Support</h3>
          <p className="text-gray-600 text-sm">Chat with your AI companion anytime</p>
        </div>
      </div>

      {/* Recent Mood Entries */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Recent Mood Entries</h2>
          <Calendar className="w-5 h-5 text-gray-400" />
        </div>
        
        {recentMoods.length > 0 ? (
          <div className="space-y-3">
            {recentMoods.map((mood) => (
              <div key={mood.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <span className={`font-medium ${getMoodColor(mood.mood_score)}`}>
                    {mood.mood_label}
                  </span>
                  <span className="text-gray-500 ml-2">({mood.mood_score}/10)</span>
                  {mood.notes && (
                    <p className="text-sm text-gray-600 mt-1">{mood.notes}</p>
                  )}
                </div>
                <span className="text-sm text-gray-500">
                  {new Date(mood.created_at).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <Heart className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p>No mood entries yet. Start tracking to see your emotional journey!</p>
            <button
              onClick={() => setShowMoodTracker(true)}
              className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Track First Mood
            </button>
          </div>
        )}
      </div>

      {/* Wellness Tips */}
      <div className="bg-gradient-to-r from-blue-500 to-green-500 rounded-xl p-6 text-white">
        <h2 className="text-xl font-semibold mb-3">Today's Wellness Tip</h2>
        <p className="mb-4">
          Take 5 deep breaths and remind yourself of one thing you're grateful for today. 
          Small moments of mindfulness can significantly impact your mental well-being.
        </p>
        <div className="flex space-x-3">
          <button className="px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors">
            Try a Breathing Exercise
          </button>
          <button className="px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors">
            Explore Wellness Tools
          </button>
        </div>
      </div>

      {/* Mood Tracker Modal */}
      {showMoodTracker && (
        <MoodTracker
          user={user}
          onClose={() => setShowMoodTracker(false)}
          onSave={fetchRecentMoods}
        />
      )}
    </div>
  );
};

export default Home;