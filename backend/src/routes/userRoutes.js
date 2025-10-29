import express from "express";
import { protectRoute } from "../middleware/authmiddleaware.js";
import {
  getrecommendations,
  getfriends,
  sendFriendRequest,
  acceptFriendRequest,
  getFriendRequests,
  getOutgoingFriend,
} from "../controllers/usercontroller.js";

const router = express.Router();

// ✅ Apply auth middleware to all routes
router.use(protectRoute);

// ✅ User recommendation and friendship routes
router.get("/", getrecommendations);
router.get("/friends", getfriends);
router.post("/friendrequest/:id", sendFriendRequest);
router.put("/friendrequest/:id/accept", acceptFriendRequest);
router.get("/friendrequest", getFriendRequests);
router.get("/outgoingfriendrequests", getOutgoingFriend);

export default router;
