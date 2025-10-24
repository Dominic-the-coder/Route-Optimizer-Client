// Format filename to display name
// Remove extension and replace underscores with spaces
export const formatFilename = (filename) => {
  if (!filename) return "";

  // Remove file extension
  const nameWithoutExt = filename.replace(/\.(csv|CSV)$/, "");

  // Replace underscores with spaces
  const formattedName = nameWithoutExt.replace(/_/g, " ");

  return formattedName;
};

// Generate a unique ID for uploaded files
export const generateFileId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
