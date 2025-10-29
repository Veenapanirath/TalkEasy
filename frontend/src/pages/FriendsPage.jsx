
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getUserFriends } from "../lib/api";
import NoFriendsFound from "../components/NoFriendsFound";

const FriendsPage = () => {
  const { data: friends = [], isLoading } = useQuery({
    queryKey: ["friends"],
    queryFn: getUserFriends,
  });

  return (
    <div className="min-h-screen bg-base-200 p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6">Your Chats</h2>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <span className="loading loading-spinner loading-lg" />
          </div>
        ) : friends.length === 0 ? (
          <NoFriendsFound />
        ) : (
          <div className="flex flex-col gap-4">
            {friends.map((friend) => (
              <div
                key={friend._id}
                className="flex items-center justify-between p-4 rounded-2xl bg-base-100 shadow-md hover:bg-base-300 transition-all duration-300"
              >
                {/* Left: Avatar + Name */}
                <div className="flex items-center gap-4">
                  <div className="avatar">
                    <div className="w-12 h-12 rounded-full">
                      <img src={friend.profilePic} alt={friend.fullName} />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{friend.fullName}</h3>
                    {friend.location && (
                      <p className="text-sm opacity-70">{friend.location}</p>
                    )}
                  </div>
                </div>

                {/* Right: Message Button */}
                <Link
                  to={`/chat/${friend._id}`}
                  className="btn btn-primary px-4 py-2 rounded-xl text-white"
                >
                  Message
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FriendsPage;
