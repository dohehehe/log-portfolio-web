const QNA_API = "/api/qna";

async function parseResponse(response) {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error ?? "Request failed.");
  }

  return data;
}

export async function fetchQnas() {
  const response = await fetch(QNA_API);

  return parseResponse(response);
}

export async function fetchQna(id) {
  const response = await fetch(`${QNA_API}/${id}`);

  return parseResponse(response);
}

export async function createQna({ text }) {
  const response = await fetch(QNA_API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  return parseResponse(response);
}

export async function updateQna(id, { text }) {
  const response = await fetch(`${QNA_API}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  return parseResponse(response);
}

export async function deleteQna(id) {
  const response = await fetch(`${QNA_API}/${id}`, {
    method: "DELETE",
  });

  return parseResponse(response);
}
