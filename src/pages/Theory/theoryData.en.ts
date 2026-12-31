import type {
  TheoryCategoryId,
  TheoryTopicId,
  TheoryTopicText,
} from './theoryData';

// Typed by id: a missing or unknown translation is a compile error
export const categoryTitlesEn: Record<TheoryCategoryId, string> = {
  'html-css': 'HTML / CSS',
  javascript: 'JavaScript / TypeScript',
  react: 'React',
  backend: 'Backend / Node',
  transversal: 'Cross-cutting / Others',
  interview: 'Interview / soft skills',
};

export const topicsEn: Record<TheoryTopicId, TheoryTopicText> = {
  // HTML / CSS
  'semantic-html': {
    title: 'Semantic HTML',
    summary:
      'Using meaningful tags so that browsers, search engines and screen readers can understand the content.',
    bullets: [
      'header, nav, main, article, section, aside and footer instead of generic divs.',
      'A single main per page and h1 to h6 headings in logical order.',
      'Prefer a native element (button, a) over ARIA.',
    ],
  },
  'data-attributes': {
    title: 'Data attributes',
    summary:
      'data-* attributes store custom data in the HTML without cluttering the DOM with made-up attributes.',
    bullets: [
      'Read them in JS with element.dataset (data-user-id → dataset.userId).',
      'They work as CSS selectors: [data-state="open"].',
      'They are strings: convert types when reading them.',
    ],
  },
  'box-model': {
    title: 'CSS box model',
    summary:
      'Every element is a box made up of content, padding, border and margin.',
    bullets: [
      'box-sizing: border-box includes padding and border in the width.',
      'Margin is the outer space and can collapse with siblings or parents.',
      'Applying border-box globally avoids sizing surprises.',
    ],
  },
  flexbox: {
    title: 'Flexbox',
    summary:
      'One-dimensional layout for aligning and distributing items in a row or column.',
    bullets: [
      'justify-content aligns along the main axis; align-items along the cross axis.',
      'flex-grow, flex-shrink and flex-basis control how children grow or shrink.',
      'gap is the modern way to space items.',
    ],
  },
  'css-grid': {
    title: 'CSS Grid',
    summary: 'Two-dimensional layout with explicit rows and columns.',
    bullets: [
      'grid-template-columns with fr and repeat(auto-fit, minmax(...)) for responsive layouts.',
      'grid-template-areas names regions to make the layout readable.',
      'Use Grid for page structure and Flexbox for components.',
    ],
  },
  position: {
    title: 'Position: static, relative, absolute, fixed',
    summary:
      'How an element is positioned relative to the document flow and its ancestors.',
    bullets: [
      'static is the default; relative offsets the element without removing it from the flow.',
      'absolute is positioned relative to the nearest positioned ancestor.',
      'fixed is positioned relative to the viewport and does not move on scroll. sticky sticks while scrolling.',
    ],
  },
  'media-queries': {
    title: 'Media queries and viewport',
    summary: 'Adapting the design to different screen widths.',
    bullets: [
      'The viewport meta tag is required so that mobile devices do not scale the page.',
      'Mobile-first approach with min-width at each breakpoint.',
      'Container queries adapt a component to its container, not to the viewport.',
    ],
  },
  'cascade-specificity': {
    title: 'Cascade and specificity',
    summary:
      'How the browser decides which rule applies when several match.',
    bullets: [
      'Order: origin, importance, specificity and order in the file.',
      'Layers (@layer) let you control the order without raising specificity.',
      'Avoid !important except in very specific cases.',
    ],
  },

  // JavaScript / TypeScript
  'scope-hoisting': {
    title: 'Scope and hoisting',
    summary:
      'Where a variable exists and when it is declared in memory before the code runs.',
    bullets: [
      'var is function-scoped and is hoisted with the value undefined.',
      'let and const are block-scoped and cannot be used before they are declared (TDZ).',
      'Function declarations are fully hoisted.',
    ],
  },
  closures: {
    title: 'Closures',
    summary:
      'A function remembers the variables of the environment where it was created.',
    bullets: [
      'Useful for private counters, memoization and factories.',
      'The classic problem of var inside a loop with setTimeout.',
      'Watch out for closures that retain memory unnecessarily.',
    ],
  },
  'higher-order-functions': {
    title: 'Higher-order functions',
    summary:
      'Functions that take functions as arguments or return another function.',
    bullets: [
      'The basis of Express or Fastify middlewares, hooks and debounce / throttle.',
      'map, filter and reduce are higher-order functions.',
      'They let you separate logic from configuration.',
    ],
  },
  'event-loop': {
    title: 'Event loop',
    summary: 'How asynchronous code runs and in what order tasks execute.',
    bullets: [
      'Call stack, macrotask queue (setTimeout) and microtask queue (promises).',
      'Microtasks are drained before the next macrotask.',
      'Blocking the call stack for a long time freezes the interface.',
    ],
  },
  promises: {
    title: 'Promises',
    summary:
      'An object representing a value that will be available in the future.',
    bullets: [
      'States: pending, fulfilled and rejected.',
      'then chains transformations; catch captures errors; finally always runs.',
      'Returning a promise inside then avoids nesting.',
    ],
  },
  'async-await': {
    title: 'async / await',
    summary: 'Syntax for writing asynchronous code as if it were sequential.',
    bullets: [
      'An async function always returns a promise.',
      'Handle errors with try / catch.',
      'await in series waits one by one; to run in parallel, start them all first.',
    ],
  },
  'promise-combinators': {
    title: 'Promise.all, allSettled, race and any',
    summary: 'Combinators for working with several promises at once.',
    bullets: [
      'Promise.all fails if one fails; allSettled returns the status of all of them.',
      'Promise.race settles with the first to finish; any with the first to fulfill.',
      'Choose based on whether a partial failure is acceptable.',
    ],
  },
  destructuring: {
    title: 'Destructuring',
    summary:
      'Extracting values from objects and arrays into variables in a single line.',
    bullets: [
      'You can rename properties and assign default values.',
      'It works in function parameters and in loops.',
      'Nested destructuring can make code hard to read.',
    ],
  },
  'spread-rest': {
    title: 'Spread and rest',
    summary: 'The ... operator, used to expand values or group them.',
    bullets: [
      'Spread copies and combines arrays and objects without mutating the originals.',
      'Rest gathers the remaining parameters or properties into an array or object.',
      'The copy is shallow: nested objects are shared.',
    ],
  },
  'object-iteration': {
    title: 'Object.keys, values and entries',
    summary: "Methods for iterating over an object's own properties.",
    bullets: [
      'keys returns the keys, values the values and entries [key, value] pairs.',
      'They only include own enumerable properties.',
      'Combine with map or for...of to iterate over objects.',
    ],
  },
  'object-building': {
    title: 'Object.fromEntries and Object.assign',
    summary: 'Building objects from pairs or combining several objects.',
    bullets: [
      'fromEntries is the inverse of entries.',
      'assign copies properties into the first argument, which is mutated.',
      'To avoid mutation: Object.assign({}, a, b) or spread.',
    ],
  },
  'map-set': {
    title: 'Map and Set',
    summary: 'Collections with keys of any type and unique values.',
    bullets: [
      'Map accepts any type as a key and preserves insertion order.',
      'Set stores unique values, useful for removing duplicates.',
      'Key lookup is O(1) on average, better than an object for dynamic data.',
    ],
  },
  'default-rest-params': {
    title: 'Default and rest parameters',
    summary: 'Fallback values and variable parameters in functions.',
    bullets: [
      'A default only applies when the argument is undefined.',
      'The rest parameter ...args receives the remaining arguments as an array.',
      'Defaults can reference earlier parameters.',
    ],
  },
  'bind-call-apply': {
    title: 'bind, call and apply',
    summary: 'Explicitly controlling the value of this in a function.',
    bullets: [
      'call invokes with separate arguments; apply with an array.',
      'bind returns a new function with this fixed.',
      'Arrow functions do not have their own this.',
    ],
  },
  'optional-chaining': {
    title: 'Optional chaining and nullish coalescing',
    summary:
      'Accessing properties that may not exist without errors, and providing default values.',
    bullets: [
      'obj?.prop and fn?.() short-circuit the chain on null or undefined.',
      '?? uses the default value only for null or undefined.',
      '|| also replaces 0, "" and false, which can be a bug.',
    ],
  },
  'ts-generics': {
    title: 'TypeScript: generics',
    summary:
      'Writing reusable functions and types that preserve type information.',
    bullets: [
      'Generics with constraints (extends) and default values.',
      'A generic function infers the type from its arguments.',
      'Avoid any: use unknown and narrow it.',
    ],
  },
  'ts-utility-types': {
    title: 'TypeScript: utility types',
    summary: 'Built-in types for transforming other types.',
    bullets: [
      'Partial makes all properties optional; Required makes them mandatory.',
      'Pick and Omit select or remove properties.',
      'Record creates an object with typed keys and values.',
    ],
  },
  'ts-narrowing': {
    title: 'TypeScript: narrowing and type guards',
    summary:
      'Reducing a broad type to a more specific one within a block of code.',
    bullets: [
      'typeof, in and instanceof narrow unions.',
      'A type guard is a function that returns a type predicate (x is T).',
      'Discriminated unions with a literal field allow exhaustive switch statements.',
    ],
  },

  // React
  'virtual-dom': {
    title: 'DOM and Virtual DOM',
    summary:
      "The DOM is the browser's real tree; React keeps a virtual copy to work out changes.",
    bullets: [
      'When state changes, React generates a new virtual tree and compares it with the previous one (diffing).',
      'Only the nodes that changed are updated in the real DOM.',
      'The Virtual DOM is not necessarily faster than touching the DOM by hand.',
    ],
  },
  'class-function-components': {
    title: 'Class and function components',
    summary:
      'Two ways to define components; today function components with hooks are the standard.',
    bullets: [
      'Class components use render() and lifecycle methods.',
      'Function components with hooks replace classes in new code.',
      'Error boundaries are still classes.',
    ],
  },
  props: {
    title: 'Props',
    summary: 'Data that a parent component passes to a child.',
    bullets: [
      'They are read-only: the child must not mutate them.',
      'Functions can be passed to communicate with the parent.',
      'Use destructuring in the signature to read them clearly.',
    ],
  },
  'stateless-components': {
    title: 'Stateless components',
    summary:
      'Components that hold no state of their own and only render what they receive.',
    bullets: [
      'They are easy to test and reuse.',
      'Separate presentation (stateless) from logic (stateful containers).',
      'They help reduce unnecessary re-renders.',
    ],
  },
  hoc: {
    title: 'HOC (Higher-Order Components)',
    summary:
      'A function that takes a component and returns another one with extra functionality.',
    bullets: [
      'Example: withAuth(Component), which protects a route.',
      'They can cause problems such as clashing props or "wrapper hell".',
      'Today they are generally replaced by custom hooks.',
    ],
  },
  'hooks-rules': {
    title: 'Hooks and their rules',
    summary:
      'Functions that let you use state and lifecycle features in function components.',
    bullets: [
      'Only call them at the top level, never inside conditions or loops.',
      'Only call them from components or other custom hooks.',
      'A custom hook starts with use and groups reusable logic.',
    ],
  },
  'children-composition': {
    title: 'children (composition)',
    summary:
      'The children prop lets you pass nested content into a component.',
    bullets: [
      'Enables generic container components (Card, Modal, Layout).',
      'Can be combined with named props for multiple "slots".',
      'Preferable to configuring everything through giant props.',
    ],
  },
  'use-state': {
    title: 'useState',
    summary:
      'Hook for storing local state that re-renders the component when it changes.',
    bullets: [
      'Never mutate state: return a new value.',
      'If the new value depends on the previous one, use the functional form setX(prev => ...).',
      'Updates are grouped (batching) and are not immediate.',
    ],
  },
  'use-effect': {
    title: 'useEffect',
    summary:
      'Hook for synchronizing the component with external systems (network, DOM, timers).',
    bullets: [
      'The dependency array controls when it runs again.',
      'Return a cleanup function to cancel subscriptions or timers.',
      'Do not use it to derive state that can be computed during render.',
    ],
  },
  'use-memo': {
    title: 'useMemo',
    summary: 'Memoizes the result of an expensive calculation between renders.',
    bullets: [
      'Recalculates only when its dependencies change.',
      'Use it when the calculation is really expensive, not by default.',
      'Prevents new objects or arrays from changing reference on every render.',
    ],
  },
  'use-callback': {
    title: 'useCallback',
    summary: 'Memoizes a function between renders to keep the same reference.',
    bullets: [
      'Useful when passing callbacks to children wrapped in React.memo.',
      'Equivalent to useMemo(() => fn, deps).',
      'Without memo on the child, it brings no benefit.',
    ],
  },
  'context-api': {
    title: 'Context API',
    summary:
      'Sharing data between components without passing props through every level.',
    bullets: [
      'You create a Provider with a value and consumers read it with useContext.',
      'Every value change re-renders all consumers.',
      'Split contexts by domain to limit re-renders.',
    ],
  },
  'react-performance': {
    title: 'Performance in React',
    summary: 'Techniques for avoiding unnecessary re-renders and work.',
    bullets: [
      'React.memo avoids re-rendering a child if its props do not change.',
      'Measure first with the React DevTools Profiler before optimizing.',
      'Virtualize long lists and split code with lazy loading.',
    ],
  },
  'conditional-lists': {
    title: 'Conditional rendering and lists',
    summary:
      'Showing elements based on a condition and rendering collections.',
    bullets: [
      'Ternary to choose between two options; && to show or hide.',
      'Be careful with && on numbers: 0 is rendered as text.',
      'Each list item needs a stable key (not the index if the list changes).',
    ],
  },
  routing: {
    title: 'Routing',
    summary: 'Navigation between views within a single-page application.',
    bullets: [
      'React Router defines routes, nested routes and dynamic parameters.',
      'Links change the URL without reloading the page.',
      'Protected routes are implemented with a component that redirects if there is no session.',
    ],
  },
  'error-handling': {
    title: 'Error handling',
    summary:
      'Catching render errors so that they do not break the whole application.',
    bullets: [
      'Error Boundary: a class component with componentDidCatch or getDerivedStateFromError.',
      'It does not catch errors in event handlers or asynchronous code.',
      'Show a fallback and log the error.',
    ],
  },
  'state-management': {
    title: 'State management: Context, Redux, Zustand and TanStack Query',
    summary: 'Tools for sharing state between components depending on its type.',
    bullets: [
      'Context suits values that rarely change; Redux and Zustand suit complex client state.',
      'TanStack Query manages server state: caching, retries and refetching.',
      'Not all state should go into a global store.',
    ],
  },
  'react-lazy': {
    title: 'React.lazy',
    summary: 'Loading components on demand to reduce the initial bundle.',
    bullets: [
      'lazy(() => import(...)) splits the code into a separate chunk.',
      'It is used together with Suspense.',
      'Ideal for routes or heavy modals.',
    ],
  },
  suspense: {
    title: 'Suspense',
    summary: 'Shows a fallback while a component or data is not ready yet.',
    bullets: [
      'Wraps lazy components or data sources that support Suspense.',
      'The fallback is defined with the fallback prop.',
      'Lets you coordinate several loading states in the UI.',
    ],
  },
  debounce: {
    title: 'Debounce',
    summary:
      'Delaying an action until the user stops typing or interacting.',
    bullets: [
      'Example: searching on the server 300ms after the last keystroke.',
      'In React it is implemented with useEffect and a setTimeout with cleanup, or with a custom hook.',
      'Different from throttle, which limits how often something runs.',
    ],
  },

  // Backend / Node
  'http-rest': {
    title: 'HTTP and REST',
    summary:
      'The base protocol of the web and conventions for designing predictable APIs.',
    bullets: [
      'GET and PUT are idempotent; POST is not.',
      'Plural resource names and API versioning.',
      'List endpoints with pagination, filters and sorting.',
    ],
  },
  'http-status-codes': {
    title: 'HTTP status codes',
    summary: 'Numbers that indicate the result of a request.',
    bullets: [
      '2xx success (200, 201, 204); 3xx redirection (301, 304).',
      '4xx client error (400, 401, 403, 404, 409, 429).',
      '5xx server error (500, 502, 503).',
    ],
  },
  'node-event-loop': {
    title: 'Node.js: event loop',
    summary:
      'Node runs JavaScript on a single thread and delegates I/O asynchronously.',
    bullets: [
      'Synchronous or CPU-bound operations block all requests.',
      'Worker threads are useful for CPU-intensive work.',
      'Never use fs.readFileSync or similar in a request handler.',
    ],
  },
  streams: {
    title: 'Streams',
    summary: 'Processing data in chunks without loading everything into memory.',
    bullets: [
      'Types: readable, writable, duplex and transform.',
      'Backpressure: the producer waits when the consumer is slow.',
      'pipeline() handles errors and closing safely.',
    ],
  },
  'express-nest': {
    title: 'Express and Nest: middlewares and modules',
    summary:
      'How the flow of a request is organized and how the pieces connect.',
    bullets: [
      'Chained middlewares for auth, logging, validation and errors.',
      'Nest organizes code into modules, controllers and providers.',
      'Constructor dependency injection in Nest makes testing easier.',
    ],
  },
  'input-validation': {
    title: 'Input validation',
    summary:
      'Checking that the data reaching the server is correct before processing it.',
    bullets: [
      'Never trust frontend validation.',
      'Libraries such as Zod, Joi or class-validator define the schema.',
      'Return 400 with the validation errors.',
    ],
  },
  'auth-jwt-sessions': {
    title: 'Authentication: JWT and sessions',
    summary: 'Ways to identify the user in requests after login.',
    bullets: [
      'Sessions: the server stores the state and the client holds an id in a cookie.',
      'JWT: a signed token that the server verifies without querying the database.',
      'Store cookies with httpOnly, secure and SameSite.',
    ],
  },
  'oauth-oidc': {
    title: 'OAuth 2.0 and OpenID Connect',
    summary: 'Standards for delegating login to an external provider.',
    bullets: [
      'OAuth 2.0 delegates permissions (access token); OIDC adds identity (id token).',
      'Authorization code flow with PKCE for web and mobile applications.',
      'Never expose the client secret in the frontend.',
    ],
  },
  'sql-indexes': {
    title: 'SQL and indexes',
    summary: 'Modeling relational data and speeding up queries with indexes.',
    bullets: [
      'Primary and foreign keys; normalization to avoid duplicates.',
      'Indexes speed up reads but have a cost in writes and storage.',
      'EXPLAIN shows whether a query uses the expected index.',
    ],
  },
  'transactions-acid': {
    title: 'Transactions and ACID',
    summary: 'Grouping operations so that either all or none complete.',
    bullets: [
      'Atomicity, consistency, isolation and durability.',
      'Isolation levels: read committed, repeatable read, serializable.',
      'Keep transactions short to avoid blocking others.',
    ],
  },
  nosql: {
    title: 'NoSQL: document and key-value',
    summary:
      'Non-relational databases for scaling writes or modeling data without a fixed schema.',
    bullets: [
      'Document stores (MongoDB) for nested data that is read together.',
      'Key-value stores (Redis) for caching and sessions.',
      'Eventual consistency and the CAP theorem as a trade-off.',
    ],
  },
  'orm-n-plus-one': {
    title: 'ORM and the N+1 problem',
    summary:
      'Tools that map tables to objects, and the repeated queries mistake.',
    bullets: [
      'N+1: one query for the list and one more per item for its relation.',
      'Solve it with eager loading or joins.',
      'Review the SQL generated by the ORM using logs.',
    ],
  },
  caching: {
    title: 'Caching',
    summary: 'Storing expensive results to respond faster and reduce load.',
    bullets: [
      'TTL defines how long a stored value lasts.',
      'Invalidating the cache when the data changes is the hardest part.',
      'Cache-aside: read from the cache and, if missing, query the database and store the result.',
    ],
  },
  'queues-jobs': {
    title: 'Queues and jobs',
    summary: 'Processing slow tasks in the background, outside the request.',
    bullets: [
      'Tools: RabbitMQ, SQS, BullMQ.',
      'Retries with exponential backoff and a dead-letter queue.',
      'Consumers must be idempotent because a message can arrive twice.',
    ],
  },
  graphql: {
    title: 'GraphQL',
    summary:
      'An API with a single endpoint where the client requests exactly the fields it needs.',
    bullets: [
      'N+1 problem solved with DataLoader.',
      'Limit query depth and cost.',
      'Schema and resolvers define what can be queried.',
    ],
  },
  websockets: {
    title: 'WebSockets',
    summary:
      'A persistent bidirectional connection between client and server.',
    bullets: [
      'Useful for chat, notifications and real-time data.',
      'You need to handle reconnection and connection authentication.',
      'Server-Sent Events are enough if only the server sends data.',
    ],
  },
  'rate-limiting': {
    title: 'Rate limiting',
    summary: 'Limiting how many requests a client can make in a given period.',
    bullets: [
      'Common algorithms: token bucket and sliding window.',
      'Return 429 with the Retry-After header.',
      'Apply limits per user or IP, with stricter ones for login.',
    ],
  },
  idempotency: {
    title: 'Idempotency',
    summary: 'Repeating the same operation produces the same result.',
    bullets: [
      'Idempotency key (Idempotency-Key) on payment POST requests.',
      'Prevents duplicate charges if the client retries after a timeout.',
      'The server stores the response of the first execution.',
    ],
  },

  // Cross-cutting / Others
  'polling-sse': {
    title: 'Polling, long polling and SSE',
    summary: 'Ways to get up-to-date data without the user reloading.',
    bullets: [
      'Polling: the client checks at regular intervals; simple but wastes resources.',
      'Long polling: the server responds when there is something new.',
      'WebSockets or SSE for real time with less overhead.',
    ],
  },
  cors: {
    title: 'CORS',
    summary:
      'A browser mechanism that controls which origins can read responses from another domain.',
    bullets: [
      'Complex requests send an OPTIONS preflight first.',
      'The server responds with Access-Control-Allow-Origin and other headers.',
      'CORS protects the user in the browser; it does not replace server authentication.',
    ],
  },
  'ssr-ssg': {
    title: 'SSR and SSG',
    summary:
      'Generating the HTML on the server or at build time instead of in the browser.',
    bullets: [
      'SSR renders on every request: content is always up to date.',
      'SSG generates pages at build time: very fast, ideal for static content.',
      'Hydration: React takes the generated HTML and adds interactivity.',
    ],
  },
  'core-web-vitals': {
    title: 'Core Web Vitals',
    summary: "Google's metrics for measuring loading and interaction experience.",
    bullets: [
      'LCP: time until the main content is painted.',
      'INP: responsiveness to user interactions.',
      'CLS: visual stability; avoid elements that shift while loading.',
    ],
  },
  owasp: {
    title: 'Web security: OWASP',
    summary:
      'A list of the most common web application risks and how to mitigate them.',
    bullets: [
      'SQL injection: use parameterized queries.',
      'Broken access control: check permissions on every endpoint.',
      'Secrets in environment variables, never in the code.',
    ],
  },
  'xss-csrf': {
    title: 'XSS and CSRF',
    summary:
      "Two common attacks: running foreign code in the browser and making requests on the user's behalf.",
    bullets: [
      'XSS: escape output and avoid innerHTML with user data.',
      'CSRF: anti-CSRF tokens and SameSite cookies.',
      'A Content Security Policy reduces the impact of XSS.',
    ],
  },
  git: {
    title: 'Git: branches, merge and rebase',
    summary:
      'How to integrate changes without losing history or causing unnecessary conflicts.',
    bullets: [
      'Merge preserves history; rebase rewrites commits for a linear history.',
      'Do not rebase shared branches.',
      'Atomic commits with clear messages.',
    ],
  },
  'docker-ci-cd': {
    title: 'Docker and CI/CD',
    summary: 'Packaging the application and automating tests and deployments.',
    bullets: [
      'Image (template) versus container (instance).',
      'Multi-stage builds for smaller images.',
      'Pipeline: automated build, test, lint and deploy.',
    ],
  },
  solid: {
    title: 'SOLID principles',
    summary: 'Five principles that make code easy to change and extend.',
    bullets: [
      'Single responsibility and open/closed.',
      'Liskov substitution and dependency inversion.',
      'Interface segregation: many small interfaces are better.',
    ],
  },
  'design-patterns': {
    title: 'Design patterns',
    summary: 'Proven solutions to recurring design problems.',
    bullets: [
      'Factory creates objects without exposing the construction logic.',
      'Observer notifies subscribers of changes (the basis of events).',
      'Strategy swaps algorithms without changing the client code.',
    ],
  },
  architecture: {
    title: 'Architecture: monolith vs microservices',
    summary:
      'Choosing how many deployments and teams make sense for the size of the problem.',
    bullets: [
      'A modular monolith is a good starting point.',
      'Microservices add complexity: networking, distributed data and observability.',
      'Split by business domain, not by technical layers.',
    ],
  },
  testing: {
    title: 'Testing: pyramid and mocks',
    summary: 'How many tests of each type to write and when to use mocks.',
    bullets: [
      'Many unit tests, some integration tests and few end-to-end tests.',
      'Mock external dependencies, not your own logic.',
      'Tests that describe behavior, not implementation details.',
    ],
  },
  observability: {
    title: 'Logging and observability',
    summary:
      'How to know what is happening in production before users report it.',
    bullets: [
      'Structured logs with levels and a correlation id per request.',
      'Metrics (latency, errors, traffic) and alerts on them.',
      'Distributed traces to follow a request across services.',
    ],
  },

  // Interview / soft skills
  'system-design': {
    title: 'System design: how to answer',
    summary: 'A framework for structuring any system design question.',
    bullets: [
      'Clarify functional and non-functional requirements before designing.',
      'Estimate traffic, storage and bandwidth.',
      'Design the API and data model, then address the bottlenecks.',
    ],
  },
  'scale-estimates': {
    title: 'Scale estimates',
    summary: 'Doing rough numbers to justify architecture decisions.',
    bullets: [
      'Daily users to requests per second, with a peak factor.',
      'Size of a record multiplied by the number of records.',
      'Round numbers and state your assumptions out loud.',
    ],
  },
  'behavioral-star': {
    title: 'Behavioral questions (STAR)',
    summary: 'Describing past experiences with a clear structure.',
    bullets: [
      'Situation, task, action and result.',
      'Choose your own concrete examples, with numbers when possible.',
      'Mention what you learned and what you would do differently.',
    ],
  },
  'technical-decisions': {
    title: 'Explaining technical decisions',
    summary:
      'Justifying a choice by showing the trade-offs, not just the option chosen.',
    bullets: [
      'Describe the alternatives you considered and why you ruled them out.',
      'Talk about the costs, risks and reversibility of the decision.',
      'Adapt the level of detail to your audience.',
    ],
  },
};
