const DEFAULT_RESUME_DRIVE_FILE_ID = "1AkmnjAhhros3jlmxVGqj7fetBcbHT7Ic";

export const RESUME_DRIVE_FILE_ID =
  (import.meta.env.VITE_RESUME_DRIVE_FILE_ID as string | undefined)?.trim() ||
  DEFAULT_RESUME_DRIVE_FILE_ID;

export const RESUME_FILENAME = "Tom_Sabu_Resume.pdf";
export const RESUME_PREVIEW_URL = `https://drive.google.com/file/d/${RESUME_DRIVE_FILE_ID}/preview?hl=en`;
export const RESUME_VIEW_URL = `https://drive.google.com/file/d/${RESUME_DRIVE_FILE_ID}/view?usp=sharing&hl=en`;
export const RESUME_DOWNLOAD_URL = `https://drive.google.com/uc?export=download&id=${RESUME_DRIVE_FILE_ID}&hl=en`;
