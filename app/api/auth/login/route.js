import { NextResponse } from "next/server";
import { loginUser } from "@/services/auth.service";

export async function POST(request) {
  try {
    const body = await request.json();

    const result = await loginUser(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: result.message,
        },
        {
          status: result.status,
        },
      );
    }

    const response = NextResponse.json(
      {
        success: true,
        message: result.message,
        data: result.user,
      },
      {
        status: result.status,
      },
    );

    response.cookies.set("auth_token", result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Login Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to login",
      },
      {
        status: 500,
      },
    );
  }
}
