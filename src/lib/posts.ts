import type { BlogPost } from '@/types/blog';

export const mockPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Hey! Getting Started with Next.js 16',
    summary: 'Learn how to build modern web applications with the latest Next.js features including App Router and Server Components.',
    content: `Next.js 14 represents a significant leap forward in web development, introducing powerful features that make building modern applications more efficient and performant than ever before.

The App Router is one of the most revolutionary changes in Next.js 14. Unlike the traditional pages router, the App Router uses a file-system based router built on top of React Server Components, which allows for better performance and more flexible layouts.

Server Components are a game-changer for web development. They run exclusively on the server, meaning they have direct access to backend resources and can handle heavy data processing without shipping unnecessary JavaScript to the client. This results in faster load times and better user experiences.

Another key feature is the improved streaming support. Next.js 14 can stream UI from the server to the client, allowing users to see and interact with parts of the page while other parts are still loading. This creates a perceived performance improvement that keeps users engaged.

The new routing system also supports layouts, loading states, and error boundaries at the route level. This means you can define consistent layouts across your application, show loading UI while data is being fetched, and gracefully handle errors without disrupting the user experience.

To get started with Next.js 14, you'll want to familiarize yourself with these new concepts and gradually migrate your existing applications. The transition might seem daunting at first, but the benefits in terms of performance, developer experience, and maintainability are well worth the effort.`,
    slug: 'getting-started-nextjs-14',
    publishedAt: '2024-01-15',
    featured: true,
  },
  {
    id: '2',
    title: 'TypeScript Best Practices',
    summary: 'Essential TypeScript patterns and practices for writing type-safe and maintainable code.',
    content: `TypeScript has become an essential tool for modern JavaScript development, providing static type checking that catches errors before they reach production. However, to truly leverage TypeScript's power, you need to follow best practices that ensure your code is both type-safe and maintainable.

One of the most important practices is to avoid using the 'any' type. While it might be tempting to use 'any' when you're unsure about a type, this defeats the purpose of TypeScript. Instead, use 'unknown' for values that you don't know the type of yet, and then use type guards to narrow down the type.

Interface vs type aliases is another common consideration. While they're often interchangeable, interfaces are generally preferred for object shapes that might be extended, while type aliases are better for unions, intersections, and more complex types.

Generics are TypeScript's way of creating reusable, type-safe components. When used properly, they can significantly reduce code duplication while maintaining type safety. The key is to use meaningful generic parameter names and provide appropriate constraints.

Type inference is one of TypeScript's most powerful features, but it's important to know when to be explicit. Let TypeScript infer types when the context is clear, but be explicit about function return types and public API surfaces to ensure better documentation and catch potential errors.

Error handling in TypeScript requires special attention. Always type your error handling properly, and consider using discriminated unions for error types to ensure you're handling all possible error cases.

Finally, make use of TypeScript's utility types like 'Partial', 'Pick', 'Omit', and 'Record' to create new types based on existing ones. These utility types can significantly reduce boilerplate and make your type definitions more maintainable.

By following these best practices, you'll write TypeScript code that is not only type-safe but also more maintainable, readable, and robust.`,
    slug: 'typescript-best-practices',
    publishedAt: '2024-01-10',
  },
  {
    id: '3',
    title: 'Building Responsive Layouts with Tailwind CSS',
    summary: 'Master responsive design using Tailwind CSS utility classes and modern CSS techniques.',
    content: `Responsive design is no longer optional in modern web development. With users accessing websites from devices of all sizes, creating layouts that adapt seamlessly to different screen sizes is crucial. Tailwind CSS has emerged as a powerful tool for building responsive designs efficiently.

The mobile-first approach is fundamental to responsive design with Tailwind. By default, all utility classes in Tailwind are unscoped, meaning they apply at all breakpoints. You then add breakpoint prefixes like 'md:', 'lg:', and 'xl:' to apply styles at larger screen sizes. This approach ensures your design works on mobile first and progressively enhances for larger screens.

Tailwind's breakpoint system is designed around common device widths. The 'sm' breakpoint applies at 640px and up, 'md' at 768px and up, 'lg' at 1024px and up, 'xl' at 1280px and up, and '2xl' at 1536px and up. This range covers most devices you'll encounter in practice.

Grid layouts are particularly powerful in Tailwind. The grid system allows you to create complex layouts that adapt to different screen sizes easily. You can combine grid-cols utilities with responsive prefixes to create layouts that go from a single column on mobile to multiple columns on desktop.

Flexbox is another essential tool for responsive layouts. Tailwind provides comprehensive flexbox utilities that let you create flexible layouts that adapt to their content. This is particularly useful for navigation bars, card layouts, and form layouts.

Container queries are a newer addition to responsive design, and Tailwind supports them through plugins. Container queries allow components to respond to their own size rather than the viewport size, which is perfect for creating truly reusable components.

When building responsive layouts, it's important to test at various screen sizes. Use your browser's developer tools to simulate different devices, and consider using tools like Chrome's device mode to test on actual device dimensions.

Remember that responsive design isn't just about layout. Typography, spacing, and interactive elements should also adapt to different screen sizes. Tailwind's responsive utilities work with all utility classes, making it easy to create truly responsive experiences.

By mastering these responsive design techniques with Tailwind CSS, you'll create websites that provide excellent user experiences across all devices and screen sizes.`,
    slug: 'responsive-layouts-tailwind',
    publishedAt: '2024-01-05',
  },
  {
    id: '4',
    title: 'React Hooks Deep Dive',
    summary: 'Understanding advanced React Hooks patterns and how to build custom hooks for reusable logic.',
    content: `React Hooks have revolutionized how we write React components, allowing us to use state and other React features without writing a class. While basic hooks like useState and useEffect are well-known, mastering advanced hook patterns can take your React development to the next level.

Custom hooks are one of the most powerful features of React Hooks. They allow you to extract component logic into reusable functions. A custom hook is a JavaScript function whose name starts with "use" and that can call other hooks. This simple convention enables powerful patterns for sharing logic between components.

The useReducer hook is often overlooked but is incredibly powerful for managing complex state. While useState is great for simple state, useReducer shines when you have complex state transitions or when the next state depends on the previous state. It's particularly useful for implementing state machines or managing form state.

The useContext hook provides a way to pass data through the component tree without having to pass props down manually at every level. When combined with useReducer, it creates a powerful pattern for managing global application state without external libraries.

The useMemo and useCallback hooks are optimization tools that can significantly improve performance in React applications. useMemo memoizes expensive calculations, while useCallback memoizes function references. Understanding when and how to use these hooks is crucial for building performant React applications.

The useRef hook is more than just for accessing DOM elements. It's also useful for persisting values across renders without causing re-renders. This makes it perfect for storing mutable values that you don't want to trigger re-renders when they change.

Advanced patterns like the useFetch hook for API calls, the useLocalStorage hook for browser storage, and the useDebounce hook for performance optimization demonstrate the power of custom hooks. These patterns encapsulate complex logic into simple, reusable functions.

When building custom hooks, it's important to follow best practices. Always start your hook name with "use", follow the rules of hooks, and consider the hook's API carefully. A well-designed custom hook should be intuitive to use and handle edge cases gracefully.

By mastering these advanced React Hooks patterns, you'll write more maintainable, reusable, and performant React code. The composition model of hooks allows for powerful abstractions while keeping the API simple and predictable.`,
    slug: 'react-hooks-deep-dive',
    publishedAt: '2023-12-28',
  },
];
