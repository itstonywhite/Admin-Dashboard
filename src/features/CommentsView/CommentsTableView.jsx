import clsx from "clsx";
import { HiSearch } from "react-icons/hi";
import { useMemo, useState } from "react";
import Table from "@/components/common/Table/Table";
import TableRow from "@/components/common/Table/elements/TableRow";
import TableBody from "@/components/common/Table/elements/TableBody";
import TableCell from "@/components/common/Table/elements/TableCell";
import TableHead from "@/components/common/Table/elements/TableHead";
import TableHeadCell from "@/components/common/Table/elements/TableHeadCell";
import { comments, commentsAllTableHeadRow } from "@/data/comments";
import ManageCommentModal from "./components/ManageCommentModal";
import CommentsTableToolbar from "./CommentsTableToolbar";
import toast from "react-hot-toast";
import { pluralize } from "@/utils/format";

const ITEMS_PER_PAGE = 5;

const DEFAULT_FILTERS = {
  sortBy: "newest",
  statuses: {
    published: false,
    pending: false,
  },
};

function CommentsTableView() {
  const [allComments, setAllComments] = useState([...comments]);
  const [lastComments, setLastComments] = useState(() =>
    [...comments].reverse().slice(0, ITEMS_PER_PAGE),
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState(() => ({
    ...DEFAULT_FILTERS,
    statuses: { ...DEFAULT_FILTERS.statuses },
  }));
  const [draftFilters, setDraftFilters] = useState(() => ({
    ...DEFAULT_FILTERS,
    statuses: { ...DEFAULT_FILTERS.statuses },
  }));

  const filteredComments = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase();
    const hasStatusFilter =
      appliedFilters.statuses.published || appliedFilters.statuses.pending;

    const result = allComments.filter((comment) => {
      const matchesSearch =
        normalizedQuery.length === 0 ||
        String(comment.product ?? "")
          .toLocaleLowerCase()
          .includes(normalizedQuery);

      const matchesStatus =
        !hasStatusFilter ||
        (appliedFilters.statuses.published && comment.isPublished) ||
        (appliedFilters.statuses.pending && !comment.isPublished);

      return matchesSearch && matchesStatus;
    });

    // The comments array is kept in insertion order.
    // Reverse it for the newest-first view, matching the existing page behavior.
    return appliedFilters.sortBy === "oldest" ? result : result.reverse();
  }, [allComments, searchQuery, appliedFilters]);

  const activeFiltersCount =
    Number(appliedFilters.sortBy !== DEFAULT_FILTERS.sortBy) +
    Number(
      appliedFilters.statuses.published || appliedFilters.statuses.pending,
    );

  const updateDraftFilter = (key, value) => {
    setDraftFilters((current) => ({ ...current, [key]: value }));
  };

  const toggleFilterPanel = () => {
    if (isFilterOpen) {
      setIsFilterOpen(false);
      return;
    }

    setDraftFilters({
      ...appliedFilters,
      statuses: { ...appliedFilters.statuses },
    });
    setIsFilterOpen(true);
  };

  const applyFilters = () => {
    setAppliedFilters({
      ...draftFilters,
      statuses: { ...draftFilters.statuses },
    });
    setIsFilterOpen(false);
  };

  const cancelFilters = () => {
    setDraftFilters({
      ...appliedFilters,
      statuses: { ...appliedFilters.statuses },
    });
    setIsFilterOpen(false);
  };

  const resetFilters = () => {
    const reset = {
      ...DEFAULT_FILTERS,
      statuses: { ...DEFAULT_FILTERS.statuses },
    };

    setDraftFilters(reset);
    setAppliedFilters(reset);
    setIsFilterOpen(false);
  };

  const clearSearchAndFilters = () => {
    setSearchQuery("");
    resetFilters();
  };

  const updateCommentStatus = (id, isPublished) => {
    setAllComments((previous) =>
      previous.map((comment) =>
        comment.id === id ? { ...comment, isPublished } : comment,
      ),
    );
    toast.success("Comment status updated");
  };

  const removeComment = (id) => {
    setAllComments((previous) =>
      previous.filter((comment) => comment.id !== id),
    );
    toast.success("Comment deleted");
  };

  const hasAnyComments = allComments.length > 0;
  const hasFilteredComments = filteredComments.length > 0;
  const paginationResetKey = `${searchQuery}|${JSON.stringify(appliedFilters)}`;

  const tableToolbar = (
    <CommentsTableToolbar
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      isFilterOpen={isFilterOpen}
      onToggleFilters={toggleFilterPanel}
      draftFilters={draftFilters}
      onDraftChange={updateDraftFilter}
      onApply={applyFilters}
      onCancel={cancelFilters}
      onReset={resetFilters}
      activeFiltersCount={activeFiltersCount}
    />
  );

  const emptyMessage = !hasAnyComments
    ? "No comments yet."
    : searchQuery.trim()
      ? `No comments found for product "${searchQuery.trim()}".`
      : "No comments match the selected filters.";

  return (
    <Table
      header={{
        title: `Comment List (${pluralize(filteredComments.length, "comment")})`,
        Buttons: tableToolbar,
      }}
      hasItems={hasFilteredComments}
      pagination={{
        items: filteredComments,
        setItems: setLastComments,
        itemsPerPage: ITEMS_PER_PAGE,
        resetKey: paginationResetKey,
      }}
    >
      <TableHead>
        {commentsAllTableHeadRow.map((row, index) => (
          <TableHeadCell key={`${row}-${index}`}>{row}</TableHeadCell>
        ))}
      </TableHead>

      {hasFilteredComments ? (
        <TableBody>
          {lastComments.map((comment) => (
            <TableRow key={comment.id} labels={commentsAllTableHeadRow}>
              <TableCell>
                {comment.id.length > 10
                  ? `${comment.id.slice(0, 10)}...`
                  : comment.id}
              </TableCell>
              <TableCell>{comment.userName}</TableCell>
              <TableCell>{comment.fullName}</TableCell>
              <TableCell>{comment.product}</TableCell>
              <TableCell>
                <p
                  className={clsx(
                    comment.isPublished ? "success-badge" : "danger-badge",
                    "badge",
                  )}
                >
                  {comment.isPublished ? "Published" : "Pending"}
                </p>
              </TableCell>
              <TableCell>
                <ManageCommentModal
                  comment={comment}
                  onSave={updateCommentStatus}
                  onRemove={removeComment}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      ) : (
        <div className="flex min-h-56 flex-col items-center justify-center gap-3 px-5 py-10 text-center">
          <div className="flex-center size-12 rounded-full bg-zinc-100 text-xl text-zinc-400">
            <HiSearch aria-hidden="true" />
          </div>
          <p className="text-sm font-semibold text-zinc-700 sm:text-base">
            {emptyMessage}
          </p>
          {(searchQuery.trim() || activeFiltersCount > 0) && (
            <button
              type="button"
              onClick={clearSearchAndFilters}
              className="cursor-pointer text-sm text-teal-600 underline underline-offset-4 hover:text-teal-700"
            >
              Clear search and filters
            </button>
          )}
        </div>
      )}
    </Table>
  );
}

export default CommentsTableView;
