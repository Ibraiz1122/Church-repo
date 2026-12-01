export type FundId = "general" | "charity" | "mission" | "youth" | "restoration";
export type MinistryId = FundId | "worship";

export const site = {
  name: "Church of Innocent Sinners",
  mission: "A place to come as you are, find grace, and make room for others.",
  navLinks: [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Ministries", to: "/ministries" },
    { label: "Contact", to: "/contact" },
  ] as const,
  pageLinks: [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Ministries", to: "/ministries" },
    { label: "Give", to: "/give" },
    { label: "Contact", to: "/contact" },
  ] as const,
  scriptureLine: "Give, and it shall be given unto you.",
  scriptureCitation: "Luke 6:38",
  donationNote: "Every gift is handled with care and used for the work of this church.",
  footerPolicy: ["Privacy Policy", "Terms"] as const,
  socialLinks: [
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
  ] as const,
};

export const homeContent = {
  eyebrow: "A church for ordinary people",
  title: "There is room for you here.",
  introduction:
    "Come with your questions, your hope, or just as you are. We will make room at the table.",
  visitButton: "Plan your visit",
  aboutTitle: "A little grace goes a long way.",
  aboutCopy:
    "We are a small church learning to live the way Jesus taught: with open hands, honest hearts, and care for our neighbours.",
  aboutLink: "Learn about us",
  ministriesTitle: "Care made practical.",
  ministriesIntro: "A little of what we do together, and a place for you in it.",
  givingTitle: "Your gift makes room for hope.",
  givingIntro:
    "Small, faithful gifts help keep the doors open and care moving outward.",
  givingUses: [
    { percent: "45%", title: "Care nearby", description: "Food, support, and practical help for neighbours." },
    { percent: "30%", title: "A place to gather", description: "Worship, welcome, and the upkeep of our shared home." },
    { percent: "25%", title: "Hope beyond us", description: "Local partnerships and mission work beyond our walls." },
  ],
  eventsTitle: "Coming together soon.",
  quote: "“Come to me, all who are weary and carrying heavy burdens, and I will give you rest.”",
  quoteCitation: "Matthew 11:28",
};

export const serviceTimes = [
  { day: "Sunday", time: "10:00 am", gathering: "Morning worship" },
  { day: "Wednesday", time: "6:30 pm", gathering: "Evening prayer" },
  { day: "Saturday", time: "9:00 am", gathering: "Community breakfast" },
] as const;

export const upcomingEvents = [
  { date: "Jan 10, 2027", title: "A table for everyone", description: "Share a warm meal and good company after worship." },
  { date: "Jan 17, 2027", title: "Neighbourhood pantry", description: "Help prepare food parcels for families nearby." },
  { date: "Jan 24, 2027", title: "Quiet morning", description: "A little time for reflection, tea, and conversation." },
] as const;

export const ministries: ReadonlyArray<{
  id: MinistryId;
  title: string;
  summary: string;
  description: string;
  imageLabel: string;
  homeImageLabel: string;
  tone: "blue" | "wine" | "forest" | "ochre";
}> = [
  {
    id: "worship",
    title: "Worship",
    summary: "A quiet place to pray, sing, and begin again.",
    description:
      "Our worship is simple and open-hearted. There is room for silence, familiar hymns, new questions, and the grace of beginning again.",
    imageLabel: "Photo: congregation gathering for worship",
    homeImageLabel: "Photo: a quiet moment in worship",
    tone: "blue",
  },
  {
    id: "charity",
    title: "Charity",
    summary: "Practical care, offered with dignity.",
    description:
      "We share meals, prepare food parcels, and meet everyday needs with respect. No one should have to carry a hard season alone.",
    imageLabel: "Photo: volunteers preparing a shared meal",
    homeImageLabel: "Photo: neighbours sharing a meal",
    tone: "wine",
  },
  {
    id: "mission",
    title: "Mission",
    summary: "Hope that reaches beyond our own walls.",
    description:
      "We work alongside trusted local partners to bring patient, practical care to the wider community and the places that need it most.",
    imageLabel: "Photo: church volunteers serving the community",
    homeImageLabel: "Photo: hands at work in the community",
    tone: "forest",
  },
  {
    id: "restoration",
    title: "Restoration",
    summary: "A gentle way forward through difficult days.",
    description:
      "We make space for people rebuilding after loss, loneliness, or change. Listening comes first; companionship follows at your pace.",
    imageLabel: "Photo: friends talking over tea",
    homeImageLabel: "Photo: conversation over a cup of tea",
    tone: "ochre",
  },
  {
    id: "youth",
    title: "Youth",
    summary: "A steady, welcoming place for young people.",
    description:
      "Young people can ask honest questions, learn through service, and find trusted adults who will listen without judgement.",
    imageLabel: "Photo: young people sharing an activity",
    homeImageLabel: "Photo: young people learning together",
    tone: "blue",
  },
];

export const aboutContent = {
  eyebrow: "A little about us",
  title: "We are learning to love well.",
  introduction:
    "The Church of Innocent Sinners is a small, hopeful community. We believe grace is not something you have to earn.",
  storyTitle: "A church with the door open.",
  storyParagraphs: [
    "We began with a simple wish: to make a place where people could bring their whole selves. Not a polished version. Not a finished story. Just the truth of where they are.",
    "Today, we gather to worship, share what we have, and care for our neighbours. We do not have all the answers. We do believe that no one should have to look for hope alone.",
  ],
  beliefsTitle: "What we try to hold close.",
  beliefs: [
    { title: "Grace comes first", body: "We believe every person is worthy of welcome, before they have anything to prove or explain." },
    { title: "Faith is lived together", body: "Prayer matters, and so does a meal shared, a hard truth heard, or a neighbour helped." },
    { title: "Questions belong here", body: "We make room for doubt and discovery. Faith can grow at its own pace." },
    { title: "Care should be practical", body: "Love takes shape in the everyday things we do for one another and for our wider community." },
  ],
  leadersTitle: "People who help hold the door open.",
  leadersIntro: "Our leaders are fellow travellers, here to listen, serve, and walk alongside.",
  closing: "However you found your way here, you are welcome.",
};

export const leaders = [
  { name: "Daniel Mercer", role: "Pastor", imageLabel: "Portrait placeholder: Pastor Daniel Mercer" },
  { name: "Miriam Hale", role: "Community care", imageLabel: "Portrait placeholder: Miriam Hale" },
  { name: "Samuel Rahim", role: "Worship and prayer", imageLabel: "Portrait placeholder: Samuel Rahim" },
] as const;

export const givingContent = {
  eyebrow: "A generous life, at your pace",
  title: "Give with a willing heart.",
  introduction:
    "Your gift helps us worship, care for neighbours, and keep a welcoming place open. Give once or choose a monthly gift.",
  amounts: [500, 1000, 2500, 5000, 10000] as const,
  funds: [
    { id: "general", label: "General fund" },
    { id: "charity", label: "Charity" },
    { id: "mission", label: "Mission" },
    { id: "youth", label: "Youth" },
    { id: "restoration", label: "Restoration" },
  ] as const,
  dedicationLabel: "In memory or in honour of",
  nameLabel: "Your name",
  emailLabel: "Email for your receipt",
  trustNote:
    "This is a demonstration form. No payment is collected and no personal details are sent.",
  prayerTitle: "A quiet prayer of thanks",
  prayer:
    "God of every good gift, receive what we offer with gratitude. Let it become welcome, care, and hope for someone who needs it. Amen.",
  faqTitle: "A few things you may be wondering",
  faqs: [
    { question: "Will I receive a receipt?", answer: "In a live giving service, a receipt would be sent to the email address you provide. This sample form does not collect or store your details." },
    { question: "Can I change a monthly gift?", answer: "A future payment service would let you update or stop a monthly gift. No recurring payment is created from this demonstration." },
    { question: "Can I give by bank transfer?", answer: "Please contact the church for bank transfer details. We have not published account information on this sample site." },
  ],
};

export const contactContent = {
  eyebrow: "We would be glad to hear from you",
  title: "There is always time to talk.",
  introduction:
    "Ask a question, plan a visit, or simply say hello. We will meet you with care.",
  formTitle: "Send us a message",
  nameLabel: "Your name",
  emailLabel: "Email address",
  subjectLabel: "What would you like to talk about?",
  messageLabel: "Your message",
  subjects: ["Planning a visit", "Prayer or pastoral care", "Community support", "Something else"],
  addressLabel: "Address",
  address: "Austin, TX, United States",
  phoneLabel: "Phone",
  phone: "+1 (512) 555-0140",
  emailLabelContact: "Email",
  email: "hello@innocentsinners.example",
  officeHoursLabel: "Office hours",
  officeHours: "Monday–Friday, 9:00 am–4:00 pm",
  mapImageLabel: "Map placeholder: Austin, Texas",
  mapAlt: "Placeholder map for the church's sample Austin location",
};

export const serviceSummary = {
  title: "Gather with us",
  description: "You are welcome at any of our weekly gatherings.",
};