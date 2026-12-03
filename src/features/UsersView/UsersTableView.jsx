import clsx from "clsx";
import toast from "react-hot-toast";
import { useMemo, useState } from "react";
import userSchema from "@/validators/user";
import { validate } from "@/utils/validate";
import { pluralize } from "@/utils/format";
import Modal from "@/components/common/Modal";
import Table from "@/components/common/Table/Table";
import TableRow from "@/components/common/Table/elements/TableRow";
import TableBody from "@/components/common/Table/elements/TableBody";
import TableCell from "@/components/common/Table/elements/TableCell";
import TableHead from "@/components/common/Table/elements/TableHead";
import TableHeadCell from "@/components/common/Table/elements/TableHeadCell";
import { users, usersAllTableHeadRow } from "@/data/users";
import RemoveUserIcon from "./components/RemoveUserIcon";
import AddUsersFields from "./components/AddUsersFields";
import EditUserIcon from "./components/EditUserIcon";

const ITEMS_PER_PAGE = 5;
const EMPTY_USER = {
  fullName: "",
  userName: "",
  email: "",
  phoneNumber: "",
  role: { label: "", value: "" },
  profile: `${import.meta.env.BASE_URL}images/profile-avatar.jpg`,
};

function UsersTableView() {
  const [lastUsers, setLastUsers] = useState(() =>
    [...users].reverse().slice(0, ITEMS_PER_PAGE),
  );
  const [allUsers, setAllUsers] = useState([...users]);
  const [newUser, setNewUser] = useState(EMPTY_USER);

  const isThereUsers = allUsers.length !== 0;

  const reversedUsers = useMemo(() => [...allUsers].reverse(), [allUsers]);

  const removeUser = (id) => {
    setAllUsers((prev) => prev.filter((user) => user.id !== id));
  };

  const editUser = (updatedUser) => {
    setAllUsers((prev) =>
      prev.map((user) => (user.id === updatedUser.id ? updatedUser : user)),
    );
  };

  const createNewUser = () => {
    const result = validate(userSchema, newUser);
    if (!result.success) return false;

    setAllUsers((prev) => [
      ...prev,
      {
        ...newUser,
        ...result.data,
        role: newUser.role,
        id: crypto.randomUUID(),
      },
    ]);
    setNewUser(EMPTY_USER);
    toast.success("User created");
  };

  const Buttons = (
    <Modal
      title="Create New User"
      onSubmit={createNewUser}
      onCancel={() => setNewUser(EMPTY_USER)}
      Trigger={
        <button className="primary-bg px-3 py-1">Create New User</button>
      }
    >
      <AddUsersFields newUser={newUser} onChange={setNewUser} />
    </Modal>
  );

  return (
    <div>
      <Table
        header={{
          title: `User Management (${pluralize(allUsers.length, "user")})`,
          Buttons: Buttons,
        }}
        hasItems={isThereUsers}
        pagination={{
          items: reversedUsers,
          setItems: setLastUsers,
          itemsPerPage: ITEMS_PER_PAGE,
        }}
      >
        {isThereUsers ? (
          <>
            <TableHead>
              {usersAllTableHeadRow.map((row) => (
                <TableHeadCell key={row}>{row}</TableHeadCell>
              ))}
            </TableHead>

            <TableBody>
              {lastUsers.map((user) => (
                <TableRow key={user.id} labels={usersAllTableHeadRow}>
                  <TableCell>
                    {user.id.length > 10
                      ? `${user.id.slice(0, 10)}...`
                      : user.id}
                  </TableCell>
                  <TableCell>{user.fullName}</TableCell>
                  <TableCell>{user.userName}</TableCell>
                  <TableCell>
                    <p className={"link-text"}>{user.email}</p>
                  </TableCell>
                  <TableCell>
                    <p className={"link-text"}>{user.phoneNumber}</p>
                  </TableCell>
                  <TableCell>
                    <p
                      className={clsx(
                        user.role.value === "USER"
                          ? "role-badge role-green"
                          : user.role.value === "ADMIN"
                            ? "role-badge role-blue"
                            : user.role.value === "SUPPORT"
                              ? "role-badge role-yellow"
                              : "",
                      )}
                    >
                      {user.role.label}
                    </p>
                  </TableCell>
                  <TableCell className="flex items-center gap-3">
                    <RemoveUserIcon user={user} handler={removeUser} />
                    <EditUserIcon user={user} onSave={editUser} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </>
        ) : (
          <h2 className="text-center text-lg font-bold text-red-400 mb-2">
            No users found.
          </h2>
        )}
      </Table>
    </div>
  );
}

export default UsersTableView;
