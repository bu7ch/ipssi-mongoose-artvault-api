import express from 'express';
import { Artwork } from '../models/Artwork.js';
import { Artist } from '../models/Artist.js';

const router = express.Router();

// GET /api/stats/oeuvres-par-artiste
router.get('/oeuvres-par-artiste', async (req, res) => {
  try {
    const stats = await Artwork.aggregate([
      { $match: { miseEnReserveLe: null } },
      
      {
        $group: {
          _id: '$artist',
          count: { $sum: 1 },
          valeurTotale: { $sum: '$estimation' },
          dimensionsMoyennes: {
            $avg: { $multiply: ['$dimensions.largeur', '$dimensions.hauteur'] }
          }
        }
      },
      
      {
        $lookup: {
          from: 'artists',
          localField: '_id',
          foreignField: '_id',
          as: 'artist'
        }
      },
      
      { $unwind: '$artist' },
      { $match: { 'artist.miseEnReserveLe': null } },
      
      {
        $project: {
          _id: 0,
          artiste: '$artist.nom',
          mouvement: '$artist.mouvement',
          oeuvresCount: '$count',
          valeurTotale: 1,
          valeurMoyenne: { $round: [{ $divide: ['$valeurTotale', '$count'] }, 0] }
        }
      },
      
      { $sort: { valeurTotale: -1 } }
    ]);
    
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/stats/repartition-par-mouvement
router.get('/repartition-par-mouvement', async (req, res) => {
  try {
    const stats = await Artwork.aggregate([
      { $match: { miseEnReserveLe: null } },
      
      {
        $lookup: {
          from: 'artists',
          localField: 'artist',
          foreignField: '_id',
          as: 'artist'
        }
      },
      
      { $unwind: '$artist' },
      { $match: { 'artist.miseEnReserveLe': null } },
      
      {
        $group: {
          _id: '$artist.mouvement',
          nombreOeuvres: { $sum: 1 },
          valeurTotale: { $sum: '$estimation' },
          artistesUniques: { $addToSet: '$artist._id' }
        }
      },
      
      {
        $project: {
          _id: 0,
          mouvement: '$_id',
          nombreOeuvres: 1,
          valeurTotale: 1,
          nombreArtistes: { $size: '$artistesUniques' }
        }
      },
      
      { $sort: { nombreOeuvres: -1 } }
    ]);
    
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/stats/valeur-totale
router.get('/valeur-totale', async (req, res) => {
  try {
    const stats = await Artwork.aggregate([
      { $match: { miseEnReserveLe: null, vendue: false } },
      
      {
        $group: {
          _id: null,
          valeurTotaleCollection: { $sum: '$estimation' },
          nombreOeuvres: { $sum: 1 },
          valeurMoyenne: { $avg: '$estimation' },
          oeuvrePlusChere: { $max: '$estimation' }
        }
      },
      
      {
        $project: {
          _id: 0,
          valeurTotaleCollection: 1,
          nombreOeuvres: 1,
          valeurMoyenne: { $round: ['$valeurMoyenne', 0] },
          oeuvrePlusChere: 1
        }
      }
    ]);
    
    res.json(stats[0] || { valeurTotaleCollection: 0, nombreOeuvres: 0 });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
