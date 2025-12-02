// backend/src/routes/positionRoutes.ts
import { Router } from 'express';
import { getCandidatesByPosition } from '../controllers/positionController';

const router = Router();

router.get('/positions/:id/candidates', getCandidatesByPosition);

export default router;
