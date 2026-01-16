import express from 'express';
import { register , login, getRides, me} from '../controllers/user.controller.js';
const router = express.Router();

router.route('/register').post(register);
router.route('/login').post(login);
router.route('/ride').post(getRides);
router.route('/auth/me').get(me);

export default router;