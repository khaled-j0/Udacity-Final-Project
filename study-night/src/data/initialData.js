// Initial sample card sets for Study Night
const initialData = [
  {
    id: 1,
    title: "JavaScript Basics",
    description: "Core JavaScript concepts",
    cards: [
      { id: 1, front: "What is a closure?", back: "A function that retains access to its outer scope even after the outer function has returned." },
      { id: 2, front: "What is hoisting?", back: "JavaScript's behavior of moving declarations to the top of the current scope before code execution." },
      { id: 3, front: "What is the difference between == and ===?", back: "== checks value equality with type coercion; === checks value AND type equality (strict)." }
    ]
  },
  {
    id: 2,
    title: "HTML Fundamentals",
    description: "Basic HTML tags and structure",
    cards: [
      { id: 1, front: "What does HTML stand for?", back: "HyperText Markup Language" },
      { id: 2, front: "What is a semantic element?", back: "An HTML element that clearly describes its meaning to both the browser and developer, e.g. <article>, <nav>, <section>." }
    ]
  }
];

export default initialData;
