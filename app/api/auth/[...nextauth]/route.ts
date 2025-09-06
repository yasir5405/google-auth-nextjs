import { db } from "@/db/db";
import bcrypt from "bcryptjs";
import NextAuth, { type AuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";

export const authOptions: AuthOptions = {
  providers: [
    Credentials({
      name: "email",
      credentials: {
        email: { label: "Email", placeholder: "john@doe.com", type: "email" },
        password: {
          label: "Password",
          placeholder: "********",
          type: "Password",
        },
      },
      async authorize(credentials) {
        const email = credentials?.email;
        const password = credentials?.password;
        if (!password) return null;

        const user = await db.users.findFirst({
          where: {
            email: email,
          },
        });
        if (!user?.password) return null;
        if (!user) return null;

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) return null;

        console.log(email);
        console.log(password);

        return {
          id: String(user.id),
          email: user.email,
          name: user.name,
          image: user.image,
        };
      },
    }),
    Google({
      clientId: String(process.env.GOOGLE_CLIENT_ID),
      clientSecret: String(process.env.GOOGLE_CLIENT_SECRET),
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code",
        },
      },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === "google") {
        const existingUser = await db.users.findFirst({
          where: {
            email: user?.email,
          },
        });
        if (existingUser && existingUser.image === null) {
          await db.users.update({
            where: {
              id: existingUser.id,
            },
            data: {
              image: user?.image,
            },
          });
        }
        if (!existingUser) {
          await db.users.create({
            data: {
              email: user.email!,
              name: user.name ?? "",
              image: user.image ?? "",
            },
          });
        }
      }
      return true;
    },

    async session({ session, token }) {
      if (token.sub) (session.user as any).id = token.sub;
      return session;
    },
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
