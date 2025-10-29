
import { useEffect, useState } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import useAuthUser from "../Hooks/useAuthUser";
import { useQuery } from "@tanstack/react-query";
import { getStreamToken } from "../lib/api";
import {
  StreamVideo,
  StreamVideoClient,
  StreamCall,
  StreamTheme,
  CallControls,
  ParticipantView,
  useCallStateHooks,
} from "@stream-io/video-react-sdk";
import "@stream-io/video-react-sdk/dist/css/styles.css";
import toast from "react-hot-toast";
import PageLoader from "../components/PageLoader";
import { ArrowLeftIcon } from "lucide-react";

const STREAM_API_KEY = import.meta.env.VITE_STREAM_API_KEY;

const CallPage = () => {
  const { id: callId } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const targetUserId = searchParams.get("target");

  const [client, setClient] = useState(null);
  const [call, setCall] = useState(null);
  const [isConnecting, setIsConnecting] = useState(true);

  const { authUser, isLoading } = useAuthUser();

  const { data: tokenData } = useQuery({
    queryKey: ["streamToken"],
    queryFn: getStreamToken,
    enabled: !!authUser,
  });

  // ✅ Fallback to reconstruct ?target if missing
  useEffect(() => {
    if (!targetUserId && callId && authUser) {
      const ids = callId.split("-");
      const otherId = ids.find((id) => id !== authUser._id);
      if (otherId) {
        navigate(`/call/${callId}?target=${otherId}`, { replace: true });
      }
    }
  }, [targetUserId, callId, authUser, navigate]);

  useEffect(() => {
    const initCall = async () => {
      if (!tokenData?.token || !authUser || !callId) return;

      try {
        const user = {
          id: authUser._id,
          name: authUser.fullName,
          image: authUser.profilePic,
        };

        const videoClient = new StreamVideoClient({
          apiKey: STREAM_API_KEY,
          user,
          token: tokenData.token,
        });

        const callInstance = videoClient.call("default", callId);
        await callInstance.join({ create: true });

        setClient(videoClient);
        setCall(callInstance);
      } catch (error) {
        console.error("Error joining call:", error);
        toast.error("Could not join the call. Please try again.");
      } finally {
        setIsConnecting(false);
      }
    };

    initCall();

    return () => {
      if (call) call.leave();
      if (client) client.disconnectUser();
    };
  }, [tokenData, authUser, callId]);

  if (isLoading || isConnecting) return <PageLoader />;
  if (!client || !call) return <div>Could not connect to call</div>;

  return (
    <StreamVideo client={client}>
      <StreamCall call={call}>
        <CallUI targetUserId={targetUserId} />
      </StreamCall>
    </StreamVideo>
  );
};

const CallUI = ({ targetUserId }) => {
  const navigate = useNavigate();
  const { useLocalParticipant, useRemoteParticipants } = useCallStateHooks();
  const localParticipant = useLocalParticipant();
  const remoteParticipants = useRemoteParticipants();

  return (
    <StreamTheme>
      <div className="relative flex flex-col bg-black text-white overflow-hidden min-h-[calc(100vh-4rem)] pt-4">
        {/* 🔙 Back Button */}
        <button
          onClick={() =>
            targetUserId ? navigate(`/chat/${targetUserId}`) : navigate("/friends")
          }
          className="absolute top-4 left-4 btn btn-circle btn-sm z-50"
        >
          <ArrowLeftIcon className="w-5 h-5" />
        </button>

        {/* Main Video Area */}
        <div className="flex-1 flex items-center justify-center bg-black relative overflow-hidden">
          {remoteParticipants.length > 0 ? (
            <ParticipantView
              participant={remoteParticipants[0]}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-gray-400 text-lg">
              Waiting for the other participant to join...
            </div>
          )}

          {/* Local preview */}
          {localParticipant && (
            <div className="absolute bottom-24 right-6 w-60 h-44 rounded-xl overflow-hidden border border-gray-700 shadow-xl">
              <ParticipantView
                participant={localParticipant}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>

        {/* Call Controls */}
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-20">
          <div className="bg-black/70 backdrop-blur-md rounded-full px-8 py-4 shadow-lg border border-gray-700">
            <CallControls size="lg" />
          </div>
        </div>
      </div>
    </StreamTheme>
  );
};

export default CallPage;
