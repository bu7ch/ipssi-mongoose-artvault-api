import express from 'express';
import { Artist } from '../models/Artist.js';
import chalk from 'chalk';

const router = express.Router();

// GET /api/artists - Lister les artistes en exposition
router.get('/', async (req, res) => {
  try {
    const artists = await Artist.findExposed().populate('artworksCount');
    res.json(artists);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/artists - Ajouter un artiste
router.post('/', async (req, res) => {
  try {
    const artist = new Artist(req.body);
    await artist.save();
    
    console.log(chalk.green(`🎨 Artiste ${artist.nom} ajouté à la collection !`));
    res.status(201).json(artist);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ error: 'Artiste déjà existant' });
    }
    res.status(400).json({ error: error.message });
  }
});

// DELETE /api/artists/:id - Mettre en réserve
router.delete('/:id', async (req, res) => {
  try {
    const artist = await Artist.findOneAndUpdate(
      { _id: req.params.id, miseEnReserveLe: null },
      { miseEnReserveLe: new Date() }
    );
    
    if (!artist) {
      return res.status(404).json({ error: 'Artiste introuvable' });
    }
    
    // Mettre en réserve toutes ses œuvres
    await Artwork.updateMany(
      { artist: artist._id, miseEnReserveLe: null },
      { miseEnReserveLe: new Date() }
    );
    
    console.log(chalk.yellow(`📦 Artist ${artist.nom} et ses œuvres mis en réserve`));
    res.json({ message: 'Artiste et œuvres mis en réserve avec succès' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/artists/:id/artworks - Toutes les œuvres d'un artiste
router.get('/:id/artworks', async (req, res) => {
  try {
    const artworks = await Artwork.find({ artist: req.params.id })
      .populate('artist', 'nom mouvement');
    res.json(artworks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
