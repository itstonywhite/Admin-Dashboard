const ticketsAllTableHeadRow = [
  "Ticket ID",
  "Submitted By",
  "Ticket Title",
  "Status",
  "Created",
  "",
];

const tickets = [
  {
    id: 1,
    fullName: "Jacob Mitchell",
    title: "Problem placing an order",
    createdAt: "2026-11-08T09:15:00",
    messages: [
      {
        id: "1-1",
        sender: "user",
        createdAt: "2026-11-08T09:15:00",
        content:
          "Hi, hope you're doing well. I placed an order today but ran into a problem.",
      },
      {
        id: "1-2",
        sender: "support",
        createdAt: "2026-11-08T09:20:00",
        content:
          "Hello! What seems to be the problem? How can I help?",
      },
      {
        id: "1-3",
        sender: "user",
        createdAt: "2026-11-08T09:30:00",
        content:
          "I made the payment and the money was deducted from my account, but the website says the payment wasn't completed.",
      },
      {
        id: "1-4",
        sender: "support",
        createdAt: "2026-11-08T09:32:00",
        content:
          "What time did you make the purchase?",
      },
      {
        id: "1-5",
        sender: "user",
        createdAt: "2026-11-08T09:33:00",
        content:
          "Today at 9 AM.",
      },
      {
        id: "1-6",
        sender: "support",
        createdAt: "2026-11-08T09:35:00",
        content:
          "Please send us your order number.",
      },
      {
        id: "1-7",
        sender: "user",
        createdAt: "2026-11-08T09:40:00",
        content:
          "Order number: OR0002654A",
      },
      {
        id: "1-8",
        sender: "support",
        createdAt: "2026-11-08T09:50:00",
        content:
          "Your order has been confirmed. Thank you for your patience 🙏",
      },
    ],
  },
  {
    id: 2,
    fullName: "Ryan Thompson",
    title: "Failed payment",
    createdAt: "2026-11-08T08:40:00",
    messages: [
      {
        id: "2-1",
        sender: "user",
        createdAt: "2026-11-08T08:40:00",
        content:
          "Hi, hope you're doing well. When I paid, the amount was deducted from my account but the site still says the payment hasn't gone through!",
      },
      {
        id: "2-2",
        sender: "support",
        createdAt: "2026-11-08T09:05:00",
        content:
          "Hello, we looked into the issue and your payment has now been recorded.",
      },
      {
        id: "2-3",
        sender: "user",
        createdAt: "2026-11-08T09:55:00",
        content:
          "Thank you",
      },
    ],
  },
  {
    id: 3,
    fullName: "Sarah Collins",
    title: "Delayed order shipment",
    createdAt: "2026-11-07T18:20:00",
    messages: [
      {
        id: "3-1",
        sender: "user",
        createdAt: "2026-11-07T18:20:00",
        content:
          "Hello, my order was placed five days ago but its status is still \"Preparing\".",
      },
      {
        id: "3-2",
        sender: "support",
        createdAt: "2026-11-07T19:00:00",
        content:
          "Hello, we had a slight delay due to the high volume of orders. Your order will be handed to the carrier by tomorrow.",
      },
      {
        id: "3-3",
        sender: "user",
        createdAt: "2026-11-08T07:50:00",
        content:
          "Thanks. When will I get the tracking number by email?",
      },
    ],
  },
  {
    id: 4,
    fullName: "Emily Hughes",
    title: "Product return request",
    createdAt: "2026-11-07T14:10:00",
    messages: [
      {
        id: "4-1",
        sender: "user",
        createdAt: "2026-11-07T14:10:00",
        content:
          "Hi, one side of the headphones I bought doesn't play any sound. I'd like to return them.",
      },
      {
        id: "4-2",
        sender: "support",
        createdAt: "2026-11-07T15:00:00",
        content:
          "Hello, we're sorry to hear that. Please send a short video of the product so we can register your return request.",
      },
    ],
  },
  {
    id: 5,
    fullName: "Chris Anderson",
    title: "Change order address",
    createdAt: "2026-11-07T11:30:00",
    messages: [
      {
        id: "5-1",
        sender: "user",
        createdAt: "2026-11-07T11:30:00",
        content:
          "Hi, I entered the wrong address for my order. It hasn't shipped yet, can you correct it?",
      },
    ],
  },
  {
    id: 6,
    fullName: "Natalie Rivera",
    title: "Discount code not working",
    createdAt: "2026-11-06T20:45:00",
    messages: [
      {
        id: "6-1",
        sender: "user",
        createdAt: "2026-11-06T20:45:00",
        content:
          "I enter the promotional discount code but it says \"Invalid code\".",
      },
      {
        id: "6-2",
        sender: "support",
        createdAt: "2026-11-06T21:10:00",
        content:
          "Hello, please send us the code so we can check it.",
      },
      {
        id: "6-3",
        sender: "user",
        createdAt: "2026-11-06T21:15:00",
        content:
          "Code: FALL25",
      },
      {
        id: "6-4",
        sender: "support",
        createdAt: "2026-11-06T21:40:00",
        content:
          "This code is only valid for purchases over $50. Your cart total was slightly lower.",
      },
    ],
  },
  {
    id: 7,
    fullName: "Brian Foster",
    title: "Wrong item delivered",
    createdAt: "2026-11-06T16:00:00",
    messages: [
      {
        id: "7-1",
        sender: "user",
        createdAt: "2026-11-06T16:00:00",
        content:
          "Hi, I ordered a black watch but received a silver one.",
      },
    ],
  },
  {
    id: 8,
    fullName: "Jessica Moore",
    title: "Activation email not received",
    createdAt: "2026-11-05T13:25:00",
    messages: [
      {
        id: "8-1",
        sender: "user",
        createdAt: "2026-11-05T13:25:00",
        content:
          "I signed up but never received the account activation email, and I checked my spam folder too.",
      },
      {
        id: "8-2",
        sender: "support",
        createdAt: "2026-11-05T14:00:00",
        content:
          "Hello, your account has been activated manually. You can sign in now.",
      },
    ],
  },
  {
    id: 9,
    fullName: "Kevin Patel",
    title: "Warranty question",
    createdAt: "2026-11-05T10:05:00",
    messages: [
      {
        id: "9-1",
        sender: "user",
        createdAt: "2026-11-05T10:05:00",
        content:
          "How long is the warranty on the phone I bought, and how do I activate it?",
      },
      {
        id: "9-2",
        sender: "support",
        createdAt: "2026-11-05T10:50:00",
        content:
          "The warranty on this product is 18 months and it activates automatically from the delivery date.",
      },
      {
        id: "9-3",
        sender: "user",
        createdAt: "2026-11-06T09:30:00",
        content:
          "Thanks. Does it cover a cracked screen too?",
      },
    ],
  },
  {
    id: 10,
    fullName: "Laura Bennett",
    title: "Request for official invoice",
    createdAt: "2026-11-04T17:15:00",
    messages: [
      {
        id: "10-1",
        sender: "user",
        createdAt: "2026-11-04T17:15:00",
        content:
          "I need an official invoice with a tax ID for my recent order.",
      },
      {
        id: "10-2",
        sender: "support",
        createdAt: "2026-11-04T18:00:00",
        content:
          "Hello, please complete your company details in the \"Profile\" section and we'll issue the official invoice.",
      },
    ],
  },
  {
    id: 11,
    fullName: "Tyler Brooks",
    title: "Error when logging in",
    createdAt: "2026-11-04T09:00:00",
    messages: [
      {
        id: "11-1",
        sender: "user",
        createdAt: "2026-11-04T09:00:00",
        content:
          "Every time I enter my password I get a \"Server error\" message and can't sign in.",
      },
    ],
  },
  {
    id: 12,
    fullName: "Hannah Cooper",
    title: "Order cancellation",
    createdAt: "2026-11-03T21:30:00",
    messages: [
      {
        id: "12-1",
        sender: "user",
        createdAt: "2026-11-03T21:30:00",
        content:
          "I'd like to cancel my order, it hasn't shipped yet.",
      },
      {
        id: "12-2",
        sender: "support",
        createdAt: "2026-11-03T22:10:00",
        content:
          "Your order has been canceled and the amount will be refunded within 72 hours.",
      },
    ],
  },
];

export { tickets, ticketsAllTableHeadRow };
