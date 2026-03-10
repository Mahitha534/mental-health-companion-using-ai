import React from 'react';
import { useState } from 'react';
import { 
  BookOpen, 
  ExternalLink, 
  Phone, 
  MessageCircle, 
  Heart, 
  Brain,
  Users,
  AlertTriangle,
  Clock,
  Download,
  CheckCircle
} from 'lucide-react';

const Resources = () => {
  const [downloadedItems, setDownloadedItems] = useState<Set<number>>(new Set());
  const [openResources, setOpenResources] = useState<Set<number>>(new Set());

  const handleDownload = (index: number, title: string) => {
    // Simulate download
    setDownloadedItems(prev => new Set([...prev, index]));
    
    // Create a simple text file for demonstration
    const content = `${title}\n\nThis is a sample resource document for ${title}.\n\nFor demonstration purposes, this would contain the actual resource content.`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const toggleResource = (index: number) => {
    setOpenResources(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };
  const crisisResources = [
    {
      name: 'National Suicide Prevention Lifeline',
      contact: '988',
      description: '24/7 free and confidential emotional support',
      type: 'phone'
    },
    {
      name: 'Crisis Text Line',
      contact: 'Text HOME to 741741',
      description: 'Free 24/7 support via text message',
      type: 'text'
    },
    {
      name: 'SAMHSA National Helpline',
      contact: '1-800-662-4357',
      description: 'Treatment referral and information service',
      type: 'phone'
    }
  ];

  const mentalHealthResources = [
    {
      title: 'Understanding Anxiety',
      description: 'Comprehensive guide to recognizing and managing anxiety symptoms',
      type: 'Article',
      icon: Brain,
      color: 'text-blue-600'
    },
    {
      title: 'Depression in College Students',
      description: 'Recognizing signs and finding help for depression during college',
      type: 'Guide',
      icon: Heart,
      color: 'text-red-600'
    },
    {
      title: 'Stress Management Techniques',
      description: 'Evidence-based strategies for managing academic and social stress',
      type: 'Video',
      icon: Users,
      color: 'text-green-600'
    },
    {
      title: 'Sleep and Mental Health',
      description: 'The connection between sleep quality and mental wellness',
      type: 'Article',
      icon: Clock,
      color: 'text-purple-600'
    },
    {
      title: 'Building Healthy Relationships',
      description: 'Guide to maintaining positive relationships during college',
      type: 'Guide',
      icon: Users,
      color: 'text-orange-600'
    },
    {
      title: 'Mindfulness for Students',
      description: 'Introduction to mindfulness practices for busy students',
      type: 'Video',
      icon: Brain,
      color: 'text-teal-600'
    }
  ];

  const selfHelpTools = [
    {
      title: 'Mood Tracking Journal',
      description: 'Printable daily mood tracking sheets',
      format: 'PDF Download'
    },
    {
      title: 'Anxiety Coping Strategies',
      description: 'Quick reference card for anxiety management',
      format: 'PDF Download'
    },
    {
      title: 'Study Break Activities',
      description: 'List of healthy study break ideas',
      format: 'PDF Download'
    },
    {
      title: 'Emergency Contact Template',
      description: 'Template for organizing important mental health contacts',
      format: 'PDF Download'
    }
  ];

  const externalResources = [
    {
      name: 'National Alliance on Mental Illness (NAMI)',
      url: 'https://nami.org',
      description: 'Education, support and advocacy for mental health'
    },
    {
      name: 'Mental Health America',
      url: 'https://mhanational.org',
      description: 'Mental health screening tools and resources'
    },
    {
      name: 'JED Campus',
      url: 'https://jedcampus.org',
      description: 'College mental health and suicide prevention resources'
    },
    {
      name: 'Active Minds',
      url: 'https://activeminds.org',
      description: 'Student mental health advocacy and education'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Mental Health Resources</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Access comprehensive mental health resources, crisis support, and educational materials 
          to support your wellness journey.
        </p>
      </div>

      {/* Crisis Resources - Priority Section */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8">
        <div className="flex items-center mb-4">
          <AlertTriangle className="w-6 h-6 text-red-600 mr-3" />
          <h2 className="text-2xl font-bold text-red-800">Crisis Support - Available 24/7</h2>
        </div>
        <p className="text-red-700 mb-6">
          If you're experiencing a mental health crisis or having thoughts of self-harm, 
          immediate help is available. Don't wait - reach out now.
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          {crisisResources.map((resource, index) => (
            <div key={index} className="bg-white p-4 rounded-lg border border-red-200">
              <div className="flex items-center mb-2">
                {resource.type === 'phone' ? (
                  <Phone className="w-5 h-5 text-red-600 mr-2" />
                ) : (
                  <MessageCircle className="w-5 h-5 text-red-600 mr-2" />
                )}
                <h3 className="font-semibold text-red-800">{resource.name}</h3>
              </div>
              <div className="text-lg font-bold text-red-900 mb-1">{resource.contact}</div>
              <p className="text-sm text-red-700">{resource.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Educational Resources */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <BookOpen className="w-6 h-6 mr-3 text-blue-600" />
          Educational Resources
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mentalHealthResources.map((resource, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
                  <resource.icon className={`w-5 h-5 ${resource.color}`} />
                </div>
                <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {resource.type}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{resource.title}</h3>
              <p className="text-gray-600 mb-4">{resource.description}</p>
              <button 
                onClick={() => toggleResource(index)}
                className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
              >
                {openResources.has(index) ? 'Show Less' : 'Read More'}
              </button>
              {openResources.has(index) && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">Resource Content:</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    This comprehensive guide covers the fundamentals of {resource.title.toLowerCase()}. 
                    It includes practical strategies, evidence-based techniques, and real-world examples 
                    that students can apply in their daily lives. The content is designed to be accessible 
                    and actionable, providing step-by-step guidance for better mental health management.
                  </p>
                  <div className="mt-3 p-3 bg-blue-50 rounded border-l-4 border-blue-400">
                    <p className="text-blue-800 text-sm">
                      <strong>Key Takeaways:</strong> Understanding symptoms, developing coping strategies, 
                      knowing when to seek help, and building long-term resilience.
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Self-Help Tools */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <Download className="w-6 h-6 mr-3 text-green-600" />
          Self-Help Tools
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {selfHelpTools.map((tool, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-1">{tool.title}</h3>
                <p className="text-gray-600 text-sm mb-2">{tool.description}</p>
                <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded">
                  {tool.format}
                </span>
                onClick={() => handleDownload(index, tool.title)}
                disabled={downloadedItems.has(index)}
              </div>
              <button className="ml-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition-colors flex items-center">
                {downloadedItems.has(index) ? (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Downloaded
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* External Resources */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <ExternalLink className="w-6 h-6 mr-3 text-purple-600" />
          External Resources
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {externalResources.map((resource, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-800">{resource.name}</h3>
                <ExternalLink className="w-5 h-5 text-gray-400" />
              </div>
              <p className="text-gray-600 mb-4">{resource.description}</p>
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium transition-colors"
              >
                Visit Website
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Professional Help Section */}
      <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-xl">
        <h2 className="text-xl font-semibold text-blue-800 mb-3">When to Seek Professional Help</h2>
        <p className="text-blue-700 mb-4">
          Consider reaching out to a mental health professional if you experience:
        </p>
        <ul className="text-blue-700 space-y-1 text-sm mb-4">
          <li>• Persistent feelings of sadness or hopelessness</li>
          <li>• Difficulty functioning in daily activities</li>
          <li>• Changes in sleep or appetite patterns</li>
          <li>• Increased substance use as coping mechanism</li>
          <li>• Thoughts of self-harm or suicide</li>
          <li>• Difficulty managing stress or emotions</li>
        </ul>
        <p className="text-blue-700 text-sm font-medium">
          Remember: Seeking help is a sign of strength, not weakness. Mental health professionals 
          are trained to provide the support you need.
        </p>
      </div>
    </div>
  );
};

export default Resources;