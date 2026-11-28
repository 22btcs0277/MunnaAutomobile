// A simple JSON-file store so the project runs with no database.
// Files are created in ./data on first use.
// NOTE: this does not work on Vercel (read-only disk). Replace with MongoDB before deploying there.
import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "data");

function read(name) {
  try {
    return JSON.parse(fs.readFileSync(path.join(dir, name), "utf8"));
  } catch {
    return [];
  }
}
function write(name, data) {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, name), JSON.stringify(data, null, 2));
}

export const findUserByEmail = (email) => read("users.json").find((u) => u.email === email);
export const findUserById = (id) => read("users.json").find((u) => u.id === id);
export function addUser(user) {
  write("users.json", [...read("users.json"), user]);
}

export const getRequestsByUser = (userId) =>
  read("requests.json").filter((r) => r.userId === userId).sort((a, b) => b.createdAt - a.createdAt);
export function addRequest(request) {
  write("requests.json", [...read("requests.json"), request]);
}
