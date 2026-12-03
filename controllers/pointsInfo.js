'use strict';

import rallyPoints from '../models/rallyPoints.js';
import logger from '../utils/logger.js';
import accounts from './accounts.js';

//Creates a page for each individual photo point based on its point name and loads the information
const pointInfo = {
    createView(request, response){
        const loggedInUser = accounts.getCurrentUser(request);
        const pointId = request.params.pointName;
        logger.debug(`Point Name = ${pointId}`);

        const viewData = {
            title: 'Photo Point',
            //uses the getPointInfo() function from rallyPoints.js to search through the array
            //and find the information for a specific point
            singlePoint: rallyPoints.getPointInfo(pointId),
            fullname: loggedInUser.firstName + ' ' + loggedInUser.lastName,
        };
        response.render('pointInfo', viewData);
    },
};

export default pointInfo;