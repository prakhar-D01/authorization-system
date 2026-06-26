"use client";
import axios from "axios";
import Link from "next/link";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useState,useEffect } from "react";

export default function ProfilePage() {
  const router= useRouter();
  const [data, setData]= useState("")

  const logout= async ()=>{
    try {
      await axios.get("/api/users/logout");
      toast.success("Logout Successful");
      router.push("/login");
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Something went wrong");
    }
  }

  const getUserDetails= async() =>{
    try {
      const res = await axios.get("/api/users/me");
      setData(res.data.data._id);
    } 
    catch (error: any) {
      toast.error(error.response?.data?.error || "Something went wrong");
    }
  }
  useEffect(() => {
    getUserDetails();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="font-bold">Profile</h1>
      <hr />
      <p>Profile Page</p>

      {data ? (
        <Link
          className="mt-4 rounded bg-green-600 px-3 py-1 text-white hover:bg-green-700"
          href={`/profile/${data}`}
        >
          VISIT MY PROFILE
        </Link>
      ): (
      <p>Loading profile</p>
      )}

      <hr />
      <button
        onClick={logout}
        className="bg-blue-600 mt-4 hover:bg-blue-900 text-white font-bold rounded px-3 py-1"
      >
        LogOut
      </button>
    </div>
  );
}
