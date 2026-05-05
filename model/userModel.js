import db from "../DB/database.js"

export const getUserById=async(id)=>{
    const sql="SELECT * from users WHERE ID=?";
    return await db.query(sql,[id]);
}


export const createUserModel=async(name,email)=>{
    const sql =("INSERT INTO users (name,email) VALUES (?,?)")
    return await db.query(sql,[name,email]);
};



export const deleteUserModel=async(id)=>{
    const sql ="DELETE FROM users WHERE ID = ?";
    return await db.query(sql,[id]);
};


export const updateUserModel=async(name,email,id)=>{
    const sql = "UPDATE users at SET name=?,email=? WHERE ID = ?";
    return await db.query(sql,[name,email,id]);
};


export const getAllUserModel=async()=>{
    const sql  = "SELECT * FROM users";
    return await db.query(sql);
}