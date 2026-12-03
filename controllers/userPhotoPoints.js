'use strict'

import logger from "../utils/logger.js"
import userRallyPoints from "../models/userRallyPoints.js";
import { v4 as uuidv4 } from 'uuid';
import accounts from "./accounts.js";

//Create the User Photo Points page and loads the information
const userPhotoPoints =
{
    createView(request, response)
    {
        const loggedInUser = accounts.getCurrentUser(request);

        if (loggedInUser)
        {
            const userPoints = userRallyPoints.getUserPoints(loggedInUser.id);

            const viewData =
        {
            title: "Users Photo Rally Points",
            userPhotoPoints: userPoints,
            fullname: loggedInUser.firstName + ' ' + loggedInUser.lastName,
            userName: loggedInUser.firstName,
        };

        logger.debug(viewData.userPhotoPoints);
    
        response.render('userPhotoPoints', viewData);
        }
        else responce.render('/');
    },

    addPoint(request,response)
    {
        const loggedInUser = accounts.getCurrentUser(request);
        logger.debug(loggedInUser.id);

        const newPoint =
        {
            userID: loggedInUser.id,
            id: uuidv4(),
            pointID: request.body.pointID,
            dateVisited: request.body.dateVisited,
            visited: true
        };

        userRallyPoints.addPoint(newPoint, request.files.picture, function()
            {
                response.redirect('/userPhotoPoints');
            });
        // userRallyPoints.addPoint(newPoint);
        // response.redirect('/userPhotoPoints');
    },

    // removePoint(request, response)
    // {
    //     const pointRemove = request.params.pointID;
    //     logger.debug(`Deleting Point ${pointRemove}`);
    //     userRallyPoints.removePoint(pointRemove);
    //     response.redirect('/userPhotoPoints');
    // },
    removePoint(request, response)
    {
        const pointRemove = request.params.pointID;
        logger.debug(`Deleting Point ${pointRemove}`);
        userRallyPoints.removePoint(pointRemove, function()
    {
        response.redirect('/userPhotoPoints');
    });
    },
};

export default userPhotoPoints;