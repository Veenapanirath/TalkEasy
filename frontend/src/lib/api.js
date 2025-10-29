import { axiosInstance } from '../lib/axios.js';

// ✅ Auth & onboarding
export const signUp = async (signupData) => {
  const response = await axiosInstance.post('/auth/signup', signupData);
  console.log('Signup successful:', response.data);
  return response.data;
};

export const login = async (loginData) => {
  const response = await axiosInstance.post('/auth/login', loginData);
  console.log('Login successful:', response.data);
  return response.data;
};

export const getAuthUser = async () => {
  try {
    const response = await axiosInstance.get('/auth/protected');
    return response.data;
  } catch (error) {
    console.log('Error in getAuthUser', error);
    return null;
  }
};

export const completeonboarding = async (userData) => {
  const response = await axiosInstance.post('/auth/onboarding', userData);
  console.log('Onboarding completed successfully:', response.data);
  return response.data;
};

export const logout = async () => {
  const response = await axiosInstance.post('/auth/logout');
  console.log('Logout successful');
  return response.data;
};

// ✅ Friends & Recommendations
export const getUserFriends = async () => {
  const response = await axiosInstance.get('/users/friends'); // ✅ GET, not POST
  console.log('Friends are', response.data);
  return response.data;
};

export const getRecomendedUsers = async () => {
  const response = await axiosInstance.get('/users'); // ✅ GET, not POST
  console.log('Recommended Friends are', response.data);
  return response.data;
};

export const getOutgoingUsers = async () => {
  const response = await axiosInstance.get('/users/outgoingfriendrequests'); // ✅ fixed path
  console.log('Outgoing users are', response.data);
  return response.data;
};

export const sendFriendRequest = async (userId) => {
  const response = await axiosInstance.post(`/users/friendrequest/${userId}`); // ✅ same as backend
  console.log('Friend Request sent', response.data);
  return response.data;
};
export const getFriendRequest = async () => {
  const response = await axiosInstance.get('/users/friendrequest');
  console.log('Friend Request', response.data);
  return response.data;
};
export const acceptFriendRequest = async (requestId) => {
  const response = await axiosInstance.put(`/users/friendrequest/${requestId}/accept`);
  console.log('Accepted friends are', response.data);
  return response.data;
};
export const getStreamToken = async () => {
  const response = await axiosInstance.get('chat/token');
  console.log('Stream token is ', response.data);
  return response.data;
};
