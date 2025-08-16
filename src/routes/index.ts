import express from 'express';
import { SerpApiRoutes } from '../app/modules/serpApi/routes';

const router = express.Router();

const apiRoutes = [
  {
    path: '/serp-api',
    route: SerpApiRoutes,
  }
];

apiRoutes.forEach(route => router.use(route.path, route.route));

export default router;
