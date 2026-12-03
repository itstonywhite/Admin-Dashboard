import clsx from "clsx";
import { BiX } from "react-icons/bi";
import ModalFooter from "./ModalFooter";
import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";

const Modal = ({
  Trigger,
  children,
  title,
  onSubmit,
  onCancel,
  onOpen,
  footer,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        onCancel?.();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onCancel]);

  const openModal = () => {
    setIsOpen(true);
    onOpen?.();
  };
  const closeModal = () => setIsOpen(false);
  const cancelModal = () => {
    closeModal();
    onCancel?.();
  };

  const renderFooter = () => {
    if (footer === undefined) {
      return (
        <ModalFooter
          onSubmit={onSubmit}
          onClose={closeModal}
          onCancel={cancelModal}
        />
      );
    }

    return typeof footer === "function"
      ? footer({ closeModal, cancelModal })
      : footer;
  };

  return (
    <>
      <div className="min-w-max min-h-max cursor-pointer" onClick={openModal}>
        {Trigger}
      </div>

      {createPortal(
        <div
          onClick={cancelModal}
          className={clsx(
            "w-dvw h-dvh right-0 top-0 fixed z-100 bg-black/30 flex-center duration-300",
            isOpen ? "" : "invisible opacity-0",
          )}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="w-125 min-w-min max-w-[calc(100vw-2rem)] flex flex-col text-base rounded-lg overflow-hidden bg-surface drop-shadow-2xl/30 max-h-[90dvh]"
          >
            <div className="flex items-center justify-between px-4 h-16 shrink-0">
              <span
                className="text-[17px] text-zinc-800 font-bold"
                id={titleId}
              >
                {title}
              </span>
              <button
                onClick={cancelModal}
                type="button"
                aria-label="Close"
                className="text-2xl! text-zinc-500 cursor-pointer"
              >
                <BiX />
              </button>
            </div>
            <div className="p-4 py-5 border-y primary-border-color flex-1 min-h-0 overflow-y-auto">
              {children}
            </div>

            {footer !== null && (
              <div className="min-h-14 shrink-0 flex flex-wrap items-center justify-end gap-2 px-4 py-2 bg-panel">
                {renderFooter()}
              </div>
            )}
          </div>
        </div>,
        document.body,
      )}
    </>
  );
};

export default Modal;
