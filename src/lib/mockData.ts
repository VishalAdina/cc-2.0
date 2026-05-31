// Mock data for CampusCollab — realistic placeholder content

export type OpportunityCategory =
  | "Hackathon"
  | "Freelance"
  | "Startup"
  | "Bootcamp"
  | "Open Source";

export type Opportunity = {
  id: string;
  title: string;
  category: OpportunityCategory;
  description: string;
  skills: string[];
  postedBy: string;
  postedAgo: string;
  deadline?: string;
  conductedBy?: string;
  date?: string;
  free?: boolean;
};

export const opportunities: Opportunity[] = [
  {
    id: "o1",
    title: "ML Hackathon 2025 by Google DSC",
    category: "Hackathon",
    description: "48-hour ML hackathon focused on real-world impact. Build a working prototype and pitch to a panel of industry mentors.",
    skills: ["Python", "TensorFlow", "Pandas"],
    postedBy: "Arjun K.",
    postedAgo: "2 days ago",
    deadline: "Oct 18",
  },
  {
    id: "o2",
    title: "Freelance React Developer for SaaS MVP",
    category: "Freelance",
    description: "Looking for a React dev to ship the dashboard for a B2B SaaS MVP. Paid gig — flexible hours, remote.",
    skills: ["React", "TypeScript", "Tailwind"],
    postedBy: "Priya M.",
    postedAgo: "5 hours ago",
  },
  {
    id: "o3",
    title: "Co-founder for Campus Marketplace Startup",
    category: "Startup",
    description: "Building a hyper-local marketplace for campus essentials. Need a technical co-founder who can ship fast.",
    skills: ["Next.js", "Node.js", "Postgres"],
    postedBy: "Ravi T.",
    postedAgo: "1 week ago",
  },
  {
    id: "o4",
    title: "React Bootcamp — Build & Deploy in 5 Days",
    category: "Bootcamp",
    description: "Hands-on bootcamp covering React, hooks, routing, and deployment. Bring a laptop and ship a real app.",
    skills: ["React", "JavaScript"],
    postedBy: "GDSC SRKR",
    postedAgo: "3 days ago",
    conductedBy: "Google DSC SRKR",
    date: "Fri · 4:00 PM",
    free: true,
  },
  {
    id: "o5",
    title: "Contributor for Open Source DX Tool",
    category: "Open Source",
    description: "We're looking for first-time contributors to help with docs, tests, and small features. Great for resume.",
    skills: ["Git", "TypeScript", "Vite"],
    postedBy: "Devhub Org",
    postedAgo: "Just now",
  },
  {
    id: "o6",
    title: "Smart India Hackathon — Form a team",
    category: "Hackathon",
    description: "Looking for 2 more teammates with backend + ML experience for SIH 2025. Problem statement already shortlisted.",
    skills: ["Node.js", "ML", "MongoDB"],
    postedBy: "Sneha R.",
    postedAgo: "1 day ago",
    deadline: "Oct 25",
  },
];

export type Resource = {
  id: string;
  title: string;
  type: "PDF" | "DOC" | "PPT";
  subject: string;
  description: string;
  uploadedBy: string;
  source: "student" | "professor";
  department?: string;
  downloads: number;
  date: string;
};

export const resources: Resource[] = [
  {
    id: "r1",
    title: "Operating Systems — Complete Notes (Unit 1-5)",
    type: "PDF",
    subject: "OS",
    description: "Hand-written notes covering processes, threads, scheduling, memory management, and file systems.",
    uploadedBy: "Arjun K.",
    source: "student",
    downloads: 234,
    date: "Sep 12, 2025",
  },
  {
    id: "r2",
    title: "DBMS Lecture Slides — Normalization Deep Dive",
    type: "PPT",
    subject: "DBMS",
    description: "Slide deck used in class with examples on 1NF through BCNF and dependency preservation.",
    uploadedBy: "Dr. Suresh Babu",
    source: "professor",
    department: "CSE Dept.",
    downloads: 412,
    date: "Aug 30, 2025",
  },
  {
    id: "r3",
    title: "Data Structures — Past 5 Years Question Papers",
    type: "PDF",
    subject: "DSA",
    description: "Compiled question papers with solutions for end-semester exams. Trust me, these repeat.",
    uploadedBy: "Priya M.",
    source: "student",
    downloads: 678,
    date: "Sep 1, 2025",
  },
  {
    id: "r4",
    title: "Computer Networks — TCP/IP Reference",
    type: "DOC",
    subject: "CN",
    description: "Reference document covering OSI vs TCP/IP, congestion control, and routing protocols.",
    uploadedBy: "Dr. Lakshmi Devi",
    source: "professor",
    department: "ECE Dept.",
    downloads: 156,
    date: "Sep 18, 2025",
  },
  {
    id: "r5",
    title: "Machine Learning — Andrew Ng Course Notes",
    type: "PDF",
    subject: "ML",
    description: "Cleaned-up notes from the Coursera ML course. Great for revision before placement interviews.",
    uploadedBy: "Ravi T.",
    source: "student",
    downloads: 891,
    date: "Aug 22, 2025",
  },
  {
    id: "r6",
    title: "Engineering Mathematics — All Formulas",
    type: "PDF",
    subject: "M3",
    description: "Single-page formula sheet for last-minute revision. Probability, calculus, and linear algebra.",
    uploadedBy: "Dr. Ramesh K.",
    source: "professor",
    department: "Math Dept.",
    downloads: 1023,
    date: "Sep 5, 2025",
  },
];

export type EventItem = {
  id: string;
  title: string;
  organizer: string;
  date: string;
  time: string;
  location: string;
  category: "Workshop" | "Hackathon" | "Cultural" | "Sports" | "Webinar";
  description: string;
  registered: number;
  capacity: number;
};

export const events: EventItem[] = [
  {
    id: "e1",
    title: "Intro to System Design",
    organizer: "GDSC SRKR",
    date: "Oct 18, 2025",
    time: "4:00 PM",
    location: "Seminar Hall A",
    category: "Workshop",
    description: "Learn the fundamentals of designing scalable systems. Whiteboard-style session with real interview cases.",
    registered: 78,
    capacity: 120,
  },
  {
    id: "e2",
    title: "HackSRKR — 24hr Hackathon",
    organizer: "CSE Department",
    date: "Oct 25, 2025",
    time: "9:00 AM",
    location: "CS Block",
    category: "Hackathon",
    description: "Annual flagship hackathon with prizes worth ₹50K. Open to all branches.",
    registered: 245,
    capacity: 300,
  },
  {
    id: "e3",
    title: "AI for Everyone — Industry Webinar",
    organizer: "AI Club",
    date: "Oct 22, 2025",
    time: "6:00 PM",
    location: "Online",
    category: "Webinar",
    description: "Speakers from Google, Microsoft, and a YC-backed startup share how they're using AI in production.",
    registered: 156,
    capacity: 500,
  },
  {
    id: "e4",
    title: "Annual Cultural Fest — Spandan",
    organizer: "Cultural Committee",
    date: "Nov 5-7, 2025",
    time: "All day",
    location: "Open Auditorium",
    category: "Cultural",
    description: "Three days of music, dance, drama, and food. Headliner concert on day 3.",
    registered: 890,
    capacity: 2000,
  },
];

export const clubs = [
  { id: "c1", name: "Google DSC SRKR", category: "Tech", members: 240, active: true, description: "Developer Student Club. Workshops, hackathons, and study jams." },
  { id: "c2", name: "AI Club", category: "Tech", members: 180, active: true, description: "Building, learning, and shipping AI projects together." },
  { id: "c3", name: "Cultural Committee", category: "Cultural", members: 320, active: true, description: "Organizers of all major cultural events on campus." },
  { id: "c4", name: "Robotics Society", category: "Tech", members: 95, active: false, description: "Hands-on robotics, IoT, and embedded systems projects." },
  { id: "c5", name: "Sports Council", category: "Sports", members: 410, active: true, description: "Inter-college tournaments, intramurals, and training." },
  { id: "c6", name: "Literary Society", category: "Cultural", members: 145, active: true, description: "Debates, MUNs, creative writing, and book clubs." },
];

export type Conversation = {
  id: string;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
};

export const conversations: Conversation[] = [
  { id: "m1", name: "Arjun Kumar", lastMessage: "Yes, let's pair on the ML model tomorrow.", time: "2m", unread: 2, online: true },
  { id: "m2", name: "Priya Mehta", lastMessage: "Sent the Figma file — check the dashboard tab", time: "1h", unread: 0, online: true },
  { id: "m3", name: "Ravi Teja", lastMessage: "Thanks for the notes! Saved my week.", time: "3h", unread: 0, online: false },
  { id: "m4", name: "Sneha Reddy", lastMessage: "Are you joining the SIH team?", time: "1d", unread: 1, online: false },
  { id: "m5", name: "GDSC SRKR", lastMessage: "Reminder: React Bootcamp this Friday at 4 PM", time: "2d", unread: 0, online: false },
];

export const messagesSample = [
  { id: 1, from: "them", text: "Hey, saw your TeamUP for the ML hackathon!", time: "10:32 AM" },
  { id: 2, from: "them", text: "Are you still looking for someone with backend experience?", time: "10:32 AM" },
  { id: 3, from: "me", text: "Yes! We need someone solid with Node + Postgres. What's your stack?", time: "10:34 AM" },
  { id: 4, from: "them", text: "Node, Express, Postgres. Built 2 production APIs already.", time: "10:35 AM" },
  { id: 5, from: "me", text: "Perfect. Let's hop on a call this evening?", time: "10:36 AM" },
  { id: 6, from: "them", text: "Yes, let's pair on the ML model tomorrow.", time: "10:38 AM" },
];

export const trendingTopics = ["#ReactJS", "#Hackathon2025", "#DSA", "#OpenSource", "#PlacementPrep", "#GenAI", "#Figma"];

export const suggestedConnections = [
  { name: "Karthik Naidu", branch: "CSE · 3rd Year" },
  { name: "Anika Sharma", branch: "ECE · 2nd Year" },
  { name: "Vivek Patel", branch: "IT · 4th Year" },
];

export const leaderboard = [
  { rank: 1, name: "Sneha Reddy", xp: 2840 },
  { rank: 2, name: "Arjun Kumar", xp: 2610 },
  { rank: 3, name: "Priya Mehta", xp: 2490 },
];

export const currentUser = {
  name: "Vishal Reddy",
  college: "SRKR Engineering College",
  branch: "CSE",
  year: "3rd Year",
  location: "Bhimavaram, AP",
  bio: "Full-stack developer · Hackathon enthusiast · Building things that matter.",
  skills: ["React", "Node.js", "TypeScript", "Postgres", "Figma"],
  stats: { projects: 12, achievements: 5, profileViews: 340 },
};

export const projects = [
  { id: "p1", title: "CampusEats", description: "Hyper-local food delivery from campus canteens. 800+ orders in beta.", stack: ["React", "Node.js", "Stripe"], date: "Aug 2025" },
  { id: "p2", title: "NoteShare", description: "Peer-to-peer notes sharing app for engineering students. Backend in Go.", stack: ["Next.js", "Go", "S3"], date: "Jun 2025" },
  { id: "p3", title: "DSA Visualizer", description: "Interactive visualizations for sorting and graph algorithms.", stack: ["React", "D3"], date: "Mar 2025" },
  { id: "p4", title: "AttendanceBot", description: "Telegram bot that pings classmates at 8:55 AM. 200+ active users.", stack: ["Python", "Telegram API"], date: "Jan 2025" },
];

export type CommunityPost = {
  id: string;
  author: string;
  handle: string;
  role: "Student" | "Club" | "Event" | "Alumni";
  time: string;
  content: string;
  likes: number;
  comments: number;
  reposts: number;
  tag?: string;
};

export const communityPosts: CommunityPost[] = [
  { id: "cp1", author: "Arjun Kumar", handle: "@arjunk", role: "Student", time: "12m", content: "Just shipped my first PR to an open source repo 🎉 Hacktoberfest is real, anyone else doing it?", likes: 48, comments: 9, reposts: 3, tag: "#OpenSource" },
  { id: "cp2", author: "GDSC SRKR", handle: "@gdsc_srkr", role: "Club", time: "1h", content: "Reminder: React Bootcamp this Friday at 4 PM in Seminar Hall A. Bring laptops, snacks provided. First 50 to register get stickers 👀", likes: 132, comments: 24, reposts: 18 },
  { id: "cp3", author: "Sneha Reddy", handle: "@snehar", role: "Student", time: "3h", content: "Hot take: DSA practice without timing yourself is just leetcode tourism. Set a 25-min timer.", likes: 215, comments: 42, reposts: 12, tag: "#DSA" },
  { id: "cp4", author: "HackSRKR", handle: "@hacksrkr", role: "Event", time: "5h", content: "Team registrations now OPEN for HackSRKR 2025. ₹50K prize pool, 24hr build, 3 tracks. Link in bio.", likes: 384, comments: 67, reposts: 91, tag: "#Hackathon2025" },
  { id: "cp5", author: "Priya Mehta", handle: "@priyam", role: "Student", time: "8h", content: "Looking for 1 more designer for a SaaS side project. Figma + a bit of Framer. DM me ✨", likes: 22, comments: 14, reposts: 1 },
  { id: "cp6", author: "Ravi Teja", handle: "@ravit", role: "Student", time: "1d", content: "Mock interview tip: always ask 'what's the input size?' before you start coding. Saved me twice this week.", likes: 167, comments: 28, reposts: 9, tag: "#PlacementPrep" },
];

export type Alumni = {
  id: string;
  name: string;
  batch: string;
  branch: string;
  role: string;
  company: string;
  location: string;
  bio: string;
  followers: number;
  open: boolean;
};

export const alumniList: Alumni[] = [
  { id: "al1", name: "Karthik Varma", batch: "2018", branch: "CSE", role: "Senior SWE", company: "Google", location: "Bengaluru", bio: "Ex-Microsoft. I write about system design & interview prep on weekends.", followers: 2340, open: true },
  { id: "al2", name: "Divya Naidu", batch: "2019", branch: "ECE", role: "Product Manager", company: "Razorpay", location: "Bengaluru", bio: "Built 2 startups before joining PM track. Happy to chat about pivoting.", followers: 1820, open: true },
  { id: "al3", name: "Rahul Sastry", batch: "2017", branch: "CSE", role: "Founder", company: "Stealth", location: "San Francisco", bio: "YC W23. Building dev tools. Always happy to mentor first-time founders.", followers: 4120, open: true },
  { id: "al4", name: "Meghana Rao", batch: "2020", branch: "IT", role: "Data Scientist", company: "Swiggy", location: "Hyderabad", bio: "ML in production. Recommender systems & ranking. Open to coffee chats.", followers: 980, open: true },
  { id: "al5", name: "Aditya Paturi", batch: "2016", branch: "EEE", role: "Engineering Manager", company: "Atlassian", location: "Sydney", bio: "From core to software. Ask me about transitioning branches.", followers: 1560, open: false },
  { id: "al6", name: "Lakshmi Pranathi", batch: "2021", branch: "CSE", role: "SDE 2", company: "Amazon", location: "Hyderabad", bio: "Cracked Amazon SDE on first attempt. DSA grind survivor 🏃‍♀️", followers: 3210, open: true },
];

export const alumniRooms = [
  { id: "ar1", name: "Cracking FAANG Interviews", members: 1240, host: "Karthik Varma", topic: "Interview prep" },
  { id: "ar2", name: "Founders Circle", members: 320, host: "Rahul Sastry", topic: "Startups" },
  { id: "ar3", name: "Product Management 101", members: 580, host: "Divya Naidu", topic: "Career switch" },
  { id: "ar4", name: "ML in Production", members: 410, host: "Meghana Rao", topic: "Data science" },
];

export type AttendanceSubject = {
  id: string;
  name: string;
  code: string;
  total: number;
  attended: number;
};

export const attendanceSubjects: AttendanceSubject[] = [
  { id: "s1", name: "Operating Systems", code: "CS3001", total: 42, attended: 38 },
  { id: "s2", name: "Database Management Systems", code: "CS3002", total: 40, attended: 36 },
  { id: "s3", name: "Computer Networks", code: "CS3003", total: 38, attended: 30 },
  { id: "s4", name: "Software Engineering", code: "CS3004", total: 36, attended: 34 },
  { id: "s5", name: "Machine Learning", code: "CS3005", total: 34, attended: 28 },
  { id: "s6", name: "Engineering Mathematics III", code: "MA3001", total: 30, attended: 25 },
];

export type CampusPlace = {
  id: string;
  name: string;
  type: "Block" | "Lab" | "Hall" | "Hostel" | "Food" | "Sports" | "Library";
  code: string;
  floor?: string;
  landmark: string;
  directions: string;
  walkMins: number;
};

export const campusPlaces: CampusPlace[] = [
  { id: "p1", name: "CS Block (Block A)", type: "Block", code: "A", floor: "G-3", landmark: "Behind main gate", directions: "From main gate, walk straight 80m past the fountain. Building on the right.", walkMins: 2 },
  { id: "p2", name: "ECE Block (Block B)", type: "Block", code: "B", floor: "G-3", landmark: "Next to CS Block", directions: "Take the path between CS Block and library. Block B is on your left.", walkMins: 3 },
  { id: "p3", name: "Central Library", type: "Library", code: "LIB", floor: "G-2", landmark: "Center of campus", directions: "From main gate, take the left path. Library is the glass building.", walkMins: 4 },
  { id: "p4", name: "Seminar Hall A", type: "Hall", code: "SH-A", floor: "1st Floor, Block A", landmark: "Inside CS Block", directions: "Enter CS Block, take stairs to 1st floor. End of corridor on the right.", walkMins: 3 },
  { id: "p5", name: "AI/ML Lab", type: "Lab", code: "LAB-12", floor: "2nd Floor, Block A", landmark: "Inside CS Block", directions: "CS Block, 2nd floor. Lab 12 is the second door on the left.", walkMins: 4 },
  { id: "p6", name: "Open Auditorium", type: "Hall", code: "AUD", landmark: "South campus", directions: "Walk past the canteen and cross the basketball court. Auditorium is straight ahead.", walkMins: 6 },
  { id: "p7", name: "Main Canteen", type: "Food", code: "CAN", landmark: "Center of campus", directions: "Across from the library, next to the open ground.", walkMins: 4 },
  { id: "p8", name: "Boys Hostel Block 3", type: "Hostel", code: "BH-3", landmark: "North campus", directions: "From main gate, take the right path past the ground. 5 min walk.", walkMins: 5 },
  { id: "p9", name: "Sports Complex", type: "Sports", code: "SPC", landmark: "South campus", directions: "Walk past the auditorium. Indoor stadium and gym are on the left.", walkMins: 7 },
  { id: "p10", name: "Robotics Lab", type: "Lab", code: "LAB-7", floor: "Ground floor, Block B", landmark: "Inside ECE Block", directions: "Enter ECE Block, lab is the first door on the right.", walkMins: 4 },
];

export const achievements = [
  { id: "a1", name: "Smart India Hackathon 2024", description: "Winner — National finals", category: "winner", date: "Dec 2024" },
  { id: "a2", name: "GDSC Solution Challenge", description: "Top 100 globally", category: "winner", date: "Jul 2024" },
  { id: "a3", name: "AWS Certified Cloud Practitioner", description: "Certification earned", category: "skill", date: "May 2024" },
  { id: "a4", name: "Hacktoberfest 2024", description: "Completed all 6 PRs", category: "community", date: "Oct 2024" },
  { id: "a5", name: "TechFest Speaker", description: "Talk on Web Performance", category: "participant", date: "Feb 2025" },
];
