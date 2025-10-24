import { apiRequest } from "./client";

export const uploadCsvFiles = async (
  files,
  { calculateEfficiency = true, additionalParams = {} } = {}
) => {
  const formData = new FormData();
  files.forEach((file) => {
    formData.append("files", file);
  });

  const query = {
    calculate_efficiency: calculateEfficiency ? "true" : "false",
    ...additionalParams,
  };

  const response = await apiRequest("/upload-csv", {
    method: "POST",
    body: formData,
    query,
  });

  return response.data;
};

export const getTripsByPlate = async (
  plate,
  { includeEfficiency = true, additionalParams = {} } = {}
) => {
  if (!plate) {
    throw new Error("Vehicle plate is required to fetch trips");
  }

  const query = {
    include_efficiency: includeEfficiency ? "true" : "false",
    ...additionalParams,
  };

  const response = await apiRequest(`/trips/${encodeURIComponent(plate)}`, {
    method: "GET",
    query,
  });

  return response.data;
};

export const getAllTrips = async (query = {}) => {
  const response = await apiRequest("/trips", {
    method: "GET",
    query,
  });

  return response.data;
};

export const listFiles = async () => {
  const response = await apiRequest("/files", {
    method: "GET",
  });

  return response.data;
};

export const deleteFile = async (filename) => {
  if (!filename) {
    throw new Error("Filename is required to delete a file");
  }

  const response = await apiRequest(`/files/${encodeURIComponent(filename)}`, {
    method: "DELETE",
  });

  return response.data;
};

export const processAllFiles = async (
  { calculateEfficiency = true, additionalParams = {} } = {}
) => {
  const query = {
    calculate_efficiency: calculateEfficiency ? "true" : "false",
    ...additionalParams,
  };

  const response = await apiRequest("/process-all", {
    method: "POST",
    query,
  });

  return response.data;
};

export const getCacheStats = async () => {
  const response = await apiRequest("/cache/stats", {
    method: "GET",
  });

  return response.data;
};

export const clearCache = async () => {
  const response = await apiRequest("/cache/clear", {
    method: "DELETE",
  });

  return response.data;
};

export const healthCheck = async () => {
  const response = await apiRequest("/health", {
    method: "GET",
  });

  return response.data;
};