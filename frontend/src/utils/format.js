// "Jane Doe" -> "JD"; falls back to the first letter of the email when no name is set.
export function getInitials(name, email = "") {
  const parts = (name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return (email[0] || "?").toUpperCase();
  const first = parts[0][0];
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

export function getFirstName(name) {
  return (name || "").trim().split(/\s+/)[0] || "";
}
