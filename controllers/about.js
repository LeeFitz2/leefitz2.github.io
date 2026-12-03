'use strict'

import logger from "../utils/logger.js";
import about from "../models/about.js";
import accounts from "./accounts.js";

//Creates the about page and loads the information
const aboutPage =
{
    createView(request, response)
    {
        const loggedInUser = accounts.getCurrentUser(request);
        logger.info("About page is loading...")

        if (loggedInUser)
        {
            const viewData = {
            title: "About the App",
            fullname: loggedInUser.firstName + ' ' + loggedInUser.lastName,
            about: about.getAppInfo()
        };
        

        logger.debug(viewData.aboutPage)

        response.render("about", viewData)
    }
    },
};

export default aboutPage;