const commentsAllTableHeadRow = [
  "ID",
  "Username",
  "Full Name",
  "Product",
  "Status",
  "Comment",
];

const comments = [
  {
    id: crypto.randomUUID(),
    userName: "JamesCarter",
    fullName: "James Carter",
    product: "Google Pixel 9 Pro",
    isPublished: true,
    content:
      "Absolutely fantastic! The camera is incredible and even captures high-quality photos in the dark. The AI features are amazing too.",
  },
  {
    id: crypto.randomUUID(),
    userName: "EmilyJohnson",
    fullName: "Emily Johnson",
    product: "iPhone 17 Pro Max - Orange",
    isPublished: true,
    content:
      "I like the orange color even more in person. I'm happy with my purchase, but finding a case in a matching color was hard!",
  },
  {
    id: crypto.randomUUID(),
    userName: "MichaelBrown",
    fullName: "Michael Brown",
    product: "Samsung Galaxy S24 Ultra",
    isPublished: false,
    content:
      "Bought it for everyday tasks and note-taking, and my experience has been great so far. The phone is just a bit too big for my hand.",
  },
  {
    id: crypto.randomUUID(),
    userName: "SarahWilson",
    fullName: "Sarah Wilson",
    product: "Xiaomi Redmi Note 14 Pro",
    isPublished: true,
    content:
      "It arrived a few days ago and I'm happy with the performance so far. The packaging was neat and the box arrived undamaged.",
  },
  {
    id: crypto.randomUUID(),
    userName: "DanielMoore",
    fullName: "Daniel Moore",
    product: "OnePlus 13",
    isPublished: true,
    content:
      "First time buying a phone from this brand. It's a pleasure to use, but I haven't gotten used to some of the settings yet.",
  },
  {
    id: crypto.randomUUID(),
    userName: "JessicaTaylor",
    fullName: "Jessica Taylor",
    product: "Oppo Find X8 Pro",
    isPublished: false,
    content:
      "I love the look and feel of the phone in my hand. I was worried it would be very different from what I'm used to, but so far I'm happy with my decision.",
  },
  {
    id: crypto.randomUUID(),
    userName: "DavidAnderson",
    fullName: "David Anderson",
    product: "iPhone 16",
    isPublished: true,
    content:
      "Bought it for daily use and had a good experience. I wish the final cost of the phone and accessories were lower.",
  },
  {
    id: crypto.randomUUID(),
    userName: "AshleyThomas",
    fullName: "Ashley Thomas",
    product: "Samsung Galaxy S23",
    isPublished: true,
    content:
      "The size is perfect for me and it fits easily in my small bag. I was also happy with how support handled my order.",
  },
  {
    id: crypto.randomUUID(),
    userName: "MatthewJackson",
    fullName: "Matthew Jackson",
    product: "Xiaomi Redmi Note 13",
    isPublished: true,
    content:
      "I use it for calls, messaging and watching videos, and it has covered everything I need. I didn't expect much more from my purchase.",
  },
  {
    id: crypto.randomUUID(),
    userName: "AmandaWhite",
    fullName: "Amanda White",
    product: "iPhone 12 (Refurbished)",
    isPublished: false,
    content:
      "I had a few questions about the device's condition before shipping that I wish were answered in more detail. The order itself arrived in good shape.",
  },
  {
    id: crypto.randomUUID(),
    userName: "ChristopherHarris",
    fullName: "Christopher Harris",
    product: "Nokia 3310",
    isPublished: true,
    content:
      "Bought it as a second phone for calls. I love the nostalgic feel and how simple it is to use.",
  },
  {
    id: crypto.randomUUID(),
    userName: "MeganMartin",
    fullName: "Megan Martin",
    product: "Xiaomi Redmi Note 8",
    isPublished: true,
    content:
      "Got it for light use and it does the job for now. I do have to wait a bit when running several apps at once.",
  },
  {
    id: crypto.randomUUID(),
    userName: "AndrewGarcia",
    fullName: "Andrew Garcia",
    product: "Huawei P50 Pro",
    isPublished: false,
    content:
      "I really like the design, but it took me more time to set up some of the apps I need.",
  },
  {
    id: crypto.randomUUID(),
    userName: "LaurenMartinez",
    fullName: "Lauren Martinez",
    product: "Sony Xperia 1 VI",
    isPublished: true,
    content:
      "I spent a long time choosing a phone and finally went with this model. So far the experience has been very satisfying.",
  },
  {
    id: crypto.randomUUID(),
    userName: "JoshuaRobinson",
    fullName: "Joshua Robinson",
    product: "LG Velvet 2 Pro",
    isPublished: false,
    content:
      "I liked how it looked, which is why I picked it. Finding the accessories I wanted took more effort than I expected.",
  },
  {
    id: crypto.randomUUID(),
    userName: "OliviaClark",
    fullName: "Olivia Clark",
    product: "Google Pixel 9 Pro",
    isPublished: true,
    content:
      "I bought it mostly for travel photos and I'm happy with the shots I've taken so far. The order also arrived within the promised time.",
  },
  {
    id: crypto.randomUUID(),
    userName: "RyanLewis",
    fullName: "Ryan Lewis",
    product: "iPhone 17 Pro Max - Orange",
    isPublished: false,
    content:
      "I love the phone itself, but the color was slightly different from what I saw on my laptop screen. I should have checked it in a store before buying.",
  },
  {
    id: crypto.randomUUID(),
    userName: "HannahLee",
    fullName: "Hannah Lee",
    product: "Samsung Galaxy S24 Ultra",
    isPublished: true,
    content:
      "After a few weeks of use I'm happy with my choice. It suits me since I use my phone a lot, although I still notice the weight.",
  },
  {
    id: crypto.randomUUID(),
    userName: "BrandonWalker",
    fullName: "Brandon Walker",
    product: "Xiaomi Redmi Note 14 Pro",
    isPublished: true,
    content:
      "The phone arrived in perfect condition with good packaging. Ordering was simple; I just wish the shipping status had updated sooner.",
  },
  {
    id: crypto.randomUUID(),
    userName: "SamanthaHall",
    fullName: "Samantha Hall",
    product: "OnePlus 13",
    isPublished: false,
    content:
      "I like using the phone, but I had some trouble transferring data from my old one. In the end a friend helped me get it done.",
  },
  {
    id: crypto.randomUUID(),
    userName: "TylerAllen",
    fullName: "Tyler Allen",
    product: "Oppo Find X8 Pro",
    isPublished: true,
    content:
      "Bought it as a gift and luckily it was a hit. Thanks for confirming the order details with me before shipping.",
  },
  {
    id: crypto.randomUUID(),
    userName: "NatalieYoung",
    fullName: "Natalie Young",
    product: "iPhone 16",
    isPublished: true,
    content:
      "I was a little nervous about buying a phone online at this price, but the order arrived safe and sound. Overall a good experience.",
  },
  {
    id: crypto.randomUUID(),
    userName: "NathanKing",
    fullName: "Nathan King",
    product: "Samsung Galaxy S23",
    isPublished: false,
    content:
      "There was nothing wrong with the phone itself, but my order took longer to ship than I expected. I hope shipping updates improve.",
  },
  {
    id: crypto.randomUUID(),
    userName: "RachelWright",
    fullName: "Rachel Wright",
    product: "Xiaomi Redmi Note 13",
    isPublished: true,
    content:
      "Bought it for my mother, and after increasing the text size she finds it much easier to use. We're happy with our choice for how she uses it.",
  },
  {
    id: crypto.randomUUID(),
    userName: "KevinScott",
    fullName: "Kevin Scott",
    product: "Sony Xperia 1 VI",
    isPublished: true,
    content:
      "I wanted something different from my previous phone and picked this model. I'm still learning the settings, but so far I like it.",
  },
];

export { comments, commentsAllTableHeadRow };
