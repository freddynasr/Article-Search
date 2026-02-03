export interface Article {
  id: string;
  title: string;
  desc: string;
}

export const ARTICLES: Article[] = [
  {
    id: "1",
    title: "Getting Started with React",
    desc:
      "React is a JavaScript library for building user interfaces. Learn how to create components, manage state, and build interactive applications with React's declarative approach.",
  },
  {
    id: "2",
    title: "Introduction to TypeScript",
    desc:
      "TypeScript adds static typing to JavaScript, helping you catch errors early and improve code quality. This guide covers types, interfaces, and best practices for TypeScript development.",
  },
  {
    id: "3",
    title: "CSS Flexbox and Grid Layout",
    desc:
      "Modern CSS layout techniques like Flexbox and Grid make it easy to create responsive designs. Understand how to align items, create flexible layouts, and build complex page structures.",
  },
  {
    id: "4",
    title: "Web Performance Optimization",
    desc:
      "Improve your website's load time and responsiveness. Explore techniques such as code splitting, lazy loading, image optimization, and caching strategies for better performance.",
  },
  {
    id: "5",
    title: "Building RESTful APIs",
    desc:
      "REST APIs provide a standard way for applications to communicate. Learn about HTTP methods, status codes, and design principles for building scalable and maintainable APIs.",
  },
  {
    id: "6",
    title: "Introduction to Next.js",
    desc:
      "Next.js is a React framework that enables server-side rendering and static site generation. Discover file-based routing, API routes, and deployment options with Vercel.",
  },
  {
    id: "7",
    title: "State Management in Frontend Applications",
    desc:
      "Managing state effectively is crucial for complex applications. Compare approaches like React Context, Redux, and Zustand to choose the right solution for your project.",
  },
  {
    id: "8",
    title: "Testing JavaScript and React",
    desc:
      "Write reliable tests with Jest and React Testing Library. Learn unit testing, integration testing, and how to test user interactions and asynchronous code.",
  },
];
