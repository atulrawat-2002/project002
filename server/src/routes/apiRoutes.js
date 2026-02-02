import express from 'express';
import {projectController, getProjectTreeController, pingController, postPingController} from '../controllers/projectController.js';


const router = express.Router();

router.post('/', projectController);

router.get('/ping/get', pingController)

router.post('/ping/post', postPingController)

router.get('/:projectId', getProjectTreeController);

export default router;