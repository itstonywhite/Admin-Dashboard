import clsx from "clsx";
import { useState } from "react";
import Modal from "@/components/common/Modal";
import ToggleSwitch from "@/components/common/ToggleSwitch";
import { MdOutlineVerified } from "react-icons/md";
import { VscUnverified } from "react-icons/vsc";
import { FiSave } from "react-icons/fi";
import {
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiOutlineTrash,
} from "react-icons/hi2";

function ManageCommentModal({ comment, onSave, onRemove }) {
  const [isPublished, setIsPublished] = useState(comment.isPublished);

  return (
    <Modal
      title="Manage Comment"
      Trigger={
        <button
          type="button"
          className="text-blue-500 underline text-sm cursor-pointer text-start"
        >
          {comment.content.length > 19
            ? `${comment.content.slice(0, 19)}...`
            : comment.content}
        </button>
      }
      onOpen={() => setIsPublished(comment.isPublished)}
      footer={({ closeModal, cancelModal }) => (
        <div className="flex w-full flex-wrap items-center justify-between gap-2 select-none sm:flex-nowrap sm:whitespace-nowrap">
          <div className="flex flex-wrap items-center gap-1 sm:flex-nowrap">
            <button
              onClick={cancelModal}
              className={clsx("button-glass", "bg-amber-200 text-amber-800")}
            >
              Cancel
            </button>

            <button
              onClick={() => {
                closeModal();
                onRemove(comment.id);
              }}
              className={clsx("button-glass", "bg-red-600 text-white")}
            >
              <HiOutlineTrash className="text-base" />
              Delete comment
            </button>

            <button
              onClick={() => {
                closeModal();
                onSave(comment.id, !comment.isPublished);
              }}
              className={clsx("button-glass", "bg-blue-600 text-white")}
            >
              {comment.isPublished ? (
                <HiOutlineEyeSlash className="text-base" />
              ) : (
                <HiOutlineEye className="text-base" />
              )}
              {comment.isPublished ? "Unpublish" : "Publish"}
            </button>

            <button
              onClick={() => {
                closeModal();
                onSave(comment.id, isPublished);
              }}
              className={clsx("button-glass", "bg-emerald-700 text-white")}
            >
              <FiSave className="text-base" />
              Save changes
            </button>
          </div>
        </div>
      )}
    >
      <p className="modal-field-title"> Comment: </p>
      <div className="block my-2 text-sm min-h-20 p-3 rounded-md bg-linear-to-t from-zinc-100/70 shadow border outline-none primary-border-color w-full">
        {comment.content}
      </div>

      <div className="flex items-center gap-3 mt-5">
        <p className="modal-field-title">Status:</p>
        <ToggleSwitch checked={isPublished} onChange={setIsPublished} />
        <span
          className={clsx(
            "text-sm flex gap-1 items-center",
            isPublished ? "text-green-500" : "text-red-500",
          )}
        >
          {isPublished ? <MdOutlineVerified /> : <VscUnverified />}
          {isPublished ? "Published" : "Unpublished"}
        </span>
      </div>
    </Modal>
  );
}

export default ManageCommentModal;
