import React, { useState } from 'react';
import { User } from '../../types';
import { supabase } from '../../lib/supabase';
import { User as UserIcon, Mail, GraduationCap, BookOpen, Calendar, Save, Edit } from 'lucide-react';

interface ProfileProps {
  user: User | null;
  onUpdateUser: (user: User) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onUpdateUser }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [moodStats, setMoodStats] = useState({ entries: 0, avgMood: 0 });
  const [chatStats, setChatStats] = useState({ sessions: 0 });
  const [formData, setFormData] = useState({
    full_name: user?.full_name || '',
    university: user?.university || '',
    year_of_study: user?.year_of_study || '',
    major: user?.major || '',
  });

  React.useEffect(() => {
    if (user) {
      fetchUserStats();
    }
  }, [user]);

  const fetchUserStats = async () => {
    if (!user) return;

    try {
      // Fetch mood entries count and average
      const { data: moodData } = await supabase
        .from('mood_entries')
        .select('mood_score')
        .eq('user_id', user.id);

      // Fetch chat sessions count
      const { data: chatData } = await supabase
        .from('chat_messages')
        .select('id')
        .eq('user_id', user.id);

      if (moodData) {
        const avgMood = moodData.length > 0 
          ? moodData.reduce((sum, entry) => sum + entry.mood_score, 0) / moodData.length 
          : 0;
        setMoodStats({ entries: moodData.length, avgMood });
      }

      if (chatData) {
        setChatStats({ sessions: chatData.length });
      }
    } catch (error) {
      console.error('Error fetching user stats:', error);
    }
  };

  const handleSave = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .update(formData)
        .eq('id', user.id)
        .select()
        .single();

      if (error) throw error;

      onUpdateUser(data);
      setIsEditing(false);
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      full_name: user?.full_name || '',
      university: user?.university || '',
      year_of_study: user?.year_of_study || '',
      major: user?.major || '',
    });
    setIsEditing(false);
  };

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Your Profile</h1>
        <p className="text-gray-600">Manage your account information and preferences</p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mr-4">
              <UserIcon className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-gray-800">{user.full_name}</h2>
              <p className="text-gray-600">{user.email}</p>
            </div>
          </div>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit Profile
            </button>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <UserIcon className="w-4 h-4 inline mr-2" />
              Full Name
            </label>
            {isEditing ? (
              <input
                type="text"
                value={formData.full_name}
                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            ) : (
              <div className="px-4 py-3 bg-gray-50 rounded-lg text-gray-800">{user.full_name}</div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Mail className="w-4 h-4 inline mr-2" />
              Email Address
            </label>
            <div className="px-4 py-3 bg-gray-50 rounded-lg text-gray-800">{user.email}</div>
            <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <GraduationCap className="w-4 h-4 inline mr-2" />
              University
            </label>
            {isEditing ? (
              <input
                type="text"
                value={formData.university}
                onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your university name"
              />
            ) : (
              <div className="px-4 py-3 bg-gray-50 rounded-lg text-gray-800">
                {user.university || 'Not specified'}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="w-4 h-4 inline mr-2" />
              Year of Study
            </label>
            {isEditing ? (
              <select
                value={formData.year_of_study}
                onChange={(e) => setFormData({ ...formData, year_of_study: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select year</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
                <option value="Graduate">Graduate</option>
                <option value="PhD">PhD</option>
              </select>
            ) : (
              <div className="px-4 py-3 bg-gray-50 rounded-lg text-gray-800">
                {user.year_of_study || 'Not specified'}
              </div>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <BookOpen className="w-4 h-4 inline mr-2" />
              Major/Field of Study
            </label>
            {isEditing ? (
              <input
                type="text"
                value={formData.major}
                onChange={(e) => setFormData({ ...formData, major: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your major or field of study"
              />
            ) : (
              <div className="px-4 py-3 bg-gray-50 rounded-lg text-gray-800">
                {user.major || 'Not specified'}
              </div>
            )}
          </div>
        </div>

        {isEditing && (
          <div className="flex space-x-4 mt-6">
            <button
              onClick={handleSave}
              disabled={loading}
              className="flex items-center px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Save className="w-4 h-4 mr-2" />
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
            <button
              onClick={handleCancel}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* Account Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <div className="text-2xl font-bold text-blue-600 mb-2">{moodStats.entries}</div>
          <div className="text-gray-600">Mood Entries</div>
          {moodStats.avgMood > 0 && (
            <div className="text-sm text-gray-500 mt-1">
              Avg: {moodStats.avgMood.toFixed(1)}/10
            </div>
          )}
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <div className="text-2xl font-bold text-green-600 mb-2">{chatStats.sessions}</div>
          <div className="text-gray-600">Chat Sessions</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <div className="text-2xl font-bold text-purple-600 mb-2">
            {Math.floor((new Date().getTime() - new Date(user.created_at).getTime()) / (1000 * 60 * 60 * 24))}
          </div>
          <div className="text-gray-600">Days Active</div>
        </div>
      </div>
    </div>
  );
};

export default Profile;