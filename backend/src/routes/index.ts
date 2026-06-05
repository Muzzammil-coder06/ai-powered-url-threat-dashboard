import { Router } from 'express';
import { scanURL, getHealth } from '../controllers/scanController';

const router = Router();

// Health check endpoint
router.get('/health', getHealth);

// Main scan endpoint
router.post('/scan', scanURL);

export default router;

