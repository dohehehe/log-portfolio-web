const COMMENT_API = "/api/comment";

async function parseResponse(response) {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error ?? "Request failed.");
  }

  return data;
}

function buildQuery({ logId, visible } = {}) {
  const params = new URLSearchParams();

  if (logId) {
    params.set("log_id", logId);
  }

  if (visible !== undefined && visible !== null) {
    params.set("visible", String(visible));
  }

  const query = params.toString();
  return query ? `?${query}` : "";
}

export async function fetchComments({ logId, visible } = {}) {
  const response = await fetch(`${COMMENT_API}${buildQuery({ logId, visible })}`);

  return parseResponse(response);
}

export async function fetchComment(id) {
  const response = await fetch(`${COMMENT_API}/${id}`);

  return parseResponse(response);
}

export async function createComment({
  text,
  log_id,
  visible = true,
  admin = false,
}) {
  const response = await fetch(COMMENT_API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, log_id, visible, admin }),
  });

  return parseResponse(response);
}

export async function updateComment(id, { text, log_id, visible, admin }) {
  const response = await fetch(`${COMMENT_API}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, log_id, visible, admin }),
  });

  return parseResponse(response);
}

export async function deleteComment(id) {
  const response = await fetch(`${COMMENT_API}/${id}`, {
    method: "DELETE",
  });

  return parseResponse(response);
}
