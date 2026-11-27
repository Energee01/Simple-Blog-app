import connectToDb from "@/database";
import Blog from "@/models/blog";
import Joi from "joi";
import { NextResponse } from "next/server";


const EditBlog= Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
})

export async function PUT(req){
    try{

        await connectToDb();

        const {searchParams} = new URL(req.url)
        const getAndUpdateCurrentBlogId = searchParams.get('id')

          if(!getAndUpdateCurrentBlogId){
            return NextResponse.json({
                success : false,
                message: 'Blog ID is required'
            })
        }
      
        const {title, description} = await req.json()
        const { error } = EditBlog.validate({
            title, 
            description,
        });

        if(error) {
            return NextResponse.json({
                success: false,
                message: error.details[0].message
            })
        }


        const updateBlog = await Blog.findByIdAndUpdate(
            {
            _id: getAndUpdateCurrentBlogId
            }, {
                title, description
            }, { 
                new: true
            }
        )

        if(updateBlog){
            return NextResponse.json({
                success: true,
                message: "Blog edit successfully"
            })
        }


    }catch(error){
        console.log(error);
        return NextResponse.json({
            success: false,
            message: "Something went wrong! Please try again"
        })
    }

}