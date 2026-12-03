'use strict';

import express from 'express';
import logger from "./utils/logger.js";
import accounts from './controllers/accounts.js';

const router = express.Router();

// add your own routes below

import start from './controllers/start.js';
router.get('/start', start.createView);

import photoPoints from './controllers/photoPoints.js';
router.get('/photoPoints', photoPoints.createView);

import pointInfo from './controllers/pointsInfo.js';
router.get('/pointInfo/:pointName', pointInfo.createView);

import userPointInfo from './controllers/userPointsInfo.js';
router.get('/userPointsInfo/:pointID', userPointInfo.createView);

import aboutPage from './controllers/about.js';
router.get('/aboutPage', aboutPage.createView);

import userPhotoPoints from './controllers/userPhotoPoints.js';
import userRallyPoints from './models/userRallyPoints.js';
router.get('/userPhotoPoints', userPhotoPoints.createView);

//Account
router.get('/', accounts.index);
router.get('/login', accounts.login);
router.get('/signup', accounts.signup);
router.get('/logout', accounts.logout);
router.post('/register', accounts.register);
router.post('/authenticate', accounts.authenticate);


router.post('/userPhotoPoints/addPoint', userPhotoPoints.addPoint);
router.get('/userPhotoPoints/removePoint/:pointID', userPhotoPoints.removePoint);


export default router;
