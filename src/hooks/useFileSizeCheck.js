import { toast } from "sonner";
import { logger } from "src/utils/logger";

export const useFileSizeCheck = async (file) => {
  // logger.log("file:",file)
  try {
    const MAX_SIZE_MB = 50;
    const fileSizeInMB = file.size / (1024 * 1024);

    if (fileSizeInMB > MAX_SIZE_MB) {
      toast.warning(`The file size exceeds the maximum limit of ${MAX_SIZE_MB} MB. Please upload a smaller file.`);
      return false;
    }

    // logger.log("File is within the allowed size:", file);
    return true;
  } catch (error) {
    // logger.error("Error checking file size:", error);
    toast.error("An error occurred while checking the file size. Please try again.");
    return false;
  }
};
