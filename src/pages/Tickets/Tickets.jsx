import TitleSection from "@/components/common/TitleSection";
import TicketsTableView from "@/features/TicketsView/TicketsTableView";
import useTitle from "@/hooks/useTitle";

function Tickets() {
  useTitle("Tickets");

  return (
    <>
      <TitleSection title="Ticket Management" />
      <section className="mt-10 w-full! min-w-full!">
        <TicketsTableView />
      </section>
    </>
  );
}

export default Tickets;
