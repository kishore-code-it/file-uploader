import express from 'express';
import {uploadFile,login,register} from '../controllers/file_controllers.js';

const router = express.Router();

router.post('/uploadFile', uploadFile);

router.get('/login', login);

router.get('/register', register);

export default router;