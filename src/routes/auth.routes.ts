import { Router } from 'express';
import { requireAuth } from '../middlewares/auth.middleware.js';
import { me } from '../controllers/auth.me.js';

import {
  redirectToGithub,
  githubCallback,
} from '../controllers/auth.controller.js';

export const authRoutes = Router();

authRoutes.get('/github', redirectToGithub);
authRoutes.get('/github/callback', githubCallback);
authRoutes.get('/me', requireAuth, me);