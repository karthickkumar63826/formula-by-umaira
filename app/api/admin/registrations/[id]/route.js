import { NextResponse } from "next/server";

import {
  getRegistrationById,
  updateRegistrationService,
  deleteRegistrationService,
} from "@/services/register.service";

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    const registration = await getRegistrationById(id);

    return NextResponse.json(
      {
        success: true,
        data: registration,
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    console.error("Get Registration Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to fetch registration",
      },
      {
        status: 500,
      },
    );
  }
}

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;

    const body = await request.json();

    const registration = await updateRegistrationService(id, body);

    return NextResponse.json(
      {
        success: true,
        message: "Registration updated successfully",
        data: registration,
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    console.error("Update Registration Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to update registration",
      },
      {
        status: 500,
      },
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    const result = await deleteRegistrationService(id);

    return NextResponse.json(result, {
      status: 200,
    });
  } catch (error) {
    console.error("Delete Registration Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to delete registration",
      },
      {
        status: 500,
      },
    );
  }
}
