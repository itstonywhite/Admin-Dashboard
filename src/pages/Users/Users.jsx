import TitleSection from "@/components/common/TitleSection";
import UsersTableView from "@/features/UsersView/UsersTableView";
import useTitle from "@/hooks/useTitle";

function Users() {
  useTitle("Users");

  return (
    <>
      <TitleSection title="Website Users" />
      <section className="mt-10 w-full! min-w-full!">
        <UsersTableView />
      </section>
    </>
  );
}

export default Users;
