'use strict';

import logger from "../utils/logger.js";
import userRallyPoints from "../models/userRallyPoints.js";
import accounts from "./accounts.js";

//Creates a page for each individual photo based on it's pointID
const userPointInfo =
{
    createView(request, response)
    {
        const loggedInUser = accounts.getCurrentUser(request);
        const pointID = request.params.pointID;
        logger.debug(`Point ID = ${pointID}`);

        const viewData =
        {
            title: "Photo Point",
            //uses the getPointInfo() function from userRallyPoint.js
            //to search through the array and find that points information
            singleUserPoint: userRallyPoints.getPointInfo(pointID),
            fullname: loggedInUser.firstName + ' ' + loggedInUser.lastName,
        };
        response.render('userPointInfo', viewData);
    },
};

export default userPointInfo;