import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import chalk from "chalk";

const FILE = path.join(import.meta.dirname, "..", "notes.json");
const HELP = `Usage:
  notes add "text"
  notes list
  notes remove <number>
  notes clear`;

const success = (message) => console.log(chalk.green(message));
const hint = (message) => console.log(chalk.dim(message));
const fail = (message, help) => {
  console.error(chalk.red(message));
  if (help) console.error(chalk.dim(help));
  process.exit(1);
};

async function load() {
  try {
    return JSON.parse(await readFile(FILE, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    return fail(`Could not read notes: ${error.message}`);
  }
}
const save = (notes) => writeFile(FILE, JSON.stringify(notes, null, 2));

const commands = {
  async add(text) {
    if (!text?.trim()) fail("The note is empty.", 'Example: notes add "Revise semver"');
    await save([...(await load()), text.trim()]);
    success("Note added.");
  },
  async list() {
    const notes = await load();
    if (!notes.length) return hint('No notes yet. Try: notes add "Revise semver"');
    console.log(notes.map((note, i) => `${i + 1}. ${note}`).join("\n"));
  },
  async remove(value) {
    const notes = await load();
    const number = Number(value);
    if (!Number.isInteger(number) || number < 1 || number > notes.length) {
      fail("No note with that number.", "Run: notes list");
    }
    await save(notes.toSpliced(number - 1, 1));
    success(`Removed: ${notes[number - 1]}`);
  },
  async clear() {
    await save([]);
    success("All notes cleared.");
  },
};

export async function run([command, argument]) {
  if (!Object.hasOwn(commands, command ?? "")) fail("Unknown command.", HELP);
  await commands[command](argument);
}
