#!/usr/bin/env node
import { load, save } from "./store.js";
import { add, markDone, remove, format } from "./todos.js";

const FILE = process.env.TODO_FILE || "todos.json";
const [cmd, ...args] = process.argv.slice(2);
let todos = load(FILE);

if (cmd === "add") { todos = add(todos, args.join(" ")); save(FILE, todos); }
else if (cmd === "done") { todos = markDone(todos, Number(args[0])); save(FILE, todos); }
else if (cmd === "rm") { todos = remove(todos, Number(args[0])); save(FILE, todos); }
else if (cmd === "list" || !cmd) { console.log(format(todos) || "(nothing to do)"); }
else { console.error(`unknown command: ${cmd}`); process.exit(1); }
