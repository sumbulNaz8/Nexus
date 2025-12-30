import React, { useState, useRef, useEffect } from 'react';
import { Phone, PhoneOff, Video, VideoOff, Mic, MicOff, Monitor, Volume2 } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardBody } from '../../components/ui/Card';

interface VideoCallProps {
  callerName?: string;
  calleeName?: string;
  onCallEnd?: () => void;
}

export const VideoCall: React.FC<VideoCallProps> = ({
  callerName = 'You',
  calleeName = 'Participant',
  onCallEnd
}) => {
  const [callStatus, setCallStatus] = useState<'idle' | 'connecting' | 'in-call' | 'ended'>('idle');
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [callDuration, setCallDuration] = useState(0);

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Simulate video streams using mock data
  useEffect(() => {
    if (callStatus === 'in-call') {
      // Start call timer
      timerRef.current = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);

      // Simulate video stream setup
      if (localVideoRef.current) {
        // In a real app, this would be a MediaStream from getUserMedia
        // For demo purposes, we'll show a placeholder
        localVideoRef.current.src = isVideoEnabled
          ? 'https://placehold.co/640x480/1e40af/white?text=You'
          : 'https://placehold.co/640x480/374151/white?text=Camera+Off';
      }

      if (remoteVideoRef.current) {
        remoteVideoRef.current.src = 'https://placehold.co/640x480/1e40af/white?text=' + encodeURIComponent(calleeName);
      }
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [callStatus, isVideoEnabled, calleeName]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartCall = () => {
    setCallStatus('connecting');
    // Simulate connection delay
    setTimeout(() => {
      setCallStatus('in-call');
      setCallDuration(0);
    }, 1000);
  };

  const handleEndCall = () => {
    setCallStatus('ended');
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setCallDuration(0);
    if (onCallEnd) {
      onCallEnd();
    }
  };

  const toggleVideo = () => {
    setIsVideoEnabled(!isVideoEnabled);
    if (localVideoRef.current) {
      localVideoRef.current.src = !isVideoEnabled
        ? 'https://placehold.co/640x480/1e40af/white?text=You'
        : 'https://placehold.co/640x480/374151/white?text=Camera+Off';
    }
  };

  const toggleAudio = () => {
    setIsAudioEnabled(!isAudioEnabled);
  };

  const toggleScreenShare = () => {
    setIsScreenSharing(!isScreenSharing);
    // In a real app, this would use navigator.mediaDevices.getDisplayMedia
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-[#0F4C3A] to-[#1E6F5C] themed-text-primary">
      {/* Video containers */}
      <div className="flex-1 flex flex-col md:flex-row p-4 gap-4">
        {/* Remote video */}
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="relative w-full h-full max-w-2xl aspect-video bg-white rounded-xl overflow-hidden border border-gray-200 shadow-soft">
            <video
              ref={remoteVideoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              {calleeName}
            </div>
            {!isAudioEnabled && (
              <div className="absolute top-4 left-4 bg-red-500 text-white p-2 rounded-full">
                <MicOff size={16} />
              </div>
            )}
          </div>
        </div>

        {/* Local video preview */}
        <div className="w-full md:w-64 h-48 md:h-auto flex-shrink-0">
          <div className="relative w-full h-full bg-white rounded-xl overflow-hidden border border-gray-200 shadow-soft">
            <video
              ref={localVideoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-2 left-2 bg-amber-500 text-white px-2 py-1 rounded text-xs font-medium">
              {callerName} (You)
            </div>
            {!isVideoEnabled && (
              <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
                <div className="text-center">
                  <VideoOff size={24} className="mx-auto mb-2 text-[#2F8F6B]" />
                  <span className="text-sm text-[#2F8F6B]">Camera Off</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Call controls */}
      <div className="p-4 flex flex-col items-center">
        {/* Call duration */}
        {callStatus === 'in-call' && (
          <div className="mb-4 text-xl font-semibold bg-amber-500 text-white px-4 py-2 rounded-full">
            {formatTime(callDuration)}
          </div>
        )}

        {/* Control buttons */}
        <div className="flex items-center justify-center space-x-4">
          <Button
            variant={isAudioEnabled ? 'primary' : 'outline'}
            size="lg"
            onClick={toggleAudio}
            className="rounded-full p-4"
          >
            {isAudioEnabled ? <Mic size={20} /> : <MicOff size={20} />}
          </Button>

          <Button
            variant={isVideoEnabled ? 'primary' : 'outline'}
            size="lg"
            onClick={toggleVideo}
            className="rounded-full p-4"
          >
            {isVideoEnabled ? <Video size={20} /> : <VideoOff size={20} />}
          </Button>

          {callStatus === 'idle' || callStatus === 'ended' ? (
            <Button
              variant="primary"
              size="lg"
              onClick={handleStartCall}
              className="rounded-full p-4"
            >
              <Phone size={20} />
            </Button>
          ) : (
            <Button
              variant="error"
              size="lg"
              onClick={handleEndCall}
              className="rounded-full p-4 animate-pulse"
            >
              <PhoneOff size={20} />
            </Button>
          )}

          <Button
            variant={isScreenSharing ? 'primary' : 'outline'}
            size="lg"
            onClick={toggleScreenShare}
            className="rounded-full p-4"
          >
            <Monitor size={20} />
          </Button>
        </div>

        {/* Status indicator */}
        <div className="mt-4 text-center">
          {callStatus === 'idle' && (
            <p className="text-[#2E2E2E]">Waiting to start call...</p>
          )}
          {callStatus === 'connecting' && (
            <p className="text-amber-600 flex items-center justify-center">
              <span className="animate-pulse">Connecting...</span>
            </p>
          )}
          {callStatus === 'in-call' && (
            <p className="text-green-600">In call with {calleeName}</p>
          )}
          {callStatus === 'ended' && (
            <p className="text-[#5A5A5A]">Call ended</p>
          )}
        </div>
      </div>
    </div>
  );
};