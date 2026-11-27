'use client'

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { Fragment } from "react";

 function AddNewBlog({
    openBlogDialog,
    setOpenBlogDialog, 
    loading, 
    blogFormData,  
    setBlogFormData,
    handleSaveBlogData, 
    currentEditedBlogId,
    setCurrentEditedBlogId}) {
    return (

        <Fragment>
            <div className="flex flex-wrap items-center gap-2 md:flex-row">
                <Button onClick={()=>setOpenBlogDialog(true)}>Add New Blog</Button>
                
            </div>
            <Dialog open={openBlogDialog} onOpenChange={()=> {
                setOpenBlogDialog(false)
                setBlogFormData({
                    title : '',
                    description : ''
                })
                setCurrentEditedBlogId(null);
                }} >
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>{currentEditedBlogId ? 'Edit Blog' : 'Add New Blog'}</DialogTitle>
            
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="name" className='text-right'>
                                    Title
                                </Label>
                                <Input name='title'
                                    placeholder="Enter Blog title"
                                    value={blogFormData.title}
                                    onChange={(event)=> 
                                        setBlogFormData({
                                            ...blogFormData,
                                            title: event.target.value,
                                    })
                                }id="title" 
                                className="col-span-3"/>
                            </div>
                             <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="description" className='text-right'>
                                    Description
                                </Label>
                                <Input name='description'
                                    placeholder="Description"
                                    value={blogFormData.description}
                                    onChange={(event)=> 
                                        setBlogFormData({
                                            ...blogFormData,
                                            description: event.target.value,
                                        })
                                } id="description" 
                                className="col-span-3"/>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button onClick={handleSaveBlogData} type="button">
                                {
                                    loading ? 'Saving changes' : 'Save changes'
                                }
                            </Button>
                        </DialogFooter>
                        </DialogHeader>
                </DialogContent>
                </Dialog>
        </Fragment>
     );
}
export default AddNewBlog;