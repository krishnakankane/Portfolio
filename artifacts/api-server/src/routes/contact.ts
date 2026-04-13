import { Router } from "express";
import fs from "fs";
import path from "path";

const router = Router();

const DATA_FILE = path.join(__dirname, "..", "data", "contacts.json");

function readContacts(): Array<Record<string, string>> {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, "[]", "utf-8");
    }
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  } catch {
    return [];
  }
}

function saveContacts(contacts: Array<Record<string, string>>): void {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(DATA_FILE, JSON.stringify(contacts, null, 2), "utf-8");
}

router.post("/contact", (req, res) => {
  const { name, email, phone, message } = req.body as Record<string, string>;

  if (!name?.trim() || !email?.trim() || !phone?.trim()) {
    res.status(400).json({ error: "Name, email, and phone are required." });
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    res.status(400).json({ error: "Please provide a valid email address." });
    return;
  }

  const contacts = readContacts();
  const entry = {
    id: Date.now().toString(),
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    message: (message ?? "").trim(),
    submittedAt: new Date().toISOString(),
  };
  contacts.push(entry);
  saveContacts(contacts);

  res.status(201).json({ success: true, message: "Thanks! I'll be in touch soon." });
});

router.get("/contact", (_req, res) => {
  const contacts = readContacts();
  res.json({ count: contacts.length, contacts });
});

export default router;
