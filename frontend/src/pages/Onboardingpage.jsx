
import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { completeonboarding } from '../lib/api';
import useAuthUser from '../Hooks/useAuthUser';
import { toast } from 'react-hot-toast';
import { CameraIcon, RefreshCwIcon,ShipWheelIcon } from 'lucide-react';
import { LANGUAGES } from '../constants';


const OnboardingPage = () => {
  const { authUser } = useAuthUser();
  const queryClient = useQueryClient();

  const [formState, setFormState] = useState({
    fullName: authUser?.fullName || '',
    bio: authUser?.bio || '',
    nativelanguage: authUser?.nativelanguage || '',
    learningLanguage: authUser?.learningLanguage || '',
    location: authUser?.location || '',
    profilePic: authUser?.profilePic || '',
  });

  const { mutate: onboardingMutation, isPending } = useMutation({
    mutationFn: completeonboarding,
    onSuccess: () => {
      toast.success('Onboarding successful!');
      queryClient.invalidateQueries({ queryKey: ['authUser'] });
    },
    onError: (error) => {
      toast.error(error.response.data.message);
    },
  });

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onboardingMutation(formState);
  };

  const generateAvatar = async () => {
     const idx=Math.floor(Math.random() * 100) + 1;
     const randomAvatar = `https://avatar.iran.liara.run/public/${idx}.png`;
     setFormState({...formState, profilePic: randomAvatar });
     toast.success('Avatar generated successfully!');
  };

  return (
    <div className="min-h-screen bg-base-100 flex items-center justify-center p-2">
      {/* Smaller card width → balanced layout */}
      <div className="card bg-base-200 w-full max-w-md shadow-lg rounded-xl">
        <div className="card-body p-4 sm:p-6">
          <h2 className="text-lg text-center mb-4 font-semibold">
            Complete your onboarding
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Profile picture */}
            <div className="flex flex-col items-center justify-center space-y-3">
              <div className="size-24 rounded-full overflow-hidden bg-base-300 flex items-center justify-center">
                {formState.profilePic ? (
                  <img
                    src={formState.profilePic}
                    alt="Profile Pic"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <CameraIcon className="text-3xl text-primary opacity-50" />
                )}
              </div>

              <button
                type="button"
                onClick={generateAvatar}
                className="btn btn-accent btn-outline btn-xs gap-1"
              >
                <RefreshCwIcon className="w-3 h-3" />
                Generate Avatar
              </button>
            </div>

            {/* Input Fields */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-md">Full Name</span>
              </label>
              <input
                type="text"
                name="fullName"
                value={formState.fullName}
                onChange={handleChange}
                className="input input-bordered input-sm w-full"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text text-md">Bio</span>
              </label>
              <textarea
                name="bio"
                value={formState.bio}
                onChange={handleChange}
                className="textarea textarea-bordered textarea-sm w-full"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* ✅ Fixed native language dropdown */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text text-sm">Native Language</span>
                </label>
                <select
                  name="nativelanguage"
                  value={formState.nativelanguage}
                  onChange={handleChange}
                  className="select select-bordered select-sm w-full"
                >
                  <option value="">Select Native Language</option>
                  {LANGUAGES.map((language) => (
                    <option key={`native-${language}`} value={language}>
                      {language}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text text-sm">Learning Language</span>
                </label>
                <select
                  name="learningLanguage"
                  value={formState.learningLanguage}
                  onChange={handleChange}
                  className="select select-bordered select-sm w-full"
                >
                  <option value="">Select Learning Language</option>
                  {LANGUAGES.map((language) => (
                    <option key={`learning-${language}`} value={language}>
                      {language}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text text-sm">Location</span>
              </label>
              <input
                type="text"
                name="location"
                value={formState.location}
                onChange={handleChange}
                className="input input-bordered input-sm w-full"
              />
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="btn btn-primary btn-sm w-full mt-2"
            >
              {isPending ?
            <ShipWheelIcon className='animate-spin size-5 mr-2'>Onboarding...</ShipWheelIcon> :
             <ShipWheelIcon className=' size-5 mr-2'>Complete Onboarding</ShipWheelIcon>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;
