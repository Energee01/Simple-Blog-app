'use client'

import { useState } from "react"
import AddNewBlog from "../add-new-blog";

import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { NextResponse } from "next/server";
import { Label } from "@/components/ui/label";

const initialBlogFormData = {
    title : '',
    description : ''
}


 function BlogOverview({blogList}) {


        const [openBlogDialog, setOpenBlogDialog] = useState(false);
        const [loading, setLoading]= useState(false);
        const [blogFormData, setBlogFormData]= useState(initialBlogFormData);
        const [currentEditedBlogId, setCurrentEditedBlogId] = useState(null);

        //this is to refresh the page after CRUD
        const router =useRouter();





    async function handleSaveBlogData(){
        try{
            setLoading(true);
            const apiResponse = currentEditedBlogId !== null ?
            await fetch(`/api/update-blog?id=${currentEditedBlogId}`, {
                 method: "PUT",
                body: JSON.stringify(blogFormData)
            }) 
            :
            await fetch("/api/add-blog", {
                method: "POST",
                body: JSON.stringify(blogFormData),
            });

            const result = await apiResponse.json();
            if(result?.success) {
                setBlogFormData(initialBlogFormData)
                setOpenBlogDialog(false)
                setLoading(false);
                setCurrentEditedBlogId(null)
                router.refresh();
            }
            // console.log(result)

        }catch(error){
            console.log(error);
        } finally{
            setLoading(false);
            setBlogFormData(initialBlogFormData);
        }
    };


    async function handleEdit(getAndUpdateCurrentBlog){
        setCurrentEditedBlogId(getAndUpdateCurrentBlog?._id);
        setBlogFormData({
            title: getAndUpdateCurrentBlog?.title,
            description: getAndUpdateCurrentBlog?.description,
        });
        setOpenBlogDialog(true);
    
    }

    async function handleDeleteBlogById(getCurrentBlogId){
        try{
            setLoading(true)

            const apiResponse = await fetch(`/api/delete-blog?id=${getCurrentBlogId}`, {
                method : "DELETE"
            });

            const result = await apiResponse.json();
            if(result?.success){
                router.refresh();
            }
            console.log(result)
            } catch(error){
            console.log(error);
            return NextResponse.json({
                success: false,
                message: "Something went wrong"
            })
        }
    }


    return (
        <div className="min-h-screen flex flex-col gap-10 items-center bg-gradient-to-r from-purple-500 to-blue-400 p-6">
            <AddNewBlog 
            openBlogDialog={openBlogDialog} 
            setOpenBlogDialog={setOpenBlogDialog}
            loading={loading}
            setLoading={setLoading}
            blogFormData={blogFormData}
            setBlogFormData={setBlogFormData}
            handleSaveBlogData={handleSaveBlogData}
            currentEditedBlogId={currentEditedBlogId}
            setCurrentEditedBlogId={setCurrentEditedBlogId}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-5">
                {
                   blogList && blogList.length > 0 ?
                   blogList.map((blogItem) => ( 
                    <Card key={blogItem._id}className='p-5'>
                        <CardContent>
                            <CardTitle className='mb-5'>{blogItem?.title}</CardTitle>
                            <CardDescription>{blogItem?.description}</CardDescription>
                            <div className='mt-5 p-2 flex gap-5 justify-center items-center'>
                                <Button onClick={()=> handleEdit(blogItem)}>Edit</Button>
                                <Button onClick={()=> handleDeleteBlogById(blogItem._id)}>Delete</Button>
                            </div>
                        </CardContent>
                    </Card>
                   ))
                   : (<Label className="text-6xl font-extrabold"> 
                         No Blog Found! Please add one 
                    </Label>)}
            </div>
        </div>
    );
}

export default BlogOverview;