const DEFAULT_TIMEOUT_MS = 30000;
const API_BASE_URL = "http://localhost:5123";

const resolveBaseUrl = () => {
  return sessionStorage.getItem("apiBaseUrlOverride") ?? API_BASE_URL;
};

const buildQueryString = (query) => {
  if (!query || typeof query !== "object") {
    return "";
  }

  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value === undefined || value === null) {
      return;
    }

    if (Array.isArray(value)) {
      value.forEach((entry) => {
        if (entry !== undefined && entry !== null) {
          params.append(key, String(entry));
        }
      });
    } else {
      params.append(key, String(value));
    }
  });

  const queryString = params.toString();
  return queryString ? `?${queryString}` : "";
};

const parseBody = async (response) => {
  const contentType = response.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  return response.text();
};

const normaliseBody = (body, headers) => {
  if (!body) {
    return { payload: undefined, headers };
  }

  if (body instanceof FormData || body instanceof Blob) {
    return { payload: body, headers };
  }

  if (typeof body === "string") {
    if (!headers.has("Content-Type")) {
      headers.set("Content-Type", "text/plain;charset=UTF-8");
    }
    return { payload: body, headers };
  }

  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  return { payload: JSON.stringify(body), headers };
};

export const apiRequest = async (
  path,
  {
    method = "GET",
    headers: customHeaders,
    body,
    query,
    timeout = DEFAULT_TIMEOUT_MS,
  } = {}
) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const headers = new Headers(customHeaders || {});
    const { payload, headers: normalisedHeaders } = normaliseBody(
      body,
      headers
    );
    const queryString = buildQueryString(query);
    const url = `${resolveBaseUrl()}${path}${queryString}`;

    const response = await fetch(url, {
      method,
      headers: normalisedHeaders,
      body: payload,
      signal: controller.signal,
    });

    const responseBody = await parseBody(response);

    if (!response.ok) {
      const errorMessage =
        (responseBody && responseBody.message) ||
        `Request to ${path} failed with status ${response.status}`;
      const error = new Error(errorMessage);
      error.status = response.status;
      error.body = responseBody;
      throw error;
    }

    return {
      status: response.status,
      data: responseBody,
    };
  } catch (error) {
    if (error.name === "AbortError") {
      const abortError = new Error("Request timed out");
      abortError.code = "TIMEOUT";
      throw abortError;
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
};

export const setApiBaseUrl = (url) => {
  if (typeof url === "string" && url.trim().length > 0) {
    sessionStorage.setItem("apiBaseUrlOverride", url.trim());
  }
};

export const getApiBaseUrl = () => {
  return resolveBaseUrl();
};
