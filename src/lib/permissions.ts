export const PERMISSIONS = [
  {
    key: "cards.read",
    name: "Read open cards",
    description: "View active drill cards, including the prompt and the required whole words.",
  },
  {
    key: "cards.write",
    name: "Write drill cards",
    description: "Add and edit a prompt and its required words. This does not change a role.",
  },
  {
    key: "pastes.read.own",
    name: "Read own pastes",
    description: "View answers the signed-in learner has pasted.",
  },
  {
    key: "pastes.write.own",
    name: "Paste an answer",
    description: "Paste one answer on an open card. The text is stored. It is not compiled or run.",
  },
  {
    key: "pastes.read.all",
    name: "Read every paste",
    description: "View every learner paste on this Drill Card desk.",
  },
  {
    key: "filings.read",
    name: "Read every filing",
    description: "View DRILL lines for every paste.",
  },
  {
    key: "users.read",
    name: "Read accounts",
    description: "View the account directory.",
  },
  {
    key: "users.write",
    name: "Edit account details",
    description: "Create accounts and update names and contact details. Role changes stay with admins.",
  },
  {
    key: "users.delete",
    name: "Delete accounts",
    description: "Remove an account. Admin server actions only. Staff actions refuse this.",
  },
  {
    key: "roles.write",
    name: "Edit roles",
    description: "Change role descriptions and permissions. Admin server actions only. Staff actions refuse this.",
  },
  {
    key: "jobs.read",
    name: "Read jobs",
    description: "View the DRILL queue.",
  },
  {
    key: "jobs.process",
    name: "Process jobs",
    description: "Run due DRILL jobs and enqueue a filing pass.",
  },
  {
    key: "settings.write",
    name: "Edit settings",
    description: "Change desk settings, including the drillEnabled flag.",
  },
  {
    key: "blog.write",
    name: "Edit the journal",
    description: "Publish and edit journal posts.",
  },
  {
    key: "content.write",
    name: "Edit site content",
    description: "Edit listed prices, quotes, and the mark register.",
  },
  {
    key: "notifications.read",
    name: "Read all notices",
    description: "View in-app notices across accounts.",
  },
  {
    key: "audit.read",
    name: "Read the audit log",
    description: "View the audit trail. Paste bodies are not copied into the trail.",
  },
  {
    key: "export.all",
    name: "Export the desk",
    description: "Download CSV files for every paste, every filing, and the card list.",
  },
  {
    key: "messages.read",
    name: "Read contact messages",
    description: "View messages sent from the public contact form.",
  },
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number]["key"];

export const STAFF_EXCLUDED: PermissionKey[] = ["users.delete", "roles.write"];

export const USER_PERMISSIONS: PermissionKey[] = ["cards.read", "pastes.read.own", "pastes.write.own"];

export function can(user: { role: string; permissions: string[] }, permission: string) {
  return user.role === "ADMIN" || user.permissions.includes(permission);
}

export function isStaffDesk(role: string) {
  return role === "ADMIN" || role === "STAFF";
}
