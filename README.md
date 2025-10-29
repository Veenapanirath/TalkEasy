TALKEASY - Real-time Language Exchange Chat App

TalkEasy is a full-stack web application designed to connect language learners for real-time chat and video calling practice. Built with a modern tech stack, it provides features like user authentication, friend management, real-time messaging, and video calls to facilitate language exchange.


## Deployment

🚀 Live Application: https://talkeasy-1iio.onrender.com




## Key Features
* Authentication: Secure JWT-based signup and login flows.
* Onboarding: A guided process for new users to set up their profile details, including native and learning languages, bio, and location.
* User Recommendations: Suggests potential language exchange partners based on user profiles (excluding current friends).
* Friend System: Allows users to send, receive, and accept friend requests to build their network. Users can view their current friends/chats.
* Real-Time Chat: Integrated chat functionality powered by Stream Chat SDK for instant messaging between friends.
* Video Calling: Real-time video call feature using Stream Video SDK, allowing users to practice speaking face-to-face.
* Notifications: Users receive notifications for incoming friend requests and accepted requests.
* Theme Customization: Offers multiple UI themes for personalization.
* Protected Routes: Ensures only authenticated and onboarded users can access relevant pages.
* Responsive Design: Styled with Tailwind CSS and DaisyUI for a consistent experience across devices.

## Tech Stack

Backend:
* Framework: Node.js, Express
* Database: MongoDB with Mongoose ODM
* Authentication: bcrypt (for password hashing), JSON Web Tokens (JWT)
* Real-time Services: Stream (Chat & Video SDKs)
* Middleware: CORS, Cookie Parser
* Environment Variables: dotenv

Frontend:
* Framework/Library: React
* Build Tool: Vite
* Routing: React Router DOM
* State Management/Caching: TanStack Query (React Query), Zustand (for theme)
* Styling: Tailwind CSS, DaisyUI
* Real-time Services: Stream Chat React SDK, Stream Video React SDK
* **API Client:** Axios
* **UI Components:** Lucide React (Icons), React Hot Toast (Notifications)

**Development & Deployment:**
* **Development Server:** Nodemon (Backend)
* **Linting:** ESLint
