export const isTicketAnswered = (ticket) =>
  ticket.messages.at(-1)?.sender === "support";

export const getLastActivity = (ticket) =>
  ticket.messages.at(-1)?.createdAt ?? ticket.createdAt;

export const sortTicketsByLastActivity = (tickets) =>
  [...tickets].sort(
    (a, b) => new Date(getLastActivity(b)) - new Date(getLastActivity(a)),
  );
