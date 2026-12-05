import express from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { authorizeModification } from '../middleware/authorize.js';
import { 
    getWatchlist, 
    addMovie, 
    updateMovie,  
    deleteMovie
} from '../utils/db.js';

const router = express.Router();

router.use(authenticate);

router.get('/:userId', (req, res) => {
    const watchlist = getWatchlist(Number(req.params.userId));
    if (!watchlist) {
        return res.status(404).json({ error: "User not found." });
    }
    return res.status(200).json(watchlist);
});

router.post('/:userId/movies', authorizeModification, (req, res) => {
    const updated = addMovie(Number(req.params.userId), req.body);
    if (!updated) {
        return res.status(404).json({ error: "User not found." });
    }
    return res.status(201).json(updated);
});

router.put('/:userId/movies/:movieId', authorizeModification, (req, res) => {
    const upmovie = updateMovie(Number(req.params.userId), Number(req.params.movieId), req.body);
    if (!upmovie) {
        return res.status(404).json({ error: "Movie or user not found." });
    }
    return res.status(200).json(upmovie);
});

router.delete('/:userId/movies/:movieId', authorizeModification, (req, res) => {
    const deleted = deleteMovie(Number(req.params.userId), Number(req.params.movieId));
    if (!deleted) {
        return res.status(404).json({ error: "Movie or user not found." });
    }
    return res.status(200).json({ message: "Movie removed." });
});

export default router;