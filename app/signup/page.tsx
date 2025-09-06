"use client";
import axios from "axios";
import { Loader } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface IUser {
  name: string;
  email: string;
  password: string;
  image?: string;
}

const Signup = () => {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit } = useForm<IUser>({
    defaultValues: {
      email: "",
      image: "",
      name: "",
      password: "",
    },
  });

  const handleSignup = async (data: IUser) => {
    try {
      setLoading(true);
      const res = await axios.post("/api/register", data);
      console.log(res.data);
    } catch (error: any) {
      console.log(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleSignup)} className="flex flex-col gap-3">
      <h1>Signup</h1>
      <label htmlFor="email">Email:</label>
      <input
        type="email"
        id="email"
        {...register("email")}
        placeholder="Email"
      />
      <label htmlFor="image">Image:</label>
      <input
        type="text"
        id="image"
        {...register("image")}
        placeholder="Image"
      />
      <label htmlFor="name">Name:</label>
      <input type="text" id="name" {...register("name")} placeholder="Name" />
      <label htmlFor="password">Password:</label>
      <input
        type="password"
        id="password"
        {...register("password")}
        placeholder="Password"
      />
      <button
        type="submit"
        className="bg-purple-600 text-white p-3 cursor-pointer flex items-center justify-center"
        disabled={loading}
        aria-disabled={loading}
      >
        {loading ? <Loader className="animate-spin" /> : "Signup"}
      </button>
    </form>
  );
};

export default Signup;
