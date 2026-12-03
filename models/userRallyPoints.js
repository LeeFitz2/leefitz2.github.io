'use strict';

import pointInfo from "../controllers/pointsInfo.js";
import logger from "../utils/logger.js";
import JsonStore from "./json-store.js";

//Creates a store for the user added photo points and 
//uses the information from userRallyPoints.json
const userRallyPoints =
{
    store: new JsonStore("./models/userRallyPoints.json", {userPhotoPoints: []}),
    collection: "userPhotoPoints",
    array: "userPhotoPoints",

    getAppInfo()
    {
        return this.store.findAll(this.collection);
    },

    //Fills in the information from each point by going through
    //the array in userRallyPoints.json and looking for the point id
    getPointInfo(pointID)
    {
        return this.store.findOneBy(this.collection, (userPointsInfo => userPointsInfo.pointID === pointID));
    },

    // addPoint(point)
    // {
    //     this.store.addCollection(this.collection, point);
    // },

    async addPoint(point, file, response)
    {
        try
        {
            point.picture = await this.store.addToCloudinary(file);
            this.store.addCollection(this.collection, point);
            response();
        } 
        
        catch (error)
        {
            logger.error("Error adding: ", error);
            response(error);
        }
    },

    // removePoint(pointID)
    // {
    //     const point = this.getPointInfo(pointID);
    //     logger.debug(point);
    //     this.store.removeCollection(this.collection, point);
    // },

    async removePoint(pointID, response)
    {
        const point = this.getPointInfo(pointID);

        if (point.picture && point.picture.public_id)
        {
            try {
                await this.store.deleteFromCloudinary(point.picture.public_id);
                logger.info("Cloudinary image deleted");
            }
            catch (err){
                logger.error("Failed to delete Cloudinary image:", err);
            }
        }

        this.store.removeCollection(this.collection, point);
        response();
    },

    getUserPoints(userid)
    {
        return this.store.findBy(this.collection, (userPointsInfo => userPointsInfo.userID === userid));
    },

    searchUserPoints(search, userid)
    {
        return this.store.findBy(this.collection, 
            (pointInfo => pointInfo.userid === userid)
        );
    }
};

export default userRallyPoints;