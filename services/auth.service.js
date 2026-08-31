import bcrypt from "bcrypt";
import { findUserByEmail } from "@/repositories/user.repository";
import { generateToken } from "@/lib/jwt";

export async function loginUser({ email, password }) {
  if (!email || !password) {
    throw new Error("Email and password are required");
  }

  const user = await findUserByEmail(email);

  if (!user) {
    return {
      success: false,
      status: 401,
      message: "Invalid email or password",
    };
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    return {
      success: false,
      status: 401,
      message: "Invalid email or password",
    };
  }

  const token = await generateToken({
    userId: user.id,
    role: user.role,
    email: user.email,
  });

  return {
    success: true,
    status: 200,
    message: "Login successful",

    token,

    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
}
