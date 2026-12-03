"use strict";

import logger from "../utils/logger.js";
import JsonStore from "./json-store.js";

//Creates a store for the photo points and uses the information from rallyPoints.json
const rallyPoints = {
    store: new JsonStore("./models/rallyPoints.json", {photoPoints: []}),
    collection: "photoPoints",
    array: "photoPoints",

    getAppInfo()
    {
        return this.store.findAll(this.collection);
    },

    //Fills in the information from each individual photo point by going through the array in rallyPoints.json and looking for the point name
    getPointInfo(pointName) 
    {
        return this.store.findOneBy(this.collection, (pointsInfo => pointsInfo.pointName === pointName));
    },
};

export default rallyPoints;