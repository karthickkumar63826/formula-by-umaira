import { replaceMedia, removeMedia } from "@/services/media.service";
import { NextResponse } from "next/server";

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;

    const formData = await request.formData();

    const file = formData.get("file");

    if (!file || typeof file === "string") {
      return NextResponse.json(
        { success: false, message: "File is required" },
        { status: 400 },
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

    const mediaAsset = await replaceMedia(id, file);

    return NextResponse.json(
      {
        success: true,
        message: "Media updated successfully",
        data: mediaAsset,
      },
      { status: 200 },
    );
  } catch (error) {
    const status = error.message === "Media asset not found" ? 404 : 500;

    return NextResponse.json(
      { success: false, message: error.message || "Failed to update media" },
      { status },
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    const result = await removeMedia(id);

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    const status = error.message === "Media asset not found" ? 404 : 500;

    return NextResponse.json(
      { success: false, message: error.message || "Failed to delete media" },
      { status },
    );
  }
}
