import connectToDb from "@/database"
import Blog from "@/models/blog";
import { NextResponse } from "next/server";




export async function DELETE(req) {

    try{

        await connectToDb();

        

        const {searchParams} = new URL(req.url);
        const getCurrentBlogId= searchParams.get('id')

        if(!getCurrentBlogId){
            return NextResponse.json({
                success : false,
                message: 'Blog ID is required'
            })
        }

        const deleteBlog = await Blog.findByIdAndDelete(getCurrentBlogId)
        if(deleteBlog){
            return NextResponse.json({
                success: true,
                message: 'Blog deleted successfully'
            })
        } else {
            return NextResponse.json({
            success : false,
            message : 'Something went wrong! Please try again later'
        })
        }

    } catch(error) {
        console.log('Internal Server error', error);
        return NextResponse.json({
            success : false,
            message : 'Something went wrong! Please try again later'
        })
    }
}