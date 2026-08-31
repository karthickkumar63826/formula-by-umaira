import { uploadToCloudinary, deleteFromCloudinary } from "@/lib/cloudinary";

export async function uploadMedia(file) {
  if (!file) {
    throw new Error("File is required");
  }

  const uploadResult = await uploadToCloudinary(file, {
    folder: "fbu",
  });

  return {
    storageKey: uploadResult.public_id,
    imageUrl: uploadResult.secure_url,
  };
}

export async function replaceMedia(file, oldStorageKey, oldMimeType) {
  if (!file) {
    throw new Error("File is required");
  }

  if (!oldStorageKey) {
    throw new Error("Old storage key is required");
  }

  const uploadResult = await uploadToCloudinary(file, {
    folder: "fbu",
  });

  try {
    await deleteFromCloudinary(oldStorageKey, oldMimeType);

    return {
      storageKey: uploadResult.public_id,
      imageUrl: uploadResult.secure_url,
    };
  } catch (error) {
    await deleteFromCloudinary(uploadResult.public_id, file.type);

    throw error;
  }
}

export async function removeMedia(storageKey, mimeType) {
  if (!storageKey) {
    throw new Error("Storage key is required");
  }

  await deleteFromCloudinary(storageKey, mimeType);

  return {
    success: true,
    message: "Media deleted successfully",
  };
}
