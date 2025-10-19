import { Router } from 'express';
import { getGames, createGame, updateGame, deleteGame } from '../controllers/gameController.js';

const router = Router();

router.get('/', getGames);

router.post('/', createGame);
router.patch('/', updateGame);
router.delete('/', deleteGame);


export default router;