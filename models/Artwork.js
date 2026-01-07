import mongoose from 'mongoose';

const techniqueValues = ['huile', 'aquarelle', 'sculpture', 'photographie', 'digital'];

const artworkSchema = new mongoose.Schema({
  titre: {
    type: String,
    required: [true, 'Titre de l\'œuvre requis'],
    trim: true,
    maxlength: 200
  },
  technique: {
    type: String,
    required: true,
    enum: techniqueValues
  },
  dimensions: {
    largeur: { type: Number, required: true, min: 0 },
    hauteur: { type: Number, required: true, min: 0 },
    unite: { type: String, default: 'cm' }
  },
  estimation: {
    type: Number,
    required: true,
    min: 0
  },
  vendue: {
    type: Boolean,
    default: false
  },
  artist: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Artist',
    required: true,
    index: true
  },
  miseEnReserveLe: { type: Date, default: null }
}, {
  timestamps: { createdAt: true, updatedAt: false }
});

// Index composé pour les statistiques
artworkSchema.index({ technique: 1, vendue: 1 });
artworkSchema.index({ artist: 1, miseEnReserveLe: 1 });

// Appliquer le plugin

export const Artwork = mongoose.model('Artwork', artworkSchema);
