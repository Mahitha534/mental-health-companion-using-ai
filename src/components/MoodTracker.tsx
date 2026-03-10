import React, { useState } from 'react';
import { User } from '../types';
import { supabase } from '../lib/supabase';
import { Heart, X } from 'lucide-react';

interface MoodTrackerProps {
  user: User | null;
  onClose: () => void;
  onSave: () => void;
}

const MoodTracker: React.FC<MoodTrackerProps> = ({ user, onClose, onSave }) => {
  const [moodScore, setMoodScore] = useState(5);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const moodLabels = {
    1: 'Terrible',
    2: 'Very Bad',
    3: 'Bad',
    4: 'Poor',
    5: 'Okay',
    6: 'Good',
    7: 'Great',
    8: 'Very Good',
    9: 'Excellent',
    10: 'Amazing'
  };

  const getMoodColor = (score: number) => {
    if (score <= 3) return 'text-red-600';
    if (score <= 5) return 'text-orange-600';
    if (score <= 7) return 'text-yellow-600';
    return 'text-green-600';
  };

  const handleSave = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const { error } = await supabase
        .from('mood_entries')
        .insert({
          user_id: user.id,
          mood_score: moodScore,
          mood_label: moodLabels[moodScore as keyof typeof moodLabels],
          notes: notes.trim() || null,
        });

      if (error) throw error;

      // Show success message
      alert('Mood entry saved successfully! Your data helps us provide better support.');
      
      onSave();
      onClose();
    } catch (error) {
      console.error('Error saving mood entry:', error);
      alert('Failed to save mood entry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-8 w-full max-w-md relative">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-6">
          <Heart className="w-12 h-12 text-red-500 mx-auto mb-3" />
          <h2 className="text-2xl font-bold text-gray-800">How are you feeling?</h2>
          <p className="text-gray-600 mt-2">Rate your mood from 1 to 10</p>
        </div>

        {/* Mood Scale */}
        <div className="mb-6">
          <div className="flex justify-center mb-4">
            <div className={`text-4xl font-bold ${getMoodColor(moodScore)}`}>
              {moodScore}
            </div>
          </div>
          <div className={`text-center text-lg font-medium mb-4 ${getMoodColor(moodScore)}`}>
            {moodLabels[moodScore as keyof typeof moodLabels]}
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={moodScore}
            onChange={(e) => setMoodScore(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>1</span>
            <span>5</span>
            <span>10</span>
          </div>
        </div>

        {/* Notes */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Notes (Optional)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="What's contributing to how you feel today?"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            rows={3}
          />
        </div>

        {/* Actions */}
        <div className="flex space-x-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={loading}
            className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
          >
            {loading ? 'Saving...' : 'Save Mood'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MoodTracker;