import { Router } from 'express';
import { userCtrl } from '../controllers';
import { isAuthorized, isAuthunticated } from '../middlewares';
import asyncHandler from 'express-async-handler'
import { manageUser, manageUsers } from '../access';
const router = Router();

router.use(
    isAuthunticated, 
)
router.route('/')
    .get(
        isAuthorized(manageUser),
        asyncHandler(userCtrl.getUserProfile)
    )
    .patch(
        isAuthorized(manageUser),
        asyncHandler(userCtrl.updateUserProfile)
    )


export { router as userRouter };