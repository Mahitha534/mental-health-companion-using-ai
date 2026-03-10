import React, { useState } from 'react';
import { Users, MessageSquare, Calendar, MapPin, Heart, Shield } from 'lucide-react';

const Community = () => {
  const [joinedGroups, setJoinedGroups] = useState<Set<number>>(new Set());
  const [contactedResources, setContactedResources] = useState<Set<number>>(new Set());
  const [showJoinMessage, setShowJoinMessage] = useState(false);

  const handleJoinGroup = (index: number, groupName: string) => {
    setJoinedGroups(prev => new Set([...prev, index]));
    setShowJoinMessage(true);

    setTimeout(() => {
      setShowJoinMessage(false);
    }, 3000);
  };

  const handleContactResource = (index: number, resourceName: string) => {
    setContactedResources(prev => new Set([...prev, index]));
    alert(`Contact information for ${resourceName} has been copied to your clipboard!`);
  };

  const supportGroups = [
    {
      name: 'Anxiety Support Circle',
      members: 234,
      description: 'A safe space to discuss anxiety management techniques and share experiences.',
      meetTime: 'Tuesdays 7:00 PM EST',
      isOnline: true,
    },
    {
      name: 'Study Stress Management',
      members: 189,
      description: 'Learn healthy study habits and stress management during exam periods.',
      meetTime: 'Thursdays 6:00 PM EST',
      isOnline: true,
    },
    {
      name: 'Mindfulness & Meditation',
      members: 156,
      description: 'Practice mindfulness together and learn meditation techniques.',
      meetTime: 'Sundays 5:00 PM EST',
      isOnline: true,
    },
    {
      name: 'First Year Support',
      members: 298,
      description: 'Connect with other first-year students navigating college life.',
      meetTime: 'Wednesdays 8:00 PM EST',
      isOnline: true,
    },
  ];

  const campusResources = [
    {
      name: 'University Counseling Center',
      type: 'Professional Counseling',
      description: 'Free confidential counseling services for all students',
      contact: 'counseling@university.edu',
      availability: '24/7 Crisis Line Available',
    },
    {
      name: 'Student Wellness Hub',
      type: 'Wellness Programs',
      description: 'Workshops, group sessions, and wellness activities',
      contact: 'wellness@university.edu',
      availability: 'Mon-Fri 9AM-5PM',
    },
    {
      name: 'Peer Support Network',
      type: 'Peer Counseling',
      description: 'Trained student volunteers providing peer support',
      contact: 'peers@university.edu',
      availability: 'Daily 6PM-12AM',
    },
    {
      name: 'Crisis Intervention Team',
      type: 'Emergency Support',
      description: 'Immediate crisis intervention and emergency mental health support',
      contact: '911 or Campus Security',
      availability: '24/7 Emergency Response',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Community & Support</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Connect with peers, join support groups, and access campus mental health resources.
          You're not alone in your wellness journey.
        </p>
      </div>

      {/* Community Guidelines */}
      <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-xl mb-8">
        <div className="flex items-start">
          <Shield className="w-6 h-6 text-blue-600 mt-1 mr-3 flex-shrink-0" />
          <div>
            <h3 className="text-lg font-semibold text-blue-800 mb-2">Community Guidelines</h3>
            <p className="text-blue-700 mb-3">
              Our community is built on respect, empathy, and support. Please remember:
            </p>
            <ul className="text-blue-700 space-y-1 text-sm">
              <li>• Maintain confidentiality and respect privacy</li>
              <li>• Be kind and supportive to all members</li>
              <li>• No judgment or discrimination of any kind</li>
              <li>• Share resources and experiences constructively</li>
              <li>• Reach out for professional help when needed</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Support Groups */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <Users className="w-6 h-6 mr-3 text-green-600" />
          Peer Support Groups
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {supportGroups.map((group, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-800">{group.name}</h3>
                <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {group.members} members
                </span>
              </div>
              <p className="text-gray-600 mb-4">{group.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center text-sm text-gray-500">
                  <Calendar className="w-4 h-4 mr-2" />
                  {group.meetTime}
                </div>
                <div className="flex items-center text-sm text-green-600">
                  <MapPin className="w-4 h-4 mr-1" />
                  Online
                </div>
              </div>
              <button
                onClick={() => handleJoinGroup(index, group.name)}
                disabled={joinedGroups.has(index)}
                className={`w-full mt-4 py-2 rounded-lg font-medium transition-colors ${
                  joinedGroups.has(index)
                    ? 'bg-gray-400 text-white cursor-not-allowed'
                    : 'bg-green-600 text-white hover:bg-green-700'
                }`}
              >
                {joinedGroups.has(index) ? 'Joined ✓' : 'Join Group'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Campus Resources */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <Heart className="w-6 h-6 mr-3 text-red-600" />
          Campus Mental Health Resources
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {campusResources.map((resource, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-800">{resource.name}</h3>
                <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded">
                  {resource.type}
                </span>
              </div>
              <p className="text-gray-600 mb-4">{resource.description}</p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center text-gray-500">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  {resource.contact}
                </div>
                <div className="flex items-center text-gray-500">
                  <Calendar className="w-4 h-4 mr-2" />
                  {resource.availability}
                </div>
              </div>
              <button
                onClick={() => handleContactResource(index, resource.name)}
                className={`w-full mt-4 py-2 border rounded-lg font-medium transition-colors ${
                  contactedResources.has(index)
                    ? 'border-green-300 bg-green-50 text-green-700'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {contactedResources.has(index) ? 'Contact Info Saved ✓' : 'Get Contact Info'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Crisis Resources */}
      <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-xl mb-8">
        <div className="flex items-start">
          <Shield className="w-6 h-6 text-red-600 mt-1 mr-3 flex-shrink-0" />
          <div>
            <h3 className="text-lg font-semibold text-red-800 mb-2">Crisis Resources</h3>
            <p className="text-red-700 mb-4">
              If you or someone you know is in crisis, immediate help is available:
            </p>
            <div className="space-y-2 text-red-700">
              <div><strong>National Suicide Prevention Lifeline:</strong> 988</div>
              <div><strong>Crisis Text Line:</strong> Text HOME to 741741</div>
              <div><strong>Campus Emergency:</strong> Call Campus Security</div>
              <div><strong>Emergency Services:</strong> 911</div>
            </div>
          </div>
        </div>
      </div>

      {/* Community Stats */}
      <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-xl p-8 text-white text-center">
        <h2 className="text-2xl font-bold mb-4">Join Our Growing Community</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="text-3xl font-bold mb-2">2,847</div>
            <div className="text-green-100">Active Members</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">156</div>
            <div className="text-green-100">Support Groups</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">98%</div>
            <div className="text-green-100">Positive Feedback</div>
          </div>
        </div>
        <button className="mt-6 px-6 py-3 bg-white text-green-600 rounded-lg hover:bg-gray-100 font-medium transition-colors">
          Join Community
        </button>
      </div>
    </div>
  );
};

export default Community;
