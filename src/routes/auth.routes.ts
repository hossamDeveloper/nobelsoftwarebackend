import { Router } from 'express';
import asyncHandler from 'express-async-handler';
 import { authCtrl } from '../controllers';
import { isAuthunticated } from '../middlewares';

const router = Router();

router.post('/login', asyncHandler(authCtrl.login));
router.post('/logout/:_id', asyncHandler(authCtrl.logout));

export { router as authRouter };