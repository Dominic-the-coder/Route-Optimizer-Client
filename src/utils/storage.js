import Papa from "papaparse";
import { formatFilename, generateFileId } from "./formatFilename";

const STORAGE_KEY = "route_optimizer_data";

// Get all uploaded data from localStorage
export const getAllData = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error reading from localStorage:", error);
    return [];
  }
};

// Save data to localStorage
export const saveData = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error("Error saving to localStorage:", error);
    return false;
  }
};

const buildFileGroupsByAge = (data) => {
  const fileMap = new Map();

  data.forEach((item) => {
    if (!item?.fileId) {
      return;
    }

    if (!fileMap.has(item.fileId)) {
      const timestamp = parseInt(item.fileId.split("-")[0], 10);
      fileMap.set(item.fileId, {
        fileId: item.fileId,
        fileName: item.fileName || item.name || "Unnamed file",
        timestamp: Number.isFinite(timestamp) ? timestamp : 0,
      });
    }
  });

  return Array.from(fileMap.values()).sort(
    (a, b) => (a.timestamp || 0) - (b.timestamp || 0)
  );
};

const trySaveWithEviction = (existingData, newEntries) => {
  if (newEntries.length === 0) {
    // Nothing new to persist; keep existing data as-is.
    return { success: true, evictedFiles: [] };
  }

  const initialAttempt = [...existingData, ...newEntries];
  if (saveData(initialAttempt)) {
    return { success: true, evictedFiles: [] };
  }

  let trimmedExisting = [...existingData];
  const evictedFiles = [];
  const fileGroups = buildFileGroupsByAge(existingData);

  for (const group of fileGroups) {
    trimmedExisting = trimmedExisting.filter(
      (item) => item.fileId !== group.fileId
    );
    evictedFiles.push({ fileId: group.fileId, fileName: group.fileName });

    const attemptData = [...trimmedExisting, ...newEntries];
    if (saveData(attemptData)) {
      return { success: true, evictedFiles };
    }
  }

  return { success: false, evictedFiles };
};

// Parse CSV file and add to storage
export const parseAndStoreCSV = (file) => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const fileId = generateFileId();
          const fileName = file.name;
          const displayName = formatFilename(fileName);

          // Transform CSV data to include metadata
          const transformedData = results.data.map((row, index) => ({
            id: `${fileId}-${index}`,
            fileId: fileId,
            fileName: fileName,
            name: displayName,
            date: row.date || "",
            time: row.time || "",
            status: row.status || "",
            route: row.route || "",
          }));

          // Get existing data and add new entries
          const existingData = getAllData();
          const { success, evictedFiles } = trySaveWithEviction(
            existingData,
            transformedData
          );

          if (success) {
            resolve({
              success: true,
              fileId,
              fileName,
              count: transformedData.length,
              evictedFiles,
            });
          } else {
            reject(
              new Error(
                "Failed to save data to storage. The file may be too large for this browser."
              )
            );
          }
        } catch (error) {
          reject(error);
        }
      },
      error: (error) => {
        reject(error);
      },
    });
  });
};

// Delete data by IDs
export const deleteDataByIds = (ids) => {
  try {
    const allData = getAllData();
    const filteredData = allData.filter((item) => !ids.includes(item.id));
    return saveData(filteredData);
  } catch (error) {
    console.error("Error deleting data:", error);
    return false;
  }
};

// Delete all data for a specific file
export const deleteFileData = (fileId) => {
  try {
    const allData = getAllData();
    const filteredData = allData.filter((item) => item.fileId !== fileId);
    return saveData(filteredData);
  } catch (error) {
    console.error("Error deleting file data:", error);
    return false;
  }
};

// Get unique files list
export const getUniqueFiles = () => {
  const allData = getAllData();
  const filesMap = new Map();

  allData.forEach((item) => {
    if (!filesMap.has(item.fileId)) {
      filesMap.set(item.fileId, {
        fileId: item.fileId,
        fileName: item.fileName,
        name: item.name,
        uploadDate: new Date(parseInt(item.fileId.split("-")[0])),
        recordCount: 0,
      });
    }
    filesMap.get(item.fileId).recordCount++;
  });

  return Array.from(filesMap.values()).sort(
    (a, b) => b.uploadDate - a.uploadDate
  );
};
