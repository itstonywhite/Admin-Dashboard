import { AVATAR_URL } from "../../../data/constants";

function Profile() {
  return (
    <div className="flex cursor-pointer items-center gap-2 select-none p-1.5 sm:p-3 hover:bg-black/5 rounded-md duration-150">
      <div className="size-10">
        <img
          className="size-full rounded-full object-cover"
          src={AVATAR_URL}
          alt="User Avatar"
        />
      </div>
      <div className="hidden sm:block">
        <p className="text-sm font-bold">Tony White</p>
        <p className="text-xs text-gray-600">CEO</p>
      </div>
    </div>
  );
}

export default Profile;
