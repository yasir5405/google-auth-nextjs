import { getServerSession } from "next-auth";
import { authOptions } from "./api/auth/[...nextauth]/route";
import LogoutButton from "@/components/LogoutButton";
import SignInButton from "@/components/SignInButton";
import Image from "next/image";

export default async function Home() {
  const session = await getServerSession(authOptions);
  return (
    <div>
      <h1>Hi {session?.user?.name}</h1>
      <h1>You email is: {session?.user?.email}</h1>

      {session?.user?.image && (
        <Image
          src={session.user.image}
          alt={session.user.name ?? "User avatar"}
          width={48}
          height={48}
          className="rounded-full"
        />
      )}

      {session?.user ? <LogoutButton /> : <SignInButton />}
    </div>
  );
}
