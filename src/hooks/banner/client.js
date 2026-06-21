const BANNER_API = "/api/banner";

async function parseResponse(response) {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error ?? "Request failed.");
  }

  return data;
}

export async function fetchBanners() {
  const response = await fetch(BANNER_API);

  return parseResponse(response);
}

export async function fetchBanner(id) {
  const response = await fetch(`${BANNER_API}/${id}`);

  return parseResponse(response);
}

export async function createBanner(payload) {
  const response = await fetch(BANNER_API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  return parseResponse(response);
}

export async function updateBanner(id, payload) {
  const response = await fetch(`${BANNER_API}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  return parseResponse(response);
}

export async function deleteBanner(id) {
  const response = await fetch(`${BANNER_API}/${id}`, {
    method: "DELETE",
  });

  return parseResponse(response);
}
