"use strict"

import logger from "../utils/logger.js";
import JsonStore from "./json-store.js";

//Creates a store for the about page, and uses the information in about.json
const about = {
    about: new JsonStore("./models/about.json", {about: []}),
    collection: "about",
    array: "about",

    //Gets the info it needs from the 'about' array in about.json
    getAppInfo()
    {
        return this.about.findAll(this.collection);
    },
};

export default about;