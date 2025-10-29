import FriendRequest from "../models/FriendRequest.js";
import User from "../models/User.js";

// ✅ Get recommendations
export async function getrecommendations(req, res) {
  try {
    const currentUserId = req.user.id;
    const currentUser = req.user;

    const recommendations = await User.find({
      $and: [
        { _id: { $ne: currentUserId } }, // exclude current user
        { _id: { $nin: currentUser.friends || [] } }, // exclude existing friends
        { isOnboarded: true }, // only onboarded users
      ],
    });

    res.status(200).json(recommendations);
  } catch (error) {
    console.error("Error in getRecommendations:", error);
    res.status(500).json({ message: "Server error", error });
  }
}

// ✅ Get friends
export async function getfriends(req, res) {
  try {
    const currentUser = await User.findById(req.user.id)
      .select("friends")
      .populate("friends", "fullName profilePic nativelanguage learningLanguage");

    res.status(200).json(currentUser.friends);
  } catch (error) {
    console.error("Error in getFriends:", error);
    res.status(500).json({ message: "Server error", error });
  }
}

// ✅ Send Friend Request
export async function sendFriendRequest(req, res) {
  try {
    const myId = req.user.id;
    const { id: recipientId } = req.params;

    if (myId === recipientId) {
      return res
        .status(400)
        .json({ message: "You can't send a friend request to yourself" });
    }

    const recipient = await User.findById(recipientId);
    if (!recipient) {
      return res.status(404).json({ message: "Recipient not found" });
    }

    if (recipient.friends.includes(myId)) {
      return res
        .status(400)
        .json({ message: "You are already friends with this user" });
    }

    const existingRequest = await FriendRequest.findOne({
      $or: [
        { sender: myId, recipient: recipientId },
        { sender: recipientId, recipient: myId },
      ],
    });

    if (existingRequest) {
      return res.status(400).json({ message: "Friend request already exists" });
    }

    const friendRequest = await FriendRequest.create({
      sender: myId,
      recipient: recipientId,
    });

    res.status(201).json(friendRequest);
  } catch (error) {
    console.error("Error in sendFriendRequest:", error);
    res.status(500).json({ message: "Server error", error });
  }
}

// ✅ Accept Friend Request
export async function acceptFriendRequest(req, res) {
  try {
    const { id: requestId } = req.params;
    const friendRequest = await FriendRequest.findById(requestId);

    if (!friendRequest) {
      return res.status(404).json({ message: "Friend request not found" });
    }

    // Only recipient can accept
    if (friendRequest.recipient.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ message: "You are not authorized to accept this friend request" });
    }

    friendRequest.status = "accepted";
    await friendRequest.save();

    await User.findByIdAndUpdate(friendRequest.sender, {
      $addToSet: { friends: friendRequest.recipient },
    });

    await User.findByIdAndUpdate(friendRequest.recipient, {
      $addToSet: { friends: friendRequest.sender },
    });

    res.status(200).json({ message: "Friend request accepted" });
  } catch (error) {
    console.error("Error in acceptFriendRequest:", error);
    res.status(500).json({ message: "Server error", error });
  }
}

// ✅ Get Friend Requests (incoming, sent, accepted)
export async function getFriendRequests(req, res) {
  try {
    const incomingRequests = await FriendRequest.find({
      recipient: req.user.id,
      status: "pending",
    }).populate("sender", "fullName profilePic nativelanguage learningLanguage");

    const sentRequests = await FriendRequest.find({
      sender: req.user.id,
      status: "pending",
    }).populate("recipient", "fullName profilePic");

    const acceptedRequests = await FriendRequest.find({
      $or: [
        { sender: req.user.id, status: "accepted" },
        { recipient: req.user.id, status: "accepted" },
      ],
    });

    res.status(200).json({
      incoming: incomingRequests,
      sent: sentRequests,
      accepted: acceptedRequests,
    });
  } catch (error) {
    console.error("Error in getFriendRequests:", error);
    res.status(500).json({ message: "Server error", error });
  }
}

// ✅ Get Outgoing (Pending) Friend Requests
export async function getOutgoingFriend(req, res) {
  try {
    const outgoingFriendRequests = await FriendRequest.find({
      sender: req.user.id,
      status: "pending", // ✅ fixed filter syntax
    }).populate("recipient", "fullName profilePic nativelanguage learningLanguage");

    res.status(200).json(outgoingFriendRequests);
  } catch (error) {
    console.error("Error in getOutgoingFriend:", error);
    res.status(500).json({ message: "Server error", error });
  }
}
