"use client";
import axios from "axios";
import { error } from "console";
import Link from "next/link";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const router= useRouter();

  const logout= async ()=>{
    try{
      await axios.get("/api/users/logout");
      toast.success("Logout Successfull");
      router.push("/login");
    }
    catch(error: any){
      toast.error(error.message);
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="font-bold">Profile</h1>
      <hr />
      <p>profile page</p>
      <hr/>
      <button 
        onClick={logout}
        className="bg-blue-600 mt-4 hover:bg-blue-900 text-white font-bold rounded px-3 py-1">LogOut</button>
    </div>
  );
}
