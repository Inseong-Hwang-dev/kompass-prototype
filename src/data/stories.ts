export interface Story {
  id: string;
  title: string;
  excerpt: string;
  category: "Making Of" | "Spotlight" | "Interview" | "Update";
  image: string;
  date: string;
  readMinutes: number;
  body: string[];
  featured?: boolean;
}

export const STORIES: Story[] = [
  {
    id: "making-pinkmap",
    title: "How we're building Kompass, a map of Melbourne's Korean businesses",
    excerpt:
      "From planning to design to data collection — the story behind Melbourne's Korean business map.",
    category: "Making Of",
    image: "bbq-1",
    date: "2026-06-13",
    readMinutes: 5,
    featured: true,
    body: [
      "Kompass started with a simple wish: \"I want to see, at a glance, which Korean businesses in Melbourne are worth visiting right now.\"",
      "What sets it apart from searching 'Korean restaurant' on Google Maps is content and story. Rather than plain search results, it curates \"places worth visiting\" from an editorial point of view.",
      "The design follows a Mobile First principle. Every element on screen should connect to a user need, and each screen should make the single next action clear.",
      "Data is managed as a static businesses.json file, allowing quarterly updates without any code changes.",
    ],
  },
  {
    id: "first-timer-korean-food",
    title: "New to Korean food? 5 places for beginners",
    excerpt: "A starter guide for anyone unsure where to go or what to order.",
    category: "Spotlight",
    image: "korean-1",
    date: "2026-06-10",
    readMinutes: 4,
    body: [
      "A beginner-friendly list for Melbourne locals curious about Korean food but haven't tried it yet.",
      "If it's your first time, start with something familiar like bibimbap or gimbap rather than BBQ.",
      "Check each business's detail page for recommended menu items, spice level, and price range.",
    ],
  },
  {
    id: "best-k-beauty-salons",
    title: "Best Korean-speaking hair salons in Melbourne",
    excerpt: "Salons that understand Korean perms and Korean-style cuts.",
    category: "Spotlight",
    image: "beauty-1",
    date: "2026-06-08",
    readMinutes: 3,
    body: [
      "A curated list of Korean-speaking salons for anyone who wants the treatment they're after without a language barrier.",
      "Check each listing for services offered and booking options (phone / KakaoTalk / link).",
    ],
  },
  {
    id: "settle-starter-pack",
    title: "A starter pack for newly arrived Koreans",
    excerpt: "Korean marts, salons, clinics, gyms — everything to get settled, in one place.",
    category: "Update",
    image: "mart-1",
    date: "2026-06-05",
    readMinutes: 4,
    body: [
      "A curated bundle of Korean businesses to help students and new arrivals get settled in Melbourne.",
      "All categories are organized under a single system so everything is easy to explore.",
    ],
  },
];

export const getStory = (id: string) => STORIES.find((s) => s.id === id);
