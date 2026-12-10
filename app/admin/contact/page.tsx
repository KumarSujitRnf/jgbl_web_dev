'use client';

import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Mail, User, Building, Phone, MessageSquare, Calendar, Sparkles, Target, AlertCircle } from 'lucide-react';

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  companyName: string | null;
  phone: string | null;
  serviceInterest: string | null;
  message: string;
  status: string;
  createdAt: string;
  aiLeadScore: string | null;
  aiSuggestedService: string | null;
  aiPriority: string | null;
  aiInsights: string | null;
  aiAnalyzedAt: string | null;
}

export default function AdminContactPage() {
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubmission, setSelectedSubmission] = useState<ContactSubmission | null>(null);

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/admin/contact');
      const data = await response.json();
      setSubmissions(data?.submissions || []);
    } catch (error) {
      console.error('Error fetching submissions:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      await fetch('/api/admin/contact', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });
      fetchSubmissions();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Contact Submissions</h1>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-600">Loading submissions...</p>
        </div>
      ) : submissions.length === 0 ? (
        <div className="bg-white p-8 rounded-lg shadow text-center">
          <p className="text-gray-600">No contact submissions yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* List */}
          <div className="space-y-4">
            {submissions.map((submission) => (
              <div
                key={submission.id}
                onClick={() => setSelectedSubmission(submission)}
                className={`bg-white p-6 rounded-lg shadow cursor-pointer hover:shadow-lg transition-shadow ${
                  selectedSubmission?.id === submission.id ? 'ring-2 ring-blue-600' : ''
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                      <User className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{submission.name}</h3>
                      <p className="text-sm text-gray-600">{submission.email}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        submission.status === 'new'
                          ? 'bg-green-100 text-green-800'
                          : submission.status === 'read'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {submission.status}
                    </span>
                    {submission.aiLeadScore && (
                      <span
                        className={`px-2 py-1 text-xs font-semibold rounded-full flex items-center gap-1 ${
                          submission.aiLeadScore === 'hot'
                            ? 'bg-red-100 text-red-800'
                            : submission.aiLeadScore === 'warm'
                            ? 'bg-orange-100 text-orange-800'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        <Sparkles className="h-3 w-3" />
                        {submission.aiLeadScore}
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-sm text-gray-600 line-clamp-2">{submission.message}</p>
                <p className="text-xs text-gray-500 mt-2">
                  {format(new Date(submission.createdAt), 'MMM dd, yyyy HH:mm')}
                </p>
              </div>
            ))}
          </div>

          {/* Detail */}
          <div className="bg-white p-6 rounded-lg shadow">
            {selectedSubmission ? (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Submission Details
                </h2>

                <div className="space-y-4">
                  <div className="flex items-start">
                    <User className="h-5 w-5 text-gray-400 mr-3 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Name</p>
                      <p className="font-medium text-gray-900">
                        {selectedSubmission.name}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Mail className="h-5 w-5 text-gray-400 mr-3 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <a
                        href={`mailto:${selectedSubmission.email}`}
                        className="font-medium text-blue-600 hover:text-blue-700"
                      >
                        {selectedSubmission.email}
                      </a>
                    </div>
                  </div>

                  {selectedSubmission.companyName && (
                    <div className="flex items-start">
                      <Building className="h-5 w-5 text-gray-400 mr-3 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Company</p>
                        <p className="font-medium text-gray-900">
                          {selectedSubmission.companyName}
                        </p>
                      </div>
                    </div>
                  )}

                  {selectedSubmission.phone && (
                    <div className="flex items-start">
                      <Phone className="h-5 w-5 text-gray-400 mr-3 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Phone</p>
                        <a
                          href={`tel:${selectedSubmission.phone}`}
                          className="font-medium text-blue-600 hover:text-blue-700"
                        >
                          {selectedSubmission.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {selectedSubmission.serviceInterest && (
                    <div className="flex items-start">
                      <MessageSquare className="h-5 w-5 text-gray-400 mr-3 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Service Interest</p>
                        <p className="font-medium text-gray-900">
                          {selectedSubmission.serviceInterest}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-start">
                    <Calendar className="h-5 w-5 text-gray-400 mr-3 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Submitted</p>
                      <p className="font-medium text-gray-900">
                        {format(
                          new Date(selectedSubmission.createdAt),
                          'MMMM dd, yyyy HH:mm'
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-500 mb-2">Message</p>
                    <p className="text-gray-900 whitespace-pre-wrap">
                      {selectedSubmission.message}
                    </p>
                  </div>

                  {/* AI Analysis Section */}
                  {selectedSubmission.aiAnalyzedAt && (
                    <div className="pt-4 border-t border-gray-200">
                      <div className="flex items-center gap-2 mb-3">
                        <Sparkles className="h-5 w-5 text-purple-600" />
                        <p className="text-sm font-semibold text-gray-900">AI Lead Analysis</p>
                      </div>
                      
                      <div className="space-y-3 bg-purple-50 p-4 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Target className="h-4 w-4 text-gray-600" />
                            <span className="text-sm text-gray-600">Lead Score:</span>
                          </div>
                          <span
                            className={`px-3 py-1 text-xs font-semibold rounded-full ${
                              selectedSubmission.aiLeadScore === 'hot'
                                ? 'bg-red-100 text-red-800'
                                : selectedSubmission.aiLeadScore === 'warm'
                                ? 'bg-orange-100 text-orange-800'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {selectedSubmission.aiLeadScore?.toUpperCase()}
                          </span>
                        </div>

                        {selectedSubmission.aiPriority && (
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <AlertCircle className="h-4 w-4 text-gray-600" />
                              <span className="text-sm text-gray-600">Priority:</span>
                            </div>
                            <span
                              className={`px-3 py-1 text-xs font-semibold rounded-full ${
                                selectedSubmission.aiPriority === 'urgent'
                                  ? 'bg-red-100 text-red-800'
                                  : selectedSubmission.aiPriority === 'normal'
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-gray-100 text-gray-600'
                              }`}
                            >
                              {selectedSubmission.aiPriority?.toUpperCase()}
                            </span>
                          </div>
                        )}

                        {selectedSubmission.aiSuggestedService && (
                          <div>
                            <p className="text-sm text-gray-600 mb-1">Suggested Service:</p>
                            <p className="text-sm font-medium text-gray-900">
                              {selectedSubmission.aiSuggestedService}
                            </p>
                          </div>
                        )}

                        {selectedSubmission.aiInsights && (
                          <div>
                            <p className="text-sm text-gray-600 mb-1">Key Insights:</p>
                            <p className="text-sm text-gray-900">
                              {selectedSubmission.aiInsights}
                            </p>
                          </div>
                        )}

                        <p className="text-xs text-gray-500 mt-2">
                          Analyzed: {format(new Date(selectedSubmission.aiAnalyzedAt), 'MMM dd, yyyy HH:mm')}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-500 mb-3">Update Status</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => updateStatus(selectedSubmission.id, 'read')}
                        className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Mark as Read
                      </button>
                      <button
                        onClick={() =>
                          updateStatus(selectedSubmission.id, 'responded')
                        }
                        className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                      >
                        Mark as Responded
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                Select a submission to view details
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
