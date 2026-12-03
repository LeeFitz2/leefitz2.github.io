'use strict';

import logger from '../utils/logger.js';
import JsonStore from './json-store.js';

//Creates a store for the creator information using app-store.json 
const appStore = {

  store: new JsonStore('./models/app-store.json', { info: {} }),
  collection: 'info',
  array: 'creators',

  //Gets the information from the 'info' array list in app-store.json
  getAppInfo() {
    return this.store.findAll(this.collection);
  },

};

export default appStore;
