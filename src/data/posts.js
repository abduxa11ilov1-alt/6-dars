import img1 from "../images/image.jpg";
import img2 from "../images/image2.jpg";
import img3 from "../images/image3.jpg";

export const categories = ["All", "Technology", "Design", "Lifestyle"];

export const coverPresets = [
  { id: "tech", label: "Tech Grid", src: img1 },
  { id: "desk", label: "Minimal Desk", src: img2 },
  { id: "abstract", label: "Color Waves", src: img3 },
];

export const coverMap = {
  tech: img1,
  desk: img2,
  abstract: img3,
};

export function resolvePostImage(post) {
  if (post?.customImage) return post.customImage;
  if (post?.coverKey && coverMap[post.coverKey]) return coverMap[post.coverKey];
  if (post?.image) return post.image;
  return img1;
}

const rawPosts = [
  {
    id: 1,
    title: "The Future of Web Development",
    category: "Technology",
    author: "Aziza Karimova",
    date: "Dec 10, 2026",
    excerpt:
      "Server components, edge runtimes and smarter tooling are changing how we build for the web.",
    status: "Published",
    views: 1240,
    coverKey: "tech",
    content: [
      "Web development is moving faster than ever. Frameworks now render on the server, the edge and the browser, and choosing where code runs has become a design decision.",
      "Tooling has caught up too. Build tools start in milliseconds, type checking happens as you type, and deployment is a single command away.",
      "The result is that small teams can ship products that once needed whole departments. The skill that matters most is knowing what to leave out.",
      "As browsers adopt native APIs for transitions, container queries, and popover interactions, developers can build richer experiences with far less JavaScript.",
    ],
  },
  {
    id: 2,
    title: "Minimal Interiors That Feel Warm",
    category: "Design",
    author: "Jasur Rahimov",
    date: "Dec 6, 2026",
    excerpt:
      "How natural light, texture and a short list of materials make small rooms feel generous.",
    status: "Published",
    views: 860,
    coverKey: "desk",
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
    excerpt:
      "Build a palette with clear roles for actions, surfaces and feedback instead of picking colors by feel.",
    status: "Published",
    views: 640,
    coverKey: "abstract",
    content: [
      "A good palette is a set of decisions. Which color means action? Which means danger? Which stays quiet?",
      "Define each role once, test contrast early and let the rest of the interface inherit from those tokens.",
      "When teams share semantic names instead of raw hex values, updating a theme or adding dark mode becomes calm and predictable.",
    ],
  },
  {
    id: 4,
    title: "Writing Habits That Actually Stick",
    category: "Lifestyle",
    author: "Dilnoza Aliyeva",
    date: "Nov 20, 2026",
    excerpt:
      "Fifteen minutes, the same chair, no editing. A small routine beats a big plan.",
    status: "Published",
    views: 530,
    coverKey: "tech",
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
    excerpt:
      "Layouts, nested routes and Outlet explained with a real project structure.",
    status: "Published",
    views: 970,
    coverKey: "desk",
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
    excerpt:
      "Skip the phone for the first hour and see what changes.",
    status: "Published",
    views: 410,
    coverKey: "abstract",
    content: [
      "The first hour sets the tone. If it starts with notifications, the day is already reacting.",
      "Try tea, a window and nothing else for one week.",
    ],
  },
  {
    id: 7,
    title: "Building Accessible Interfaces",
    category: "Technology",
    author: "Aziza Karimova",
    date: "Dec 18, 2026",
    excerpt:
      "Practical keyboard navigation, focus states, and semantic HTML habits every developer can use.",
    status: "Draft",
    views: 0,
    coverKey: "tech",
    content: [
      "Accessibility starts with native HTML elements. Buttons should be buttons, links should be links, and headings should follow a logical order.",
      "Test every new screen with only your keyboard before calling it done.",
    ],
  },
  {
    id: 8,
    title: "Typography Rules Every Designer Needs",
    category: "Design",
    author: "Jasur Rahimov",
    date: "Dec 15, 2026",
    excerpt:
      "Line height, measure, and font pairing tips that make long articles effortless to read.",
    status: "Draft",
    views: 0,
    coverKey: "desk",
    content: [
      "Good typography is invisible until it breaks. Keep body paragraphs around 60 to 70 characters per line.",
      "Give headings tighter letter spacing and generous top margins so the page breathes naturally.",
    ],
  },
];

export const posts = rawPosts.map((post) => ({
  ...post,
  image: resolvePostImage(post),
}));
