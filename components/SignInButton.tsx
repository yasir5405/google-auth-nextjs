"use client";

import { signIn } from "next-auth/react";

const SignInButton = () => {
  return (
    <button
      className="bg-sky-300 p-3 cursor-pointer"
      onClick={() => signIn("google")}
    >
      Sign in
    </button>
  );
};

export default SignInButton;
