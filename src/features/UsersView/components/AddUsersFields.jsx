import { useId } from "react";
import { userRoles } from "@/data/users";

function AddUsersField({ newUser, onChange }) {
  const formId = useId();

  const fields = [
    {
      label: "Full Name",
      key: "fullName",
      type: "text",
    },
    {
      label: "Username",
      key: "userName",
      type: "text",
    },
    {
      label: "Email",
      key: "email",
      type: "email",
    },
    {
      label: "Phone Number",
      key: "phoneNumber",
      type: "tel",
    },
    {
      label: "User Role",
      key: "role",
      type: "select",
    },
    {
      label: "Profile Picture",
      key: "profile",
      type: "text",
    },
  ];

  const handleChange = (key, value) => {
    const user = {
      ...newUser,
      [key]: value,
    };

    onChange(user);
  };

  return (
    <div>
      {fields.map((field) => (
        <div key={field.key}>
          <label
            htmlFor={`${formId}-${field.key}`}
            className="modal-field-title"
          >
            {field.label}:
          </label>
          {field.type === "select" ? (
            <select
              id={`${formId}-${field.key}`}
              className="block mt-1 mb-2 px-3 rounded-md bg-linear-to-t from-zinc-100/70 shadow placeholder:text-sm h-10 border outline-none primary-border-color w-full"
              value={newUser.role.value}
              onChange={(e) => {
                const selectedRole = userRoles.find(
                  (r) => r.value === e.target.value,
                );
                handleChange("role", selectedRole ?? { label: "", value: "" });
              }}
            >
              <option value="">Select a role</option>
              <option value="USER">User</option>
              <option value="ADMIN">Admin</option>
              <option value="SUPPORT">Support</option>
            </select>
          ) : (
            <input
              id={`${formId}-${field.key}`}
              type={field.type}
              onChange={(e) => handleChange(field.key, e.target.value)}
              value={newUser[field.key]}
              className="block mt-1 mb-2 px-3 rounded-md bg-linear-to-t from-zinc-100/70 shadow placeholder:text-sm h-10 border outline-none primary-border-color w-full"
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default AddUsersField;
