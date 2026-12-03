const UserCard = ({ fullName, email, profile }) => {
  return (
    <article className="flex min-h-20 rounded-md bg-linear-to-b from-zinc-50/50 shadow-[inset_0_-2px_4px_rgba(0,0,0,0.1)] border p-4 items-center primary-border-color gap-5">
      <div className="size-14 shrink-0 rounded-full overflow-hidden">
        <img src={profile} alt="Avatar" className="size-full object-cover" />
      </div>
      <div className="min-w-0 text-xs space-y-1">
        <p>
          <span className="inline-block text-green-500 pr-1">
            <strong>{fullName}</strong>
          </span>
          joined the website
        </p>
        <p className="text-neutral-500/80 break-all">{email}</p>
      </div>
    </article>
  );
};

export default UserCard;
