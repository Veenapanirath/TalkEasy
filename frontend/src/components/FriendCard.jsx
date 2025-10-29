
import { Link } from "react-router-dom";
import { LANGUAGE_TO_FLAG } from "../constants";

const FriendCard = ({ friend }) => {
  return (
    <div className="card bg-base-200 hover:bg-base-300 transition-all rounded-2xl shadow-sm">
      <div className="card-body p-5 flex flex-col justify-between h-full">
        {/* USER INFO */}
        <div className="flex items-center gap-4 mb-4">
          <div className="avatar">
            <div className="w-14 h-14 rounded-full overflow-hidden border border-base-300">
              <img src={friend.profilePic} alt={friend.fullName} />
            </div>
          </div>
          <h3 className="font-semibold text-lg truncate">{friend.fullName}</h3>
        </div>

        {/* LANGUAGE TAGS */}
        <div className="flex flex-wrap gap-2 mb-4">
          {friend.nativelanguage && (
            <span className="badge badge-success text-xs flex items-center gap-1 px-2 py-1">
              {getLanguageFlag(friend.nativelanguage)}
              Native: {capitalize(friend.nativelanguage)}
            </span>
          )}
          {friend.learningLanguage && (
            <span className="badge badge-info text-xs flex items-center gap-1 px-2 py-1">
              {getLanguageFlag(friend.learningLanguage)}
              Learning: {capitalize(friend.learningLanguage)}
            </span>
          )}
        </div>

        {/* MESSAGE BUTTON */}
        <Link
          to={`/chat/${friend._id}`}
          className="btn btn-outline w-full rounded-xl font-medium hover:scale-[1.02] transition-transform"
        >
          Message
        </Link>
      </div>
    </div>
  );
};

export default FriendCard;

// ✅ Utility: Get flag from language code
export function getLanguageFlag(language) {
  if (!language) return null;

  const langLower = language.toLowerCase();
  const countryCode = LANGUAGE_TO_FLAG[langLower];

  if (countryCode) {
    return (
      <img
        src={`https://flagcdn.com/24x18/${countryCode}.png`}
        alt={`${langLower} flag`}
        className="h-3 inline-block mr-1 rounded-sm"
      />
    );
  }
  return null;
}

// ✅ Added missing capitalize helper
export function capitalize(str) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : "";
}
