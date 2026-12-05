import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { JOURNAL } from "../src/lib/journal";
import { enqueueDrill, processDueJobs } from "../src/lib/jobs";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS, type PermissionKey } from "../src/lib/permissions";
import {
  DRILL_OFF_MESSAGE,
  filingLine,
  formatMissing,
  missingWords,
  parseRequiredWords,
  SEEDED_ANSWER,
  SEEDED_LINE,
  SEEDED_MISSING,
  SEEDED_PROMPT,
  SEEDED_REQUIRED,
  wholeTokens,
} from "../src/lib/words";

const prisma = new PrismaClient();

function assertRules() {
  if (SEEDED_PROMPT !== "Write a function that adds two whole numbers.") {
    throw new Error("The seeded prompt must stay exact.");
  }
  if (SEEDED_REQUIRED.join(", ") !== "function, return") {
    throw new Error("The seeded required words must be function and return.");
  }
  const tokens = wholeTokens(SEEDED_ANSWER);
  if (!tokens.has("function")) throw new Error("The seeded answer must contain the whole word function.");
  if (tokens.has("return")) throw new Error("The seeded answer must not contain the whole word return.");
  const seededMissing = missingWords(SEEDED_ANSWER, SEEDED_REQUIRED);
  if (formatMissing(seededMissing) !== SEEDED_MISSING || filingLine(seededMissing) !== SEEDED_LINE) {
    throw new Error("The seeded answer must file Missing: return.");
  }
  const longer = missingWords("returning the total from a functionality helper", ["function", "return"]);
  if (formatMissing(longer) !== "function, return") {
    throw new Error("A longer word must not satisfy a required word.");
  }
  const cased = missingWords("Return the FUNCTION result.", ["function", "return"]);
  if (cased.length !== 0 || filingLine(cased) !== "Missing: none") {
    throw new Error("Letter case must not decide a whole-word match.");
  }
  if (parseRequiredWords("function, return").join(", ") !== "function, return") {
    throw new Error("Comma-separated required words must parse in order.");
  }
  if (DRILL_OFF_MESSAGE !== "drillEnabled is off. Stored lines were left as filed.") {
    throw new Error("The paused DRILL message must stay exact.");
  }
}

const start = new Date("2026-04-06T09:00:00.000Z");
function at(minutes: number) {
  return new Date(start.getTime() + minutes * 60 * 1000);
}

async function main() {
  assertRules();

  await prisma.job.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.drillFiling.deleteMany();
  await prisma.paste.deleteMany();
  await prisma.card.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.user.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.role.deleteMany();
  await prisma.permission.deleteMany();

  const permissionRows = await Promise.all(
    PERMISSIONS.map((permission) =>
      prisma.permission.create({
        data: { key: permission.key, name: permission.name, description: permission.description },
      }),
    ),
  );
  const byKey = Object.fromEntries(permissionRows.map((row) => [row.key, row]));

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Runs the Green Desk. Can edit roles, delete accounts, and turn drillEnabled on or off.",
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "Writes cards and reads the room. Cannot edit roles or delete users.",
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "A learner. Pastes one answer per card and reads the filed missing words.",
    },
  });

  const allKeys = PERMISSIONS.map((permission) => permission.key);
  const staffKeys = allKeys.filter((key) => !STAFF_EXCLUDED.includes(key as PermissionKey));

  async function grant(roleId: string, keys: readonly string[]) {
    await prisma.rolePermission.createMany({
      data: keys.map((key) => ({ roleId, permissionId: byKey[key].id })),
    });
  }
  await grant(adminRole.id, allKeys);
  await grant(staffRole.id, staffKeys);
  await grant(userRole.id, USER_PERMISSIONS);

  const adminPassword = await bcrypt.hash("Admin12345!", 10);
  const staffPassword = await bcrypt.hash("Staff12345!", 10);
  const userPassword = await bcrypt.hash("User12345!", 10);

  const admin = await prisma.user.create({
    data: {
      name: "Nadia Cole",
      email: "admin@drillcard.test",
      passwordHash: adminPassword,
      phone: "555-0148",
      address: "18 Green Desk",
      roleId: adminRole.id,
    },
  });
  const staff = await prisma.user.create({
    data: {
      name: "Owen Briggs",
      email: "staff@drillcard.test",
      passwordHash: staffPassword,
      phone: "555-0164",
      address: "18 Green Desk, coach room",
      roleId: staffRole.id,
    },
  });
  const learner = await prisma.user.create({
    data: {
      name: "Lena Ortiz",
      email: "user@drillcard.test",
      passwordHash: userPassword,
      phone: "555-0190",
      address: "4 Maple Court",
      roleId: userRole.id,
    },
  });

  const settings: Array<[string, string]> = [
    ["companyName", "Drill Card"],
    ["supportEmail", "hello@drillcard.test"],
    ["deskName", "Green Desk"],
    ["drillEnabled", "true"],
  ];
  for (const [key, value] of settings) {
    await prisma.setting.create({ data: { key, value } });
  }

  const cards = [
    {
      lane: "Functions",
      title: "Add two whole numbers",
      prompt: SEEDED_PROMPT,
      requiredWords: SEEDED_REQUIRED.join(", "),
      authorId: admin.id,
      minutes: 0,
    },
    {
      lane: "Maps",
      title: "Name and value",
      prompt: "In one or two sentences, name the two parts stored together in a map.",
      requiredWords: "key, value",
      authorId: admin.id,
      minutes: 10,
    },
    {
      lane: "Lines",
      title: "A waiting line",
      prompt: "Describe a queue using the two end words a coach asked for.",
      requiredWords: "front, back",
      authorId: staff.id,
      minutes: 20,
    },
    {
      lane: "Lookup",
      title: "Faster lookup",
      prompt: "Explain what an index is for when you look something up.",
      requiredWords: "index, lookup",
      authorId: admin.id,
      minutes: 30,
    },
    {
      lane: "Loops",
      title: "Count in a loop",
      prompt: "Write two sentences about repeating work and keeping a count.",
      requiredWords: "loop, count",
      authorId: admin.id,
      minutes: 40,
    },
    {
      lane: "Notes",
      title: "A note for the reader",
      prompt: "Say what a comment is for in source text, using both required words.",
      requiredWords: "comment, reader",
      authorId: staff.id,
      minutes: 50,
    },
  ];

  const createdCards = [];
  for (const card of cards) {
    createdCards.push(
      await prisma.card.create({
        data: {
          lane: card.lane,
          title: card.title,
          prompt: card.prompt,
          requiredWords: card.requiredWords,
          authorId: card.authorId,
          createdAt: at(card.minutes),
        },
      }),
    );
  }

  const pastes = [
    { card: createdCards[0], body: SEEDED_ANSWER, minutes: 70 },
    {
      card: createdCards[1],
      body: "A map keeps a key beside a value so a later lookup can find that pair.",
      minutes: 80,
    },
    {
      card: createdCards[2],
      body: "People wait in a line and leave from the end that has been waiting longer.",
      minutes: 90,
    },
  ];

  for (const row of pastes) {
    await prisma.paste.create({
      data: {
        userId: learner.id,
        cardId: row.card.id,
        body: row.body,
        createdAt: at(row.minutes),
        updatedAt: at(row.minutes),
      },
    });
  }

  for (const post of JOURNAL) {
    await prisma.blogPost.create({ data: { ...post, published: true } });
  }

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Lena Ortiz",
        role: "Learner on the Green Desk",
        quote: "I pasted a short answer that used function and left return out. The desk filed that one missing word.",
        sortOrder: 0,
      },
      {
        name: "Owen Briggs",
        role: "Coach",
        quote: "I can see which required words a cohort keeps missing without treating their paste as a program.",
        sortOrder: 1,
      },
      {
        name: "Nadia Cole",
        role: "Studio lead",
        quote: "Staff write cards and read filings. Role edits and account removal stay with the admin action.",
        sortOrder: 2,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Practice seat",
        price: "$0",
        period: "month",
        description: "One learner on the Green Desk, with open cards and personal filings.",
        features: "Open cards\nOwn pastes\nOwn filings\nPublic journal",
        highlighted: false,
        sortOrder: 0,
      },
      {
        name: "Coach seat",
        price: "$36",
        period: "month",
        description: "A staff seat for a small cohort. Listed price. This desk does not take payment.",
        features: "Write cards\nRead every paste\nQueue DRILL\nCSV for the room",
        highlighted: true,
        sortOrder: 1,
      },
      {
        name: "Studio seat",
        price: "$120",
        period: "month",
        description: "The admin seat for the desk. Listed price. This desk does not take payment.",
        features: "Edit roles\nRemove accounts\ndrillEnabled flag\nAudit trail",
        highlighted: false,
        sortOrder: 2,
      },
    ],
  });

  await prisma.mediaAsset.createMany({
    data: [
      {
        name: "Green bar icon",
        path: "/icon",
        mime: "image/png",
        note: "App icon. Black field with green bars. Generated by the app, not uploaded.",
      },
      {
        name: "Sample card",
        path: "/sample",
        mime: "text/html",
        note: "Public worked example for the add-two-numbers card.",
      },
    ],
  });

  await prisma.contactMessage.create({
    data: {
      name: "Ruth Abebe",
      email: "ruth@northstudio.test",
      subject: "Coach seats for a Saturday cohort",
      message: "We have eight candidates practicing explanations. Can the Green Desk hold a coach seat and a learner seat without a checkout on the site?",
      handled: false,
    },
  });

  const job = await enqueueDrill(undefined, admin.id);
  if (!job) throw new Error("Seed should enqueue one DRILL job.");
  const summary = await processDueJobs();
  if (summary.completed !== 1 || summary.failed !== 0) {
    throw new Error("Seed should complete one DRILL job.");
  }

  const filed = await prisma.drillFiling.findMany({
    include: { paste: { include: { card: true } } },
    orderBy: { paste: { createdAt: "asc" } },
  });
  const addCard = filed.find((row) => row.paste.card.prompt === SEEDED_PROMPT);
  if (!addCard || addCard.missing !== SEEDED_MISSING || addCard.line !== SEEDED_LINE) {
    throw new Error("The seeded paste must be filed as Missing: return.");
  }
  if (!wholeTokens(addCard.paste.body).has("function") || wholeTokens(addCard.paste.body).has("return")) {
    throw new Error("The stored paste must contain function and must not contain return.");
  }
  const mapCard = filed.find((row) => row.paste.card.title === "Name and value");
  const lineCard = filed.find((row) => row.paste.card.title === "A waiting line");
  if (!mapCard || mapCard.line !== "Missing: none") throw new Error("The map paste should file Missing: none.");
  if (!lineCard || lineCard.line !== "Missing: front, back") {
    throw new Error("The queue paste should file Missing: front, back.");
  }

  const openCards = await prisma.card.count({ where: { pastes: { none: {} } } });
  if (openCards !== 3) throw new Error("Three cards should still be waiting for a paste.");

  const flag = await prisma.setting.findUnique({ where: { key: "drillEnabled" } });
  if (flag?.value !== "true") throw new Error("drillEnabled must start on.");

  console.log(`Seeded Drill Card. Filed missing: ${addCard.missing}.`);
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
