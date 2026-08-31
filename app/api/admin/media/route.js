import { NextResponse } from "next/server";

import { uploadMedia } from "@/services/media.service";

export async function POST(request) {
  try {
    const formData = await request.formData();

    const file = formData.get("file");

    const uploadedBy = request.headers.get("x-user-id");

    if (!file || typeof file === "string") {
      return NextResponse.json(
        {
          success: false,
          message: "File is required",
        },
        {
          status: 400,
        },
      );
    }

    if (file.type !== "image/webp") {
      return NextResponse.json(
        { success: false, message: "Only WebP images are allowed" },
        { status: 400 },
      );
    }

    const MAX_FILE_SIZE = 1 * 1024 * 1024;

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { success: false, message: "File size must be less than 1 MB" },
        { status: 400 },
      );
    }

    const mediaAsset = await uploadMedia(file, uploadedBy);

    return NextResponse.json(
      {
        success: true,
        message: "Media uploaded successfully",
        data: mediaAsset,
      },
      {
        status: 201,
      },
    );
  } catch (error) {
    console.error("Upload Media Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to upload media",
      },
      {
        status: 500,
      },
    );
  }
}
