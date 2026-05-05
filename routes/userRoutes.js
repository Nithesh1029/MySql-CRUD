import { createNewUser, deleteUser, getAllUser, updateUser } from "../controller/userController.js";
import express from 'express';


const router =express();
router.post('/createNew',createNewUser);
router.put('/:id',updateUser);
router.delete('/:id',deleteUser);
router.get('/getAllUsers',getAllUser);


export default router;
