import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/db/db";

export const POST = async (req: NextRequest) => {
  const body = await req.json();
  const { name, email, password, image } = body;

  if (!email || !name || !password) {
    return NextResponse.json(
      {
        status: false,
        message: "Missing fields",
      },
      { status: 400 }
    );
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await db.users.create({
    data: {
      name,
      email,
      password: hashedPassword,
      image: image,
    },
  });

  return NextResponse.json({
    status: true,
    message: "Successfully signed in",
    user: user,
  });
};
