import { Artist } from '../models/Artist.js';

export const verifyArtistExists = async (req, res, next) => {
  try {
    const artistId = req.body.artistId || req.params.id;
    
    if (!artistId) {
      return res.status(400).json({ error: 'artistId requis' });
    }

    const artist = await Artist.findOne({ _id: artistId, miseEnReserveLe: null });
    
    if (!artist) {
      return res.status(404).json({ 
        error: 'Artiste introuvable ou en réserve' 
      });
    }

    req.artist = artist;
    next();
  } catch (error) {
    res.status(500).json({ 
      error: `Erreur validation artiste: ${error.message}` 
    });
  }
};
