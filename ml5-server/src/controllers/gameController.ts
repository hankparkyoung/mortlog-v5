import type { Request, Response, NextFunction } from 'express';
import { pool } from '../db/connection.js';
import type { Game } from '../models/game.js';

export const createGame = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { patch, placement, notes, unit_ids, traits } = req.body;

    const query = `
      INSERT INTO games (patch, placement, notes, unit_ids, traits)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING game_id, patch, placement, notes, unit_ids, traits;
    `;
    const values = [patch, placement, notes, unit_ids, traits];

    const result = await pool.query(query, values);
    const newGame: Game = result.rows[0];

    res.status(201).json(newGame);
  } catch (error) {
    next(error);
  }
};

export const deleteGame = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { game_id } = req.body;

    const query = `
      DELETE FROM games WHERE game_id = $1;
    `;
    const values = [game_id];

    const result = await pool.query(query, values);

    if (result.rowCount && result.rowCount > 0) {
      res.status(200).json({ message: 'Game deleted successfully.' });
    } else {
      res.status(404).json({ message: 'Game not found.' });
    }
    
  } catch (error) {
    next(error);
  }
};

export const getGames = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const patch = req.query.patch;
    let query: string;
    let values: (string | undefined)[];

    if (typeof patch === 'string') {
      if (patch === 'all') {
        query = `
          SELECT * FROM games
        `;
        values = [];
      } else {
        query = `
          SELECT * FROM games WHERE patch = $1;
        `;
        values = [patch];
      }
    } else {
      const latestPatchResult = await pool.query(
        `SELECT patch FROM games ORDER BY patch DESC LIMIT 1;`
      );
      if (latestPatchResult.rowCount === 0) {
        return res.status(200).json([]);
      }
      const latestPatch = latestPatchResult.rows[0].patch
      
      query = `
        SELECT * FROM games WHERE patch = $1;
      `;
      values = [latestPatch];
    }

    const result = await pool.query(query, values);
    const games: Game[] = result.rows;

    res.status(200).json(games);
  } catch (error) {
    next(error);
  }
};

export const updateGame = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { game_id, patch, placement, notes, unit_ids, traits } = req.body;
    const query = `
      UPDATE games
      SET
        patch = COALESCE($2, patch),
        placement = COALESCE($3, placement),
        notes = COALESCE($4, notes),
        unit_ids = COALESCE($5, unit_ids),
        traits = COALESCE($6, traits)
      WHERE game_id = $1
      RETURNING *;
    `;

    const values = [ game_id, patch, placement, notes, unit_ids, traits ];
    const result = await pool.query(query, values);

    if (!result.rowCount) {
      return res.status(404).json({ message: 'Game not found.' });
    }

    const updatedGame = result.rows[0];
    res.status(200).json(updatedGame);
  } catch (error) {
    next(error);
  }
};