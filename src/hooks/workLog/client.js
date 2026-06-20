const WORK_LOG_API = "/api/work-log";

async function parseResponse(response) {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error ?? "Request failed.");
  }

  return data;
}

export async function fetchWorkLogs({ date } = {}) {
  const params = date ? `?date=${encodeURIComponent(date)}` : "";
  const response = await fetch(`${WORK_LOG_API}${params}`);

  return parseResponse(response);
}

export async function fetchWorkLog(id) {
  const response = await fetch(`${WORK_LOG_API}/${id}`);

  return parseResponse(response);
}

export async function createWorkLog({ contents, date = null }) {
  const response = await fetch(WORK_LOG_API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contents, date }),
  });

  return parseResponse(response);
}

export async function updateWorkLog(id, { contents, date }) {
  const response = await fetch(`${WORK_LOG_API}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contents, date }),
  });

  return parseResponse(response);
}

export async function deleteWorkLog(id) {
  const response = await fetch(`${WORK_LOG_API}/${id}`, {
    method: "DELETE",
  });

  return parseResponse(response);
}
