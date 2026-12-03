import clsx from "clsx";
import toast from "react-hot-toast";
import { useState } from "react";
import { BiEdit } from "react-icons/bi";
import AddUsersField from "./AddUsersFields";
import Modal from "@/components/common/Modal";
import { validate } from "@/utils/validate";
import userSchema from "@/validators/user";

function EditUserIcon({ user, onSave, className }) {
  const [draft, setDraft] = useState(user);

  return (
    <Modal
      title="Edit User"
      Trigger={
        <button
          aria-label="Edit user"
          className={clsx("cursor-pointer text-xl text-green-500", className)}
        >
          <BiEdit className="text-xl" />
        </button>
      }
      onSubmit={() => {
        const result = validate(userSchema, draft);
        if (!result.success) return false;

        onSave({ ...draft, ...result.data, role: draft.role });
        toast.success("User updated");
      }}
      onOpen={() => setDraft(user)}
    >
      <AddUsersField newUser={draft} onChange={setDraft} />
    </Modal>
  );
}

export default EditUserIcon;
