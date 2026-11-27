import connectToDb from "@/database";
import Blog from "@/models/blog";
import { NextResponse } from "next/server";



export async function GET(){

    try{
        await connectToDb();

        const getAllBlogs = await Blog.find({});

        return NextResponse.json({
            success: true,
            data: getAllBlogs
        });

    }catch(error){
        console.error(error);
        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong! Please try again later"
            },
            { status: 500 }
        );
    }
}
