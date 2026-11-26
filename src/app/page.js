import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-purple-500 to-blue-400 p-6"> 
      <div className="container mx-auto flex flex-col justify-center items-center">
        <h2 className="text-4xl text-white font-bold mb-4 p-1">
          Browse our blog collection
          </h2>
        <Link className="bg-white text-sm text-black-700 font-semibold py-2 px-6 rounded"
        href={'/blogs'}>
        Explore...
        </Link>
      </div>
    </div>
   
  );
}
