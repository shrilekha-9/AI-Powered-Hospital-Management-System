import React, { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Mic, MicOff, Video, VideoOff, PhoneOff, Users, MessageSquare } from 'lucide-react';

const TelemedicineRoom = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    // Request webcam and microphone access
    const initWebRTC = async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        setStream(mediaStream);
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        console.error("Error accessing media devices.", err);
        alert("Failed to access webcam and microphone. Please ensure permissions are granted.");
      }
    };

    initWebRTC();

    // Cleanup on unmount
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleMute = () => {
    if (stream) {
      stream.getAudioTracks().forEach(track => {
        track.enabled = !track.enabled;
      });
      setIsMuted(!isMuted);
    }
  };

  const toggleVideo = () => {
    if (stream) {
      stream.getVideoTracks().forEach(track => {
        track.enabled = !track.enabled;
      });
      setIsVideoOff(!isVideoOff);
    }
  };

  const endCall = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
    navigate(-1); // Go back to previous page
  };

  return (
    <div className="h-screen bg-gray-900 flex flex-col">
      {/* Header */}
      <div className="bg-gray-800 p-4 flex justify-between items-center text-white">
        <div>
          <h2 className="text-xl font-bold">Virtual Consultation</h2>
          <p className="text-sm text-gray-400">Appointment ID: {id}</p>
        </div>
        <div className="flex gap-4">
          <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg flex items-center gap-2 transition">
            <Users className="w-4 h-4" /> Participants (1)
          </button>
          <button onClick={() => setIsChatOpen(!isChatOpen)} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg flex items-center gap-2 transition">
            <MessageSquare className="w-4 h-4" /> Chat
          </button>
        </div>
      </div>

      {/* Main Video Area */}
      <div className="flex-1 flex overflow-hidden relative">
        <div className={`flex-1 p-6 flex flex-col justify-center items-center transition-all ${isChatOpen ? 'mr-80' : ''}`}>
          
          {/* Main Remote Video (Simulated) */}
          <div className="w-full max-w-6xl aspect-video bg-gray-800 rounded-2xl overflow-hidden relative shadow-2xl border border-gray-700 flex items-center justify-center">
            <p className="text-gray-400 text-lg">Waiting for other participant to join...</p>
            
            {/* Picture-in-Picture Local Video */}
            <div className="absolute bottom-6 right-6 w-48 aspect-video bg-black rounded-xl overflow-hidden border-2 border-gray-600 shadow-lg z-10">
              <video 
                ref={localVideoRef} 
                autoPlay 
                playsInline 
                muted // Mute local video to prevent feedback loop
                className={`w-full h-full object-cover ${isVideoOff ? 'hidden' : ''}`}
              />
              {isVideoOff && (
                <div className="w-full h-full flex items-center justify-center bg-gray-800">
                  <VideoOff className="w-8 h-8 text-gray-500" />
                </div>
              )}
            </div>

            {/* Bottom Controls */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-gray-900/80 backdrop-blur px-6 py-3 rounded-full flex gap-4 z-10">
              <button 
                onClick={toggleMute}
                className={`p-4 rounded-full transition ${isMuted ? 'bg-red-500 hover:bg-red-600' : 'bg-gray-700 hover:bg-gray-600'}`}
              >
                {isMuted ? <MicOff className="w-6 h-6 text-white" /> : <Mic className="w-6 h-6 text-white" />}
              </button>
              
              <button 
                onClick={toggleVideo}
                className={`p-4 rounded-full transition ${isVideoOff ? 'bg-red-500 hover:bg-red-600' : 'bg-gray-700 hover:bg-gray-600'}`}
              >
                {isVideoOff ? <VideoOff className="w-6 h-6 text-white" /> : <Video className="w-6 h-6 text-white" />}
              </button>
              
              <button 
                onClick={endCall}
                className="p-4 rounded-full bg-red-600 hover:bg-red-700 transition px-8 flex gap-2 items-center text-white font-bold"
              >
                <PhoneOff className="w-6 h-6" /> End Call
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar Chat */}
        {isChatOpen && (
          <div className="w-80 bg-gray-800 border-l border-gray-700 flex flex-col absolute right-0 top-0 bottom-0 shadow-2xl">
            <div className="p-4 border-b border-gray-700 flex justify-between items-center text-white">
              <h3 className="font-bold">Meeting Chat</h3>
            </div>
            <div className="flex-1 p-4 overflow-y-auto">
              <p className="text-gray-400 text-sm text-center">Messages can only be seen by people in the call and are deleted when the call ends.</p>
            </div>
            <div className="p-4 border-t border-gray-700">
              <input type="text" placeholder="Send a message..." className="w-full bg-gray-700 text-white rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TelemedicineRoom;
