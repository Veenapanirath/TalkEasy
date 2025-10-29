
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useAuthUser from "../Hooks/useAuthUser";
import { useQuery } from "@tanstack/react-query";
import { getStreamToken } from "../lib/api";
import { StreamChat } from "stream-chat";
import toast from "react-hot-toast";
import ChatLoader from "../components/ChatLoader";
import {
  Chat,
  Channel,
  Window,
  ChannelHeader,
  MessageList,
  MessageInput,
  Thread,
} from "stream-chat-react";

import "stream-chat-react/dist/css/v2/index.css";
import CallButton from "../components/CallButton";

const STREAM_API_KEY = import.meta.env.VITE_STREAM_API_KEY;

const Chatpage = () => {
  const { id: targetuserid } = useParams();
  const navigate = useNavigate();
  const [chatClient, setChatClient] = useState(null);
  const [channel, setChannel] = useState(null);
  const [loading, setLoading] = useState(true);
  const { authUser } = useAuthUser();

  const { data: tokendata } = useQuery({
    queryKey: ["streamToken"],
    queryFn: getStreamToken,
    enabled: !!authUser,
  });

  useEffect(() => {
    const initChat = async () => {
      if (!tokendata?.token || !authUser || !targetuserid) return;

      try {
        const client = StreamChat.getInstance(STREAM_API_KEY);

        await client.connectUser(
          {
            id: authUser._id,
            name: authUser.fullName,
            image: authUser.profilePic,
          },
          tokendata.token
        );

        const channelId = [authUser._id, targetuserid].sort().join("-");
        const currChannel = client.channel("messaging", channelId, {
          members: [authUser._id, targetuserid],
        });

        await currChannel.watch();
        setChatClient(client);
        setChannel(currChannel);
      } catch (error) {
        console.error("Error initializing chat:", error);
        toast.error("Could not connect to chat");
      } finally {
        setLoading(false);
      }
    };

    initChat();

    return () => {
      if (chatClient) chatClient.disconnectUser();
    };
  }, [tokendata, authUser, targetuserid]);

  // ✅ Safe video call handler with fallback navigation
  const handleVideoCall = async () => {
    if (!channel) return;

    try {
      const callId = [authUser._id, targetuserid].sort().join("-");
      const callUrl = `${window.location.origin}/call/${callId}?target=${targetuserid}`;

      // Send message link for other user
      await channel.sendMessage({
        text: `📞 I’ve started a video call. Join me here: ${callUrl}`,
      });

      // Navigate user to call
      navigate(`/call/${callId}?target=${targetuserid}`);
      toast.success("Starting video call...");
    } catch (error) {
      console.error("Error starting video call:", error);
      toast.error("Failed to start video call.");
    }
  };

  if (loading || !chatClient || !channel) return <ChatLoader />;

  return (
    <div className="h-[93vh]">
      <Chat client={chatClient}>
        <Channel channel={channel}>
          <div className="w-full relative">
            <CallButton handleVideoCall={handleVideoCall} />
            <Window>
              <ChannelHeader />
              <MessageList />
              <MessageInput />
            </Window>
          </div>
          <Thread />
        </Channel>
      </Chat>
    </div>
  );
};

export default Chatpage;
