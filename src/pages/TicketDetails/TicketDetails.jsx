import clsx from "clsx";
import toast from "react-hot-toast";
import { tickets } from "@/data/tickets";
import { IoClose } from "react-icons/io5";
import { FaUserCircle } from "react-icons/fa";
import { BiCheck, BiCheckDouble, BiSolidSend } from "react-icons/bi";
import { Link, Navigate, useParams } from "react-router";
import { useLayoutEffect, useRef, useState } from "react";
import useTitle from "@/hooks/useTitle";
import { formatTime } from "@/utils/format";

// Shift + Enter hint is meaningless on touch devices
const PLACEHOLDER = window.matchMedia("(pointer: coarse)").matches
  ? "Type your message..."
  : "Type your message (Shift + Enter for a new line)";

function TicketDetails() {
  const { ticketId } = useParams();
  const ticket = tickets.find((ticket) => String(ticket.id) === ticketId);
  useTitle(ticket ? `Messages - ${ticket.fullName}` : "Ticket not found");

  if (!ticket) return <Navigate to="/not-found" replace />;

  return <TicketChat key={ticket.id} ticket={ticket} />;
}

function TicketChat({ ticket }) {
  const [messages, setMessages] = useState(ticket.messages);
  const [messageInput, setMessageInput] = useState("");
  const messageBoxRef = useRef(null);
  const inputRef = useRef(null);

  const isUserOnline = true;

  // Scroll to the last message
  useLayoutEffect(() => {
    const box = messageBoxRef.current;
    box.scrollTop = box.scrollHeight;
  }, [messages.length]);

  // Input height increase based on text
  useLayoutEffect(() => {
    const input = inputRef.current;
    input.style.height = "auto";
    input.style.height = `${input.scrollHeight}px`;
  }, [messageInput]);

  const sendMessage = () => {
    const content = messageInput.trim();
    if (!content) return;

    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        sender: "support",
        createdAt: new Date().toISOString(),
        content,
      },
    ]);
    setMessageInput("");
    toast.success("Message sent");
  };

  const handleKeyDown = (e) => {
    if (e.key !== "Enter" || e.shiftKey) return; // Enter -> (Shift + Enter)
    if (e.nativeEvent.isComposing) return; // IME
    if (window.matchMedia("(pointer: coarse)").matches) return; // Enter in mobile

    e.preventDefault();
    sendMessage();
  };

  return (
    <div className="max-w-200 min-[1920px]:max-w-240 mx-auto flex flex-col h-[calc(100dvh-6rem)] md:h-[calc(100dvh-8rem)]">
      <div className="flex justify-between shrink-0 py-3 px-3 sm:px-5 bg-surface shadow rounded-md min-h-20 sm:h-25 border primary-border-color">
        <div className="flex min-w-0 items-center justify-center gap-3 sm:gap-5">
          <div className="shrink-0 text-5xl sm:text-6xl text-gray-400">
            <FaUserCircle />
          </div>
          <div className="min-w-0">
            <p className="font-bold text-lg">{ticket.fullName}</p>
            <p className="text-sm text-gray-700 mt-1 truncate">
              {ticket.title}
            </p>
            {isUserOnline && (
              <p className="flex items-center gap-0.5 text-blue-600 text-sm">
                <span className="animate-pulse text-md">●</span>
                Online
              </p>
            )}
          </div>
        </div>
        <div className="flex shrink-0 justify-center items-center">
          <Link
            to="/tickets"
            aria-label="Close ticket"
            className="border-2 primary-border-color rounded-full p-1.5 text-xl"
          >
            <IoClose />
          </Link>
        </div>
      </div>
      <div
        ref={messageBoxRef}
        className="bg-surface min-h-0 dashboard-scroll flex-1 overflow-y-auto my-3 px-3 sm:px-5 rounded-md border primary-border-color shadow"
      >
        <div className="dashboard-scroll-content">
          {messages.map((message, index) => {
            const isSupportMessage = message.sender === "support";
            const isSeen =
              isSupportMessage &&
              messages
                .slice(index + 1)
                .some((laterMessage) => laterMessage.sender === "user");

            return (
              <div
                key={message.id}
                className={clsx(
                  "max-w-[90%] sm:max-w-[45%] min-[1920px]:max-w-[55%] relative p-3 text-sm text-white rounded-xl my-5 cursor-default",
                  message.sender === "user"
                    ? "bg-blue-600 rounded rounded-bl-sm"
                    : "primary-bg ml-auto rounded-br-sm",
                )}
              >
                <div className="cursor-text leading-relaxed max-w-65 max-xl:max-w-[min(16.25rem,100%)] min-[1920px]:max-w-96 whitespace-pre-wrap wrap-break-word">
                  {message.content}
                  {/* Reserves room for the timestamp on the last line */}
                  <span aria-hidden="true" className="inline-block w-20" />
                </div>
                <div className="absolute right-4 bottom-2 dark:text-white text-gray-100 flex items-center gap-1">
                  <span>
                    {isSeen ? (
                      <BiCheckDouble />
                    ) : (
                      isSupportMessage && <BiCheck />
                    )}
                  </span>

                  <span className="select-none dark:text-white">
                    {formatTime(message.createdAt)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="bg-surface flex shrink-0 items-end gap-2 pr-2 pl-4 sm:pl-10 shadow rounded-3xl min-h-12 dark:border dark:border-zinc-200">
        <textarea
          ref={inputRef}
          rows={1}
          name="message"
          id="message"
          aria-label="Message text"
          placeholder={PLACEHOLDER}
          value={messageInput}
          onChange={(e) => setMessageInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="outline-none flex-1 min-w-0 resize-none max-h-36 overflow-y-auto py-3 text-sm leading-6 placeholder:text-sm"
        />
        <button
          type="button"
          aria-label="Send message"
          disabled={!messageInput.trim()}
          onMouseDown={(e) => e.preventDefault()}
          onClick={sendMessage}
          className="shrink-0 mb-2 flex items-center justify-center cursor-pointer bg-blue-500 text-white p-2 rounded-full disabled:opacity-50 disabled:cursor-default"
        >
          <BiSolidSend />
        </button>
      </div>
    </div>
  );
}

export default TicketDetails;
