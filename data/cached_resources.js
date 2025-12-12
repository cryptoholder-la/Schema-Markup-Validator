export const CACHED_CODE_SNIPPETS = {
    // ===== REACT PATTERNS =====
    react_useState: {
        category: "React",
        title: "useState Hook",
        code: `const [count, setCount] = React.useState(0);`,
        docs: "https://react.dev/reference/react/useState"
    },
    react_useEffect: {
        category: "React",
        title: "useEffect Hook",
        code: `React.useEffect(() => {
  // Effect logic here
  return () => {
    // Cleanup logic
  };
}, [dependencies]);`,
        docs: "https://react.dev/reference/react/useEffect"
    },
    react_useMemo: {
        category: "React",
        title: "useMemo Hook",
        code: `const memoizedValue = React.useMemo(() => computeExpensiveValue(a, b), [a, b]);`,
        docs: "https://react.dev/reference/react/useMemo"
    },
    react_useCallback: {
        category: "React",
        title: "useCallback Hook",
        code: `const memoizedCallback = React.useCallback(() => {
  doSomething(a, b);
}, [a, b]);`,
        docs: "https://react.dev/reference/react/useCallback"
    },
    react_useRef: {
        category: "React",
        title: "useRef Hook",
        code: `const inputRef = React.useRef(null);
// Access with inputRef.current`,
        docs: "https://react.dev/reference/react/useRef"
    },
    react_context: {
        category: "React",
        title: "Context API",
        code: `const ThemeContext = React.createContext('light');
const theme = React.useContext(ThemeContext);`,
        docs: "https://react.dev/reference/react/useContext"
    },

    // ===== FETCH / API PATTERNS =====
    fetch_get: {
        category: "API",
        title: "Fetch GET Request",
        code: `const response = await fetch('https://api.example.com/data');
const data = await response.json();`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API"
    },
    fetch_post: {
        category: "API",
        title: "Fetch POST Request",
        code: `const response = await fetch('https://api.example.com/data', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ key: 'value' })
});
const data = await response.json();`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API"
    },
    fetch_auth: {
        category: "API",
        title: "Fetch with Auth",
        code: `const response = await fetch('https://api.example.com/data', {
  headers: { 'Authorization': 'Bearer ' + token }
});`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Authorization"
    },

    // ===== ASYNC PATTERNS =====
    async_await: {
        category: "Async",
        title: "Async/Await",
        code: `async function fetchData() {
  try {
    const result = await someAsyncFunction();
    return result;
  } catch (error) {
    console.error('Error:', error);
  }
}`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function"
    },
    promise_all: {
        category: "Async",
        title: "Promise.all",
        code: `const [result1, result2] = await Promise.all([
  fetch('url1').then(r => r.json()),
  fetch('url2').then(r => r.json())
]);`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all"
    },
    promise_race: {
        category: "Async",
        title: "Promise.race",
        code: `const fastest = await Promise.race([promise1, promise2]);`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/race"
    },

    // ===== ARRAY METHODS =====
    array_map: {
        category: "Arrays",
        title: "Array.map",
        code: `const doubled = [1, 2, 3].map(x => x * 2);`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map"
    },
    array_filter: {
        category: "Arrays",
        title: "Array.filter",
        code: `const evens = [1, 2, 3, 4].filter(x => x % 2 === 0);`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter"
    },
    array_reduce: {
        category: "Arrays",
        title: "Array.reduce",
        code: `const sum = [1, 2, 3, 4].reduce((acc, val) => acc + val, 0);`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce"
    },
    array_find: {
        category: "Arrays",
        title: "Array.find",
        code: `const found = items.find(item => item.id === targetId);`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find"
    },
    array_some: {
        category: "Arrays",
        title: "Array.some",
        code: `const hasEven = [1, 2, 3].some(x => x % 2 === 0);`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/some"
    },
    array_every: {
        category: "Arrays",
        title: "Array.every",
        code: `const allPositive = [1, 2, 3].every(x => x > 0);`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every"
    },
    array_sort: {
        category: "Arrays",
        title: "Array.sort",
        code: `const sorted = items.sort((a, b) => a.value - b.value);`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort"
    },

    // ===== OBJECT METHODS =====
    object_keys: {
        category: "Objects",
        title: "Object.keys",
        code: `const keys = Object.keys(obj);`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys"
    },
    object_values: {
        category: "Objects",
        title: "Object.values",
        code: `const values = Object.values(obj);`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/values"
    },
    object_entries: {
        category: "Objects",
        title: "Object.entries",
        code: `for (const [key, value] of Object.entries(obj)) {
  console.log(key, value);
}`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries"
    },
    object_assign: {
        category: "Objects",
        title: "Object.assign",
        code: `const merged = Object.assign({}, defaults, overrides);`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/assign"
    },
    spread_operator: {
        category: "Objects",
        title: "Spread Operator",
        code: `const merged = { ...obj1, ...obj2 };
const arrayMerged = [...arr1, ...arr2];`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax"
    },
    destructuring: {
        category: "Objects",
        title: "Destructuring",
        code: `const { name, age } = person;
const [first, second] = array;`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment"
    },

    // ===== DOM MANIPULATION =====
    dom_querySelector: {
        category: "DOM",
        title: "querySelector",
        code: `const element = document.querySelector('.class-name');
const elements = document.querySelectorAll('.class-name');`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector"
    },
    dom_addEventListener: {
        category: "DOM",
        title: "addEventListener",
        code: `element.addEventListener('click', (e) => {
  console.log('Clicked!', e.target);
});`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener"
    },
    dom_createElement: {
        category: "DOM",
        title: "createElement",
        code: `const div = document.createElement('div');
div.className = 'my-class';
div.textContent = 'Hello';
parent.appendChild(div);`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement"
    },

    // ===== LOCAL STORAGE =====
    localStorage_set: {
        category: "Storage",
        title: "localStorage Set",
        code: `localStorage.setItem('key', JSON.stringify(data));`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage"
    },
    localStorage_get: {
        category: "Storage",
        title: "localStorage Get",
        code: `const data = JSON.parse(localStorage.getItem('key') || '{}');`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage"
    },

    // ===== ERROR HANDLING =====
    try_catch: {
        category: "Error Handling",
        title: "Try/Catch",
        code: `try {
  riskyOperation();
} catch (error) {
  console.error('Error:', error.message);
} finally {
  cleanup();
}`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch"
    },

    // ===== REGEX =====
    regex_email: {
        category: "Regex",
        title: "Email Validation",
        code: `const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
const isValid = emailRegex.test(email);`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions"
    },
    regex_url: {
        category: "Regex",
        title: "URL Validation",
        code: `const urlRegex = /^https?:\\/\\/.+/i;
const isValid = urlRegex.test(url);`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions"
    },

    // ===== DATE/TIME =====
    date_now: {
        category: "Date/Time",
        title: "Current Date",
        code: `const now = new Date();
const timestamp = Date.now();
const isoString = now.toISOString();`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date"
    },
    date_format: {
        category: "Date/Time",
        title: "Date Formatting",
        code: `const formatted = new Date().toLocaleDateString('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric'
});`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toLocaleDateString"
    },

    // ===== TIMERS =====
    setTimeout_pattern: {
        category: "Timers",
        title: "setTimeout",
        code: `const timerId = setTimeout(() => {
  console.log('Delayed execution');
}, 1000);
// clearTimeout(timerId);`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/API/setTimeout"
    },
    setInterval_pattern: {
        category: "Timers",
        title: "setInterval",
        code: `const intervalId = setInterval(() => {
  console.log('Repeated execution');
}, 1000);
// clearInterval(intervalId);`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/API/setInterval"
    },

    // ===== WEB APIs =====
    geolocation: {
        category: "Web APIs",
        title: "Geolocation",
        code: `navigator.geolocation.getCurrentPosition(
  (position) => {
    console.log(position.coords.latitude, position.coords.longitude);
  },
  (error) => console.error(error)
);`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API"
    },
    clipboard: {
        category: "Web APIs",
        title: "Clipboard",
        code: `await navigator.clipboard.writeText('Text to copy');
const text = await navigator.clipboard.readText();`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/API/Clipboard_API"
    },

    // ===== FORM HANDLING =====
    form_submit: {
        category: "Forms",
        title: "Form Submit",
        code: `form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const data = Object.fromEntries(formData);
  // Process data
});`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/API/FormData"
    },

    // ===== WEBSOCKET =====
    websocket_basic: {
        category: "WebSocket",
        title: "WebSocket Connection",
        code: `const ws = new WebSocket('wss://example.com/socket');
ws.onopen = () => ws.send('Hello');
ws.onmessage = (event) => console.log(event.data);
ws.onerror = (error) => console.error(error);
ws.onclose = () => console.log('Closed');`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/API/WebSocket"
    },

    // ===== FILE HANDLING =====
    file_read: {
        category: "Files",
        title: "File Reader",
        code: `const file = input.files[0];
const reader = new FileReader();
reader.onload = (e) => console.log(e.target.result);
reader.readAsText(file);`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/API/FileReader"
    },
    file_upload: {
        category: "Files",
        title: "File Upload",
        code: `const formData = new FormData();
formData.append('file', fileInput.files[0]);
await fetch('/upload', { method: 'POST', body: formData });`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/API/FormData"
    },

    // ===== ANIMATION =====
    requestAnimationFrame: {
        category: "Animation",
        title: "requestAnimationFrame",
        code: `function animate() {
  // Update animation
  requestAnimationFrame(animate);
}
animate();`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/API/window/requestAnimationFrame"
    },

    // ===== INTERSECTION OBSERVER =====
    intersection_observer: {
        category: "Performance",
        title: "Intersection Observer",
        code: `const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Element is visible
    }
  });
});
observer.observe(element);`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API"
    },

    // ===== MODULES =====
    es6_import: {
        category: "Modules",
        title: "ES6 Import",
        code: `import { func } from './module.js';
import * as utils from './utils.js';
import defaultExport from './default.js';`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import"
    },
    es6_export: {
        category: "Modules",
        title: "ES6 Export",
        code: `export const func = () => {};
export default MyClass;
export { func1, func2 };`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/export"
    },

    // ===== CLASSES =====
    class_basic: {
        category: "Classes",
        title: "Class Definition",
        code: `class MyClass {
  constructor(value) {
    this.value = value;
  }
  
  method() {
    return this.value;
  }
  
  static staticMethod() {
    return 'Static';
  }
}`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes"
    },
    class_inheritance: {
        category: "Classes",
        title: "Class Inheritance",
        code: `class Child extends Parent {
  constructor(value) {
    super(value);
  }
  
  method() {
    return super.method() + ' extended';
  }
}`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/extends"
    },

    // ===== GENERATORS =====
    generator: {
        category: "Advanced",
        title: "Generator Function",
        code: `function* generator() {
  yield 1;
  yield 2;
  yield 3;
}
for (const value of generator()) {
  console.log(value);
}`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function*"
    },

    // ===== PROXY =====
    proxy_basic: {
        category: "Advanced",
        title: "Proxy",
        code: `const proxy = new Proxy(target, {
  get(target, prop) {
    console.log('Accessed:', prop);
    return target[prop];
  },
  set(target, prop, value) {
    console.log('Set:', prop, value);
    target[prop] = value;
    return true;
  }
});`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy"
    },

    // ===== PERFORMANCE =====
    debounce: {
        category: "Performance",
        title: "Debounce",
        code: `function debounce(func, wait) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}`,
        docs: "https://www.freecodecamp.org/news/javascript-debounce-example/"
    },
    throttle: {
        category: "Performance",
        title: "Throttle",
        code: `function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}`,
        docs: "https://www.freecodecamp.org/news/throttling-in-javascript/"
    },

    // ===== UTILITY FUNCTIONS =====
    deep_clone: {
        category: "Utilities",
        title: "Deep Clone",
        code: `const deepClone = (obj) => JSON.parse(JSON.stringify(obj));
// Or: const clone = structuredClone(obj);`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/API/structuredClone"
    },
    unique_array: {
        category: "Utilities",
        title: "Unique Array",
        code: `const unique = [...new Set(array)];`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set"
    },
    random_id: {
        category: "Utilities",
        title: "Random ID",
        code: `const id = Math.random().toString(36).substr(2, 9);
// Or: crypto.randomUUID();`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/API/Crypto/randomUUID"
    },

    // ===== JSON =====
    json_parse: {
        category: "JSON",
        title: "JSON Parse Safely",
        code: `let data;
try {
  data = JSON.parse(jsonString);
} catch (e) {
  data = {};
}`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse"
    },

    // ===== STRING METHODS =====
    string_template: {
        category: "Strings",
        title: "Template Literals",
        code: "const message = `Hello ${name}, you are ${age} years old`;",
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals"
    },
    string_methods: {
        category: "Strings",
        title: "Common String Methods",
        code: `str.trim()
str.toLowerCase()
str.toUpperCase()
str.split(',')
str.includes('substring')
str.startsWith('prefix')
str.endsWith('suffix')
str.replace('old', 'new')`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String"
    },

    // ===== CANVAS =====
    canvas_basic: {
        category: "Canvas",
        title: "Canvas Drawing",
        code: `const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
ctx.fillStyle = 'red';
ctx.fillRect(10, 10, 100, 100);`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API"
    },

    // ===== SERVICE WORKER =====
    service_worker: {
        category: "PWA",
        title: "Service Worker Registration",
        code: `if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js')
    .then(reg => console.log('SW registered:', reg))
    .catch(err => console.error('SW error:', err));
}`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API"
    },

    // ===== CRYPTO =====
    crypto_hash: {
        category: "Crypto",
        title: "SHA-256 Hash",
        code: `async function sha256(message) {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}`,
        docs: "https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest"
    },
};

export const CDN_LIBRARIES = {
    // JavaScript Libraries
    react: "https://esm.sh/react@18.3.1",
    react_dom: "https://esm.sh/react-dom@18.3.1",
    vue: "https://esm.sh/vue@3.4.0",
    three: "https://esm.sh/three@0.160.0",
    d3: "https://esm.sh/d3@7.8.5",
    chart_js: "https://cdn.jsdelivr.net/npm/chart.js",
    axios: "https://esm.sh/axios@1.6.0",
    lodash: "https://esm.sh/lodash@4.17.21",
    dayjs: "https://esm.sh/dayjs@1.11.10",

    // CSS Frameworks
    tailwind: "https://cdn.tailwindcss.com",
    bootstrap: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css",

    // UI Libraries
    material_icons: "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined",
    font_awesome: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css",

    // Utilities
    uuid: "https://esm.sh/uuid@9.0.0",
    validator: "https://esm.sh/validator@13.11.0",

    // Animation
    gsap: "https://esm.sh/gsap@3.12.0",
    anime: "https://esm.sh/animejs@3.2.1",
};

export const DOCUMENTATION_LINKS = {
    // Core Web
    mdn: "https://developer.mozilla.org/",
    web_dev: "https://web.dev/",

    // JavaScript
    javascript_info: "https://javascript.info/",
    you_dont_know_js: "https://github.com/getify/You-Dont-Know-JS",

    // React
    react_docs: "https://react.dev/",
    react_patterns: "https://reactpatterns.com/",

    // Node.js
    nodejs_docs: "https://nodejs.org/docs/latest/api/",
    npm: "https://www.npmjs.com/",

    // CSS
    css_tricks: "https://css-tricks.com/",
    flexbox_guide: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/",
    grid_guide: "https://css-tricks.com/snippets/css/complete-guide-grid/",

    // TypeScript
    typescript: "https://www.typescriptlang.org/docs/",

    // Testing
    jest: "https://jestjs.io/docs/getting-started",
    testing_library: "https://testing-library.com/docs/",

    // Build Tools
    vite: "https://vitejs.dev/",
    webpack: "https://webpack.js.org/",

    // APIs
    rest_api_tutorial: "https://restfulapi.net/",
    graphql: "https://graphql.org/learn/",

    // Security
    owasp: "https://owasp.org/www-project-top-ten/",

    // Schema.org
    schema_org: "https://schema.org/",
    schema_validator: "https://validator.schema.org/",
    google_rich_results: "https://developers.google.com/search/docs/appearance/structured-data",
};

export const SQL_SNIPPETS = {
    select_basic: "SELECT * FROM users WHERE active = true;",
    select_join: "SELECT u.name, o.total FROM users u INNER JOIN orders o ON u.id = o.user_id;",
    insert: "INSERT INTO users (name, email) VALUES ('John', 'john@example.com');",
    update: "UPDATE users SET last_login = NOW() WHERE id = 123;",
    delete: "DELETE FROM users WHERE created_at < NOW() - INTERVAL '1 year';",
    create_table: `CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);`,
    index: "CREATE INDEX idx_users_email ON users(email);",
    transaction: `BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;`,
};

export const API_PATTERNS = {
    rest_crud: {
        GET: "fetch('/api/users')",
        POST: "fetch('/api/users', { method: 'POST', body: JSON.stringify(data) })",
        PUT: "fetch('/api/users/123', { method: 'PUT', body: JSON.stringify(data) })",
        DELETE: "fetch('/api/users/123', { method: 'DELETE' })"
    },
    graphql_query: `query GetUser($id: ID!) {
  user(id: $id) {
    name
    email
    posts {
      title
    }
  }
}`,
    graphql_mutation: `mutation CreateUser($input: CreateUserInput!) {
  createUser(input: $input) {
    id
    name
  }
}`,
};

// Build a searchable index
export function searchSnippets(query) {
    const results = [];
    const lowerQuery = query.toLowerCase();

    for (const [key, snippet] of Object.entries(CACHED_CODE_SNIPPETS)) {
        if (
            key.toLowerCase().includes(lowerQuery) ||
            snippet.title.toLowerCase().includes(lowerQuery) ||
            snippet.category.toLowerCase().includes(lowerQuery) ||
            snippet.code.toLowerCase().includes(lowerQuery)
        ) {
            results.push({ key, ...snippet });
        }
    }

    return results;
}

export function getSnippetsByCategory(category) {
    return Object.entries(CACHED_CODE_SNIPPETS)
        .filter(([_, snippet]) => snippet.category === category)
        .map(([key, snippet]) => ({ key, ...snippet }));
}