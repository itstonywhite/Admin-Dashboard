import clsx from "clsx";
import { Link } from "react-router";
import { useMemo, useState } from "react";
import { HiSearch } from "react-icons/hi";
import Table from "@/components/common/Table/Table";
import TableRow from "@/components/common/Table/elements/TableRow";
import TableBody from "@/components/common/Table/elements/TableBody";
import TableCell from "@/components/common/Table/elements/TableCell";
import TableHead from "@/components/common/Table/elements/TableHead";
import TableHeadCell from "@/components/common/Table/elements/TableHeadCell";
import { tickets, ticketsAllTableHeadRow } from "@/data/tickets";
import { isTicketAnswered, sortTicketsByLastActivity } from "@/utils/tickets";
import { formatDate, pluralize } from "@/utils/format";
import {
  TbMessageCircleCheck,
  TbMessageCircleExclamation,
} from "react-icons/tb";
import TicketsTableToolbar from "./TicketsTableToolbar";

const ITEMS_PER_PAGE = 5;

const DEFAULT_FILTERS = {
  sortBy: "newest",
  statuses: {
    answered: false,
    pending: false,
  },
};

function TicketsTableView() {
  const [allTickets] = useState([...tickets]);
  const [lastTickets, setLastTickets] = useState(() =>
    sortTicketsByLastActivity([...tickets]).slice(0, ITEMS_PER_PAGE),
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

  const filteredTickets = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase();
    const hasStatusFilter =
      appliedFilters.statuses.answered || appliedFilters.statuses.pending;

    const matchingTickets = allTickets.filter((ticket) => {
      const normalizedTitle = String(ticket.title ?? "").toLocaleLowerCase();
      const normalizedFullName = String(
        ticket.fullName ?? "",
      ).toLocaleLowerCase();
      const answered = isTicketAnswered(ticket);

      const matchesSearch =
        normalizedQuery.length === 0 ||
        normalizedTitle.includes(normalizedQuery) ||
        normalizedFullName.includes(normalizedQuery);

      const matchesStatus =
        !hasStatusFilter ||
        (appliedFilters.statuses.answered && answered) ||
        (appliedFilters.statuses.pending && !answered);

      return matchesSearch && matchesStatus;
    });

    const newestFirst = sortTicketsByLastActivity(matchingTickets);

    // The existing ticket ordering is based on the latest message activity.
    // Reverse that order to show the oldest activity first.
    return appliedFilters.sortBy === "oldest"
      ? newestFirst.reverse()
      : newestFirst;
  }, [allTickets, searchQuery, appliedFilters]);

  const activeFiltersCount =
    Number(appliedFilters.sortBy !== DEFAULT_FILTERS.sortBy) +
    Number(appliedFilters.statuses.answered || appliedFilters.statuses.pending);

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

  const hasAnyTickets = allTickets.length > 0;
  const hasFilteredTickets = filteredTickets.length > 0;
  const paginationResetKey = `${searchQuery}|${JSON.stringify(appliedFilters)}`;

  const tableToolbar = (
    <TicketsTableToolbar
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

  const emptyMessage = !hasAnyTickets
    ? "No tickets yet."
    : searchQuery.trim()
      ? `No tickets match your search "${searchQuery.trim()}".`
      : "No tickets match the selected filters.";

  return (
    <Table
      header={{
        title: `Ticket List (${pluralize(filteredTickets.length, "ticket")})`,
        Buttons: tableToolbar,
      }}
      hasItems={hasFilteredTickets}
      pagination={{
        items: filteredTickets,
        setItems: setLastTickets,
        itemsPerPage: ITEMS_PER_PAGE,
        resetKey: paginationResetKey,
      }}
    >
      <TableHead>
        {ticketsAllTableHeadRow.map((row, index) => (
          <TableHeadCell key={`${row}-${index}`}>{row}</TableHeadCell>
        ))}
      </TableHead>

      {hasFilteredTickets ? (
        <TableBody>
          {lastTickets.map((ticket) => {
            const answered = isTicketAnswered(ticket);

            return (
              <TableRow key={ticket.id} labels={ticketsAllTableHeadRow}>
                <TableCell>{ticket.id}</TableCell>
                <TableCell>{ticket.fullName}</TableCell>
                <TableCell>
                  {ticket.title.length > 19
                    ? `${ticket.title.slice(0, 19)}...`
                    : ticket.title}
                </TableCell>
                <TableCell>
                  <p
                    className={clsx(
                      answered ? "success-badge" : "danger-badge",
                      "badge",
                    )}
                  >
                    {answered ? "Answered" : "Awaiting reply"}
                  </p>
                </TableCell>
                <TableCell>
                  {formatDate(ticket.createdAt)}
                </TableCell>
                <TableCell>
                  <Link
                    to={`${ticket.id}`}
                    className="link-text flex items-center gap-1"
                  >
                    {answered ? (
                      <TbMessageCircleCheck />
                    ) : (
                      <TbMessageCircleExclamation />
                    )}
                    View messages
                  </Link>
                </TableCell>
              </TableRow>
            );
          })}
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

export default TicketsTableView;
