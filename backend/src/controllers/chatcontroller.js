
import { generateStreamtoken } from "../lib/stream.js";
export async function streamToken(req, res) {
    try {
        const token = await generateStreamtoken(req.user._id);
        res.status(200).json({ token });
        
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error in streamToken" });
        
    }
}