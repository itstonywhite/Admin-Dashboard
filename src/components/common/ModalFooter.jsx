const ModalFooter = ({ onClose, onCancel, onSubmit }) => {
  const submitHandler = () => {
    if (onSubmit?.() === false) return;
    onClose();
  };

  return (
    <div className="text-sm text-muted select-none flex items-center gap-2">
      <button
        onClick={onCancel}
        className="flex items-center gap-1 cursor-pointer bg-surface px-4 py-2 rounded-lg border primary-border-color"
      >
        <span>Cancel</span>
      </button>

      <button
        onClick={submitHandler}
        className="flex items-center gap-1 cursor-pointer primary-bg px-4 py-2 rounded-lg border primary-border-color"
      >
        <span>Confirm</span>
      </button>
    </div>
  );
};

export default ModalFooter;
