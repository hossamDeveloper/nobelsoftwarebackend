import { Request, Response } from 'express';
import { nativeModelService } from '../services/nativeModel.service';
import { addModelSchema, getAllModelsSchema, paramsSchema, updateModelSchema } from '../validation';
import { AuthenticatedRequest } from '../interfaces';
import { CREATED, OK } from '../utils';

export const addModel = async(req: Request, res: Response) => {
    const data = addModelSchema.parse(req.body);
    const model = await nativeModelService.addModel(data);

    res.status(CREATED).json({
        success: true,
        message: 'Model added successfully',
        data: model
    });
}

export const updateModel = async(req: Request, res: Response) => {
    const { _id: modelId } = paramsSchema.parse(req.params);
    const data = updateModelSchema.parse(req.body);
    
    const updatedModel = await nativeModelService.updateModel({ modelId,data });

    res.status(OK).json({
        success: true,
        message: 'Model deleted successfully',
        data: updatedModel
    });
}

export const deleteModel = async(req: Request, res: Response) => {
    const { _id: modelId } = paramsSchema.parse(req.params);
    await nativeModelService.deleteModel({ modelId, deletedModel: true });

    res.status(OK).json({
        success: true,
        message: 'Model deleted successfully'
    });
}


export const getAllModels = async (req: Request, res: Response) => {
    const { type } = getAllModelsSchema.parse(req.query);
    const models = await nativeModelService.getAllModels({ type });
    res.status(OK).json({
        success: true,
        message: "models retrieved successfully",
        data: models
    });
} 

export const getModelById = async (req: AuthenticatedRequest, res: Response) => {
    const { _id: modelId } = paramsSchema.parse(req.params);

    const model= await nativeModelService.getModelById( modelId );
    
    res.status(OK).json({ 
        success: true,
        message: 'Model retrivied successfully',
        data: model
    });
};