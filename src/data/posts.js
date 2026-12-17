import img1 from "../images/image.jpg";
import img2 from "../images/image2.jpg";
import img3 from "../images/image3.jpg";

export const categories = ["All", "Technology", "Design", "Lifestyle"];

const rawPosts = [
  {
    id: 1,
    title: "The Future of Web Development",
    category: "Technology",
    author: "Aziza Karimova",
    date: "Dec 10, 2026",
    excerpt: "Server components, edge runtimes and smarter tooling are changing how we build for the web.",
    status: "Published",
    views: 1240,
    content: [
      "Web development is moving faster than ever. Frameworks now render on the server, the edge and the browser, and choosing where code runs has become a design decision.",
      "Tooling has caught up too. Build tools start in milliseconds, type checking happens as you type, and deployment is a single command away.",
      "The result is that small teams can ship products that once needed whole departments. The skill that matters most is knowing what to leave out.",
    ],
  },
  {
    id: 2,
    title: "Minimal Interiors That Feel Warm",
    category: "Design",
    author: "Jasur Rahimov",
    date: "Dec 6, 2026",
    excerpt: "How natural light, texture and a short list of materials make small rooms feel generous.",
    status: "Published",
    views: 860,
    content: [
      "A minimal room is not an empty room. It is a room where every object earns its place.",
      "Start with light. Move furniture away from windows, choose sheer curtains and let the day do the decorating.",
      "Then pick two or three materials, such as oak, linen and matte steel, and repeat them everywhere.",
    ],
  },
  {
    id: 3,
    title: "Color Systems for Real Products",
    category: "Design",
    author: "Aziza Karimova",
    date: "Nov 28, 2026",
    excerpt: "Build a palette with clear roles for actions, surfaces and feedback instead of picking colors by feel.",
    status: "Draft",
    views: 0,
    content: [
      "A good palette is a set of decisions. Which color means action? Which means danger? Which stays quiet?",
      "Define each role once, test contrast early and let the rest of the interface inherit from those tokens.",
    ],
  },
  {
    id: 4,
    title: "Writing Habits That Actually Stick",
    category: "Lifestyle",
    author: "Dilnoza Aliyeva",
    date: "Nov 20, 2026",
    excerpt: "Fifteen minutes, the same chair, no editing. A small routine beats a big plan.",
    status: "Published",
    views: 530,
    content: [
      "Most writing routines fail because they are too ambitious. Shrink yours until it feels almost silly.",
      "Write for fifteen minutes at the same time every day, and do not edit until the timer ends.",
    ],
  },
  {
    id: 5,
    title: "React Router Without the Confusion",
    category: "Technology",
    author: "Jasur Rahimov",
    date: "Nov 14, 2026",
    excerpt: "Layouts, nested routes and Outlet explained with a real project structure.",
    status: "Published",
    views: 970,
    content: [
      "Nested routes let a layout stay on screen while the page inside it changes.",
      "Put the shared parts, like the navbar and footer, in a layout component and render an Outlet where the page goes.",
    ],
  },
  {
    id: 6,
    title: "Slow Mornings, Better Days",
    category: "Lifestyle",
    author: "Dilnoza Aliyeva",
    date: "Nov 2, 2026",
    excerpt: "Skip the phone for the first hour and see what changes.",
    status: "Draft",
    views: 0,
    content: [
      "The first hour sets the tone. If it starts with notifications, the day is already reacting.",
      "Try tea, a window and nothing else for one week.",
    ],
  },
];

const covers = [img1, img2, img3];

export const posts = rawPosts.map((post, i) => ({
  ...post,
  image: covers[i % covers.length],
}));