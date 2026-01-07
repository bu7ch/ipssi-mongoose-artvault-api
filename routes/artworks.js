import express from 'express';
import { Artwork } from '../models/Artwork.js';
import { verifyArtistExists } from '../middlewares/verifyArtistExists.js';
import chalk from 'chalk';

const router = express.Router();

// GET /api/artworks - Lister les œuvres en exposition
router.get('/', async (req, res) => {
  try {
    const artworks = await Artwork.findExposed()
      .populate('artist', 'nom mouvement cote');
    res.json(artworks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/artworks - Acquérir une œuvre (vérifier artiste)
router.post('/', verifyArtistExists, async (req, res) => {
  try {
    const artwork = new Artwork({
      ...req.body,
      artist: req.body.artistId
    });
    
    await artwork.save();
    await artwork.populate('artist', 'nom mouvement');
    
    console.log(chalk.cyan(`🖼️  Œuvre "${artwork.titre}" acquise pour ${artwork.estimation}€`));
    res.status(201).json(artwork);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /api/artworks/:id - Mettre en réserve
router.delete('/:id', async (req, res) => {
  try {
    const artwork = await Artwork.findOneAndUpdate(
      { _id: req.params.id, miseEnReserveLe: null },
      { miseEnReserveLe: new Date() }
    );
    
    if (!artwork) {
      return res.status(404).json({ error: 'Œuvre introuvable' });
    }
    
    console.log(chalk.gray(`🗃️  Œuvre "${artwork.titre}" mise en réserve`));
    res.json({ message: 'Œuvre mise en réserve avec succès' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
