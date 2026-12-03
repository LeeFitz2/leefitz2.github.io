"use strict"

import logger from "../utils/logger.js";
import rallyPoints from "../models/rallyPoints.js";
import accounts from "./accounts.js";

//Creates the Photo Points page and loads the info
const photoPoints =
{
    createView(request, response)
    {
        const loggedInUser = accounts.getCurrentUser(request);
        logger.info("Photo page is loading...");

        const viewData =
        {
            title: "Photo Rally Points",
            photoPoints: rallyPoints.getAppInfo(),
            fullname: loggedInUser.firstName + ' ' + loggedInUser.lastName,
        };

        logger.debug(viewData.photoPoints);

        response.render("photoPoints", viewData);
    },
};

export default photoPoints;