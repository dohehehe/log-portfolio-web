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

export async function fetchWorkLogsPage({
  date,
  limit = 30,
  offset = 0,
} = {}) {
  const params = new URLSearchParams({
    limit: String(limit),
    offset: String(offset),
  });

  if (date) {
    params.set("date", date);
  }

  const response = await fetch(`${WORK_LOG_API}?${params.toString()}`);

  return parseResponse(response);
}

export async function fetchWorkLog(id) {
  const response = await fetch(`${WORK_LOG_API}/${id}`);

  return parseResponse(response);
}

export async function createWorkLog({ contents, date = null, video_url = null }) {
  const response = await fetch(WORK_LOG_API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contents, date, video_url }),
  });

  return parseResponse(response);
}

export async function updateWorkLog(id, { contents, date, video_url }) {
  const response = await fetch(`${WORK_LOG_API}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contents, date, video_url }),
  });

  return parseResponse(response);
}

export async function deleteWorkLog(id) {
  const response = await fetch(`${WORK_LOG_API}/${id}`, {
    method: "DELETE",
  });

  return parseResponse(response);
}
