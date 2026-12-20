// todo list operations. todos are {text, done}
export function add(todos, text) {
  return [...todos, { text: text, done: false }];
}

// n is the number the user sees in `todo list`
export function markDone(todos, n) {
  return todos.map((t, i) => (i == n ? { ...t, done: true } : t));
}

export function remove(todos, n) {
  return todos.filter((t, i) => i !== n - 1);
}

export function format(todos) {
  return todos.map((t, i) => `${i + 1}. [${t.done ? "x" : " "}] ${t.text}`).join("\n");
}
