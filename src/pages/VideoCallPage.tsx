import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { VideoCall } from '../components/videocall/VideoCall';

export const VideoCallPage: React.FC = () => {
  const { callId } = useParams<{ callId: string }>();
  const navigate = useNavigate();
  const [isCallActive, setIsCallActive] = useState(false);

  const handleCallEnd = () => {
    setIsCallActive(false);
    // Navigate back to previous page or dashboard
    navigate(-1); // Go back to previous page
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50 themed-text-primary flex flex-col">
      {/* Header */}
      <header className="p-4 border-b themed-border bg-gradient-to-r from-green-100 to-yellow-100">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={() => navigate(-1)}
              className="p-2 bg-gradient-to-r from-green-500 to-green-600 text-white"
            >
              <ArrowLeft size={20} />
            </Button>
            <div>
              <h1 className="text-xl font-semibold text-green-800">Video Call</h1>
              <p className="text-sm text-green-700">Call ID: {callId || 'N/A'}</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gradient-to-r from-green-500 to-green-600 rounded-full animate-pulse"></div>
            <span className="text-sm text-green-700">Active</span>
          </div>
        </div>
      </header>

      {/* Video Call Content */}
      <main className="flex-1 flex flex-col">
        <VideoCall
          callerName="You"
          calleeName={callId ? `Participant-${callId}` : 'Unknown'}
          onCallEnd={handleCallEnd}
        />
      </main>
    </div>
  );
};