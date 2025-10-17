### Conceptual Exercise

Answer the following questions below:
//=========================================================================
//=========================================================================
- What is React? When and why would you use it?

React is a JavaScript library for building user interfaces.
It uses a virtual DOM to efficiently update only what changes on the page.
Lets developers build reusable, modular UI components.
Great for single-page applications (SPAs) that need dynamic, interactive content.
React helps manage state — data that changes over time (user input, API data, etc.).
Use React when:
You need fast, responsive interfaces without full page reloads.
You want to reuse UI pieces like buttons, cards, or forms.
Your app’s content or data updates frequently.

//=========================================================================
//=========================================================================
- What is Babel?

Babel = JavaScript compiler that converts modern code → browser-safe code.
Translates JSX → React.createElement() calls.
Lets you use ES6+ features and JSX syntax in React.
Ensures cross-browser compatibility.
Used automatically in most React project setups.

//=========================================================================
//=========================================================================
- What is JSX?

JSX = syntax that lets you write HTML-like code inside JavaScript.
Makes UI structure readable and declarative.
Babel compiles JSX → React.createElement() calls.
You can include JavaScript expressions with { }.
Must return a single parent element in each component.

//=========================================================================
//=========================================================================
- How is a Component created in React?

Component = reusable piece of UI with its own logic and structure.
Created as either:
Function component (modern, uses hooks)
Class component (older, uses render() method)
Must return JSX that describes what to render.
Used like a custom HTML tag: <ComponentName />.
Can accept props to make them reusable with different data.

//=========================================================================
//=========================================================================
- What are some difference between state and props?

Props:

Passed from parent → child
Read-only
Used to configure or customize components

State:

Managed within a component
Mutable (can change over time)
Used to store dynamic data that affects rendering

//=========================================================================
//=========================================================================
- What does "downward data flow" refer to in React?

Downward (one-way) data flow = data moves parent → child only.
Parents own state and pass data down via props.
Children can’t modify parent state directly.
Keeps data flow predictable and easier to debug.
Child components can send info up only by calling functions passed down as props.

//=========================================================================
//=========================================================================
- What is a controlled component?

Controlled component = input whose value is managed by React state.
The input’s value prop is set from state, not handled by the DOM.
The onChange handler updates the state whenever the user types.
React becomes the single source of truth for the form data.
Enables validation, conditional logic, and consistent state control.

//=========================================================================
//=========================================================================
- What is an uncontrolled component?

Uncontrolled component = input that manages its own value in the DOM.
React does not store or update the input’s value in state.
You access the value using a ref (e.g. inputRef.current.value).
Simpler to set up but offers less control and flexibility.
Common in quick forms or when integrating with non-React code.

//=========================================================================
//=========================================================================
- What is the purpose of the `key` prop when rendering a list of components?

key prop gives each list item a unique identity.
Helps React track which items changed, added, or removed.
Enables efficient re-rendering and avoids UI mix-ups.
Keys should be stable and unique (like an ID).
Avoid using array indexes unless the list never changes.

//=========================================================================
//=========================================================================
- Why is using an array index a poor choice for a `key` prop when rendering a list of components?

Array indexes change when list items are added, removed, or reordered.
React uses keys to match old and new elements during re-renders.
Changing indexes = React may mix up elements or preserve wrong state.
Causes rendering bugs, especially with inputs or animations.
Always use a unique, stable key (like a database ID).

//=========================================================================
//=========================================================================
- Describe useEffect.  What use cases is it used for in React components?

useEffect = lets components run side effects after rendering.
Common Uses include:
-Fetching data
-Subscribing/unsubscribing to events
-Updating the DOM or document title
-Setting timers or localStorage
Optional cleanup function runs before unmount or re-run.
Dependency array controls when it runs ([] = only on mount).
Keeps React components predictable and organized when doing non-render tasks.

//=========================================================================
//=========================================================================
- What does useRef do?  Does a change to a ref value cause a rerender of a component?

useRef is a React Hook that creates a mutable object which persists across re-renders.
It’s most commonly used for two things:
Accessing and interacting with DOM elements directly, and
Storing data that you don’t want to trigger a re-render when it changes.

No — changing a ref’s value does NOT cause a re-render.
That’s one of the main differences between useRef and useState:
Updating state → triggers a re-render.
Updating ref → does not trigger a re-render.
Because of that, refs are perfect for:
Storing values that need to persist between renders,
But don’t need to appear in the UI

Summary:
useRef creates a persistent, mutable object ({ current: ... }) that survives re-renders.

Common uses:
Accessing DOM elements (ref={myRef})
Storing mutable data that doesn’t affect rendering
Ref changes do NOT trigger re-renders.
Use useState when UI needs to update, useRef when it doesn’t.

//=========================================================================
//=========================================================================
- When would you use a ref? When wouldn't you use one?

Refs are perfect when you need to access or store something without triggering re-renders.

Use a ref when:
-You need direct DOM access (focus, scroll, measure, control elements).
-You need to store a value between renders without re-rendering.
-You want to keep mutable data like timers or previous values.

Don’t use a ref when:
-The value should cause a UI update → use useState instead.
-You can achieve the same result declaratively through React.
-You’d be bypassing React’s data flow to manipulate the DOM directly.

//=========================================================================
//=========================================================================
- What is a custom hook in React? When would you want to write one?

Custom hook = a reusable function that uses React’s built-in hooks.
Starts with “use” and can call other hooks inside it.
Used to share logic, not UI.

Great for:Data fetching
Form handling
Managing timers, localStorage, etc.
Keeps components clean, DRY, and testable.
Don’t overuse for single-use or trivial logic.