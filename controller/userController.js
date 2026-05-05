
import { createUserModel, deleteUserModel, getAllUserModel, getUserById, updateUserModel } from "../model/userModel.js";



export const createNewUser=async(req,res)=>{
    try {
        const {name,email}=req.body;
        await createUserModel(name,email);

        return res.status(200).json({ message: "User added" });
    } catch (error) {
                console.error(error);
        return res.status(500).json({ message: "Something went wrong" });
    }
}



export const updateUser=async(req,res)=>{
    try {
        
        const {id}=req.params;
        const [rows]=await getUserById(id);
        
        if(rows.length===0){
            return res.status(404).json({message:"user doesn't exists"});
        }
        const {name,email}=req.body;
        await updateUserModel(name,email,id);
        return res.status(200).json({message:"User updated successfully"});
    } catch (error) {
        return res.status(500).json({message:error.message});
    }

}




export const deleteUser=async(req,res)=>{
    try {
        
        const {id}=req.params;
        const [check]=await getUserById(id);
        if(check.length===0){
            return res.status(404).json({message:"User not found"});
    
        }
        await deleteUserModel(id);
        return res.status(200).json({message:"User deleted successfully"});
    } catch (error) {
        return res.status(500).json({message:error.message});
    }
}



export const getAllUser=async(req,res)=>{
    try {
        const [data]=await getAllUserModel();
        return res.status(200).json({message:"got all user data ",UserData:data})
    } catch (error) {
        return res.status(500).json({message:error.message});
    }
}