import clsx from "clsx";

function ToggleSwitch({ checked, onChange, className }) {
  return (
    <label
      className={clsx(
        "relative inline-block w-12 h-7 cursor-pointer",
        className,
      )}
    >
      <input
        type="checkbox"
        className="peer sr-only"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />

      <span
        className="absolute inset-0 rounded-full bg-zinc-300 transition-colors duration-300
        peer-checked:bg-[#3060e6] peer-checked:delay-150
        peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-500"
      />

      <span
        className="absolute top-0.5 left-0.5 size-6 rounded-full bg-surface shadow
        transition-transform duration-300 ease-out peer-checked:translate-x-5"
      />
    </label>
  );
}

export default ToggleSwitch;
