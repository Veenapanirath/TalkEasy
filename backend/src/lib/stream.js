import {StreamChat} from "stream-chat"
import "dotenv/config"
const apiKey=process.env.STREAM_API_KEY;
const apiSecret=process.env.STREAM_API_SECRET;
if(!apiKey||!apiSecret)
{
    console.log("Stream api key or secret is missing")
  
}
  const streamClient=StreamChat.getInstance(apiKey,apiSecret);
  export const upsertStreamuser = async (userData) => {
    try {
        await streamClient.upsertUsers([userData]); // pass array OR single object directly
        return userData;
    } catch (error) {
        console.error("Error creating stream user:", error);
    }
};

  export const generateStreamtoken=(userId)=>
  {
    try {
        //ensure userid is a string
        const userIdString=userId.toString();
        return streamClient.createToken(userIdString);
        // generate token using the user id

        
    } catch (error) {
        console.error("Error generating stream token:", error);
        
    }

  }
