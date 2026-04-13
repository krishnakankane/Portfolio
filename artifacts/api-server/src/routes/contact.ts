import { Router } from "express";
import { objectStorageClient } from "../lib/objectStorage";

const router = Router();

const BUCKET_ID = process.env["DEFAULT_OBJECT_STORAGE_BUCKET_ID"] ?? "";

async function saveContactToBucket(entry: Record<string, string>): Promise<void> {
  const bucket = objectStorageClient.bucket(BUCKET_ID);
  const fileName = `contacts/contact-${entry.id}.json`;
  const file = bucket.file(fileName);
  await file.save(JSON.stringify(entry, null, 2), {
    contentType: "application/json",
    metadata: { cacheControl: "no-cache" },
  });
}

async function listContactsFromBucket(): Promise<Array<Record<string, string>>> {
  const bucket = objectStorageClient.bucket(BUCKET_ID);
  const [files] = await bucket.getFiles({ prefix: "contacts/" });
  const contacts: Array<Record<string, string>> = [];
  for (const file of files) {
    const [content] = await file.download();
    contacts.push(JSON.parse(content.toString("utf-8")) as Record<string, string>);
  }
  contacts.sort((a, b) => (a.submittedAt > b.submittedAt ? -1 : 1));
  return contacts;
}

router.post("/contact", async (req, res) => {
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

  const entry: Record<string, string> = {
    id: Date.now().toString(),
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    message: (message ?? "").trim(),
    submittedAt: new Date().toISOString(),
  };

  try {
    await saveContactToBucket(entry);
    res.status(201).json({ success: true, message: "Thanks! I'll be in touch soon." });
  } catch (err) {
    console.error("Failed to save contact to bucket:", err);
    res.status(500).json({ error: "Failed to save your message. Please try again." });
  }
});

router.get("/contact", async (_req, res) => {
  try {
    const contacts = await listContactsFromBucket();
    res.json({ count: contacts.length, contacts });
  } catch (err) {
    console.error("Failed to read contacts from bucket:", err);
    res.status(500).json({ error: "Failed to retrieve contacts." });
  }
});

export default router;
