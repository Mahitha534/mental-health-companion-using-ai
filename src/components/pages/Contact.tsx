import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Send, Clock } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    urgency: 'normal'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      console.log('Contact form submitted:', formData);
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        urgency: 'normal'
      });
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Contact Us</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          We're here to help. Reach out to our support team for assistance, feedback, 
          or questions about MindCare AI.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 mb-12">
        {/* Contact Information */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Get in Touch</h2>
            <div className="space-y-4">
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-blue-600 mr-3" />
                <div>
                  <div className="font-medium text-gray-800">Email Support</div>
                  <div className="text-sm text-gray-600">support@mindcareai.com</div>
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-green-600 mr-3" />
                <div>
                  <div className="font-medium text-gray-800">Phone Support</div>
                  <div className="text-sm text-gray-600">1-800-MINDCARE</div>
                </div>
              </div>
              <div className="flex items-center">
                <MessageCircle className="w-5 h-5 text-purple-600 mr-3" />
                <div>
                  <div className="font-medium text-gray-800">Live Chat</div>
                  <div className="text-sm text-gray-600">Available 24/7 in-app</div>
                </div>
              </div>
              <div className="flex items-center">
                <MapPin className="w-5 h-5 text-red-600 mr-3" />
                <div>
                  <div className="font-medium text-gray-800">Office</div>
                  <div className="text-sm text-gray-600">San Francisco, CA</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-6 text-white">
            <h3 className="text-lg font-semibold mb-3">Need Immediate Help?</h3>
            <p className="text-sm mb-4 text-blue-100">
              If you're experiencing a mental health crisis, please reach out immediately:
            </p>
            <div className="space-y-2 text-sm">
              <div>Crisis Hotline: <strong>988</strong></div>
              <div>Emergency: <strong>911</strong></div>
              <div>Crisis Text: <strong>741741</strong></div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Send us a Message</h2>
            {submitSuccess && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center text-green-800">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  <span className="font-medium">Message sent successfully!</span>
                </div>
                <p className="text-green-700 text-sm mt-1">
                  We'll get back to you within 24 hours. If this is urgent, please use our crisis resources above.
                </p>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="urgency" className="block text-sm font-medium text-gray-700 mb-2">
                    Priority Level
                  </label>
                  <select
                    id="urgency"
                    name="urgency"
                    value={formData.urgency}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="low">Low - General inquiry</option>
                    <option value="normal">Normal - Standard support</option>
                    <option value="high">High - Urgent issue</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Please describe your question or concern in detail..."
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 font-medium transition-colors flex items-center justify-center"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white rounded-xl shadow-sm p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Frequently Asked Questions</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Is MindCare AI free to use?</h3>
            <p className="text-gray-600 mb-4">
              Yes, MindCare AI is completely free for all students. We believe mental health support 
              should be accessible to everyone.
            </p>

            <h3 className="text-lg font-semibold text-gray-800 mb-2">Is my data private and secure?</h3>
            <p className="text-gray-600 mb-4">
              Absolutely. We use enterprise-grade encryption and follow HIPAA guidelines to protect 
              your personal information and conversations.
            </p>

            <h3 className="text-lg font-semibold text-gray-800 mb-2">Can MindCare AI replace therapy?</h3>
            <p className="text-gray-600">
              No, MindCare AI is designed to complement professional mental health care, not replace it. 
              We encourage seeking professional help when needed.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">How accurate is the mood analysis?</h3>
            <p className="text-gray-600 mb-4">
              Our AI uses advanced sentiment analysis with high accuracy, but it's meant to provide 
              insights and support, not clinical diagnosis.
            </p>

            <h3 className="text-lg font-semibold text-gray-800 mb-2">What if I'm in crisis?</h3>
            <p className="text-gray-600 mb-4">
              If you're in immediate danger, please call 911. MindCare AI can detect crisis situations 
              and will provide immediate resources and emergency contacts.
            </p>

            <h3 className="text-lg font-semibold text-gray-800 mb-2">How do I get started?</h3>
            <p className="text-gray-600">
              Simply create an account and start chatting with your AI companion. The system will 
              learn about you over time to provide better support.
            </p>
          </div>
        </div>
      </div>

      {/* Response Time Info */}
      <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-xl">
        <div className="flex items-center">
          <Clock className="w-5 h-5 text-blue-600 mr-3" />
          <div>
            <h3 className="text-lg font-semibold text-blue-800">Response Times</h3>
            <p className="text-blue-700 text-sm mt-1">
              We typically respond within 24 hours for normal inquiries. High priority issues are handled within 4 hours. 
              For immediate crisis support, use the resources provided above.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;