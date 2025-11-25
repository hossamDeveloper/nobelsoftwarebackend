import { Router } from 'express';
import { nativeModelCtrl } from '../controllers';
import { isAuthorized, isAuthunticated } from '../middlewares';
import asyncHandler from 'express-async-handler'
import { manageModel } from '../access';
const router = Router();

router.use(
    isAuthunticated, 
)

router.route('/')
    .get(
        asyncHandler(nativeModelCtrl.getAllModels)
    )
    .post(
        isAuthorized(manageModel),
        asyncHandler(nativeModelCtrl.addModel)
    )

router.route('/:_id')
    .get(
        asyncHandler(nativeModelCtrl.getModelById)
    )
    .patch(
        isAuthorized(manageModel),
        asyncHandler(nativeModelCtrl.updateModel)
    )
    .delete(
        isAuthorized(manageModel),
        asyncHandler(nativeModelCtrl.deleteModel)
    )


export { router as modelRouter };