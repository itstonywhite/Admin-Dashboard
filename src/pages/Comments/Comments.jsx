import TitleSection from "@/components/common/TitleSection";
import CommentsTableView from "@/features/CommentsView/CommentsTableView.jsx";
import useTitle from "@/hooks/useTitle";

function Comments() {
  useTitle("Comments");

  return (
    <>
      <TitleSection title="Comment Management" />
      <section className="mt-10 w-full! min-w-full!">
        <CommentsTableView />
      </section>
    </>
  );
}

export default Comments;
