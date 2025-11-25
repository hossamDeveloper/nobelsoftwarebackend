import { AxialModelsAndOptionsBasedOnType, AxialOptionsEnum, AxialTypesEnum, IRPM, ISearchInput, ISearchResult, ModelTypesEnum } from "../interfaces";
import { Model } from "../models";
import { ApiError, INTERNAL_SERVER_ERROR } from "../utils";
import { searchService } from "./search.service";

class AxialSearchService {

  constructor(){}
    
    /* Steps
        1. get all models in axialModelType
        2. get all rpms in axialModelOption
        3. get all rpms for model
        4. get best point for each model and retuened data use promise to make it sequantily
    */ 
    async axialSearch(searchInputs: ISearchInput): Promise<ISearchResult[]> {
        try {
            const { staticPressure, flowRate, axialOption, axialType } = searchInputs;
            
            // Force refresh connection to get latest data
            await searchService.forceRefreshConnection();
            
            const models: any[] = await this.fetchModelsByType({ axialType: axialType as AxialTypesEnum});
            // const modelsIds: string[] = models.map(m => m._id.toString());

            const rpms: IRPM[] = await searchService.fetchRpmsByOptionAndModels({ axialOption: axialOption as AxialOptionsEnum, modelsIds: [] });
            const rpmsMap = new Map<string, any[]>;
            rpms.forEach(r => {
                const key = r.modelId.toString();
                if (!rpmsMap.has(key)) {
                    rpmsMap.set(key, []);
                }
                rpmsMap.get(key)!.push(r);
            });

            // console.log("models length: ", models.length, "\t rpms length: ", rpms.length)
            // console.log("models: ", models, '\n')
            // console.log("modelsIds: ", modelsIds, '\n')

            const resultsPromises = models.map(model => {
                const rpms = rpmsMap.get(model._id.toString()) || [];
                return searchService.findClosestPoint({
                    model,
                    rpms,
                    flowRate,
                    staticPressure
                });
            });

            const results = await Promise.all(resultsPromises)
            // const generatedResponse = results
            //   .filter(r => { r !== null })
            //   .map(r => ({ 
            //     result: r,
            //     rpm: rpms.find(rpm => rpm._id === r.rpmId)!,
            //     model: models.find(model => model._id === r.modelId)!,
            //     // points: await Point.find({ rpmId: r.rpmId }).select("-rpmId modelId").lean()
            // }))
            // return generatedResponse;
            return results.filter(r => r !== null);
          } catch(err) {
            console.log(err);
            if(err instanceof ApiError) throw err;
            throw new ApiError('axial فشل عملية البحث', INTERNAL_SERVER_ERROR) 
        }
    }

    private async fetchModelsByType({ axialType }: { axialType: AxialTypesEnum }) {
        try {
            const modelsTypeRange = AxialModelsAndOptionsBasedOnType[axialType].split('-');
            const startModel = parseInt(modelsTypeRange[0]);
            const endModel = parseInt(modelsTypeRange[1]);
            
            // console.log(modelsTypeRange, startModel, endModel);
            const models = await Model.find({
                type: ModelTypesEnum.AXIAL,
                factor: { $gte: startModel, $lte: endModel }
            }).lean() // Use lean() to bypass Mongoose caching
            
            return models;
        } catch(err) {
            console.log(err);
            if(err instanceof ApiError) throw err;
            throw new ApiError('axial فشل عملية البحث', INTERNAL_SERVER_ERROR) 
        }
    }
}

export const axialSearchService = new AxialSearchService()

