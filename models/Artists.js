import mongoose from 'mongoose';

const movementValues = ['impressionnisme', 'cubisme', 'surrealisme', 'contemporain', 'abstrait'];

const artistSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: [true, 'Nom de l\'artiste requis'],
    unique: true,
    trim: true,
    minlength: 2,
    maxlength: 100
  },
  mouvement: {
    type: String,
    required: true,
    enum: {
      values: movementValues,
      message: `Mouvement invalide. Valeurs autorisées : ${movementValues.join(', ')}`
    }
  },
  anneeNaissance: {
    type: Number,
    required: true,
    min: 1400,
    max: new Date().getFullYear()
  },
  cote: {
    type: Number,
    default: 0,
    min: 0
  },
  enExposition: {
    type: Boolean,
    default: true
  },
  miseEnReserveLe: { type: Date, default: null }
}, {
  timestamps: { createdAt: true, updatedAt: false },
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});



export const Artist = mongoose.model('Artist', artistSchema);
