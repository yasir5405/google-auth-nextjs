"use client";
import { signOut } from "next-auth/react";

const LogoutButton = () => {
  return (
    <button className="bg-red-700 p-3 cursor-pointer" onClick={() => signOut()}>
      Logout
    </button>
  );
};

export default LogoutButton;
