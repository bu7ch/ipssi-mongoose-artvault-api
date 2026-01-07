import { Artist } from './models/Artist.js';
import { Artwork } from './models/Artwork.js';
import mongoose from 'mongoose';
import chalk from 'chalk';
import dotenv from 'dotenv';

dotenv.config();

const seed = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  
  // Nettoyage
  await Artist.deleteMany({});
  await Artwork.deleteMany({});
  
  // Créer des artistes
  const artists = await Artist.insertMany([
    { nom: 'Claude Monet', mouvement: 'impressionnisme', anneeNaissance: 1840, cote: 95 },
    { nom: 'Pablo Picasso', mouvement: 'cubisme', anneeNaissance: 1881, cote: 100 },
    { nom: 'Salvador Dalí', mouvement: 'surrealisme', anneeNaissance: 1904, cote: 90 },
    { nom: 'Banksy', mouvement: 'contemporain', anneeNaissance: 1974, cote: 85 }
  ]);
  
  console.log(chalk.green(`✅ ${artists.length} artistes ajoutés à la collection`));
  
  // Créer des œuvres
  const artworks = await Artwork.insertMany([
    {
      titre: 'Nymphéas bleus',
      technique: 'huile',
      dimensions: { largeur: 200, hauteur: 150, unite: 'cm' },
      estimation: 50000000,
      artist: artists[0]._id
    },
    {
      titre: 'Les Demoiselles d\'Avignon',
      technique: 'huile',
      dimensions: { largeur: 244, hauteur: 234, unite: 'cm' },
      estimation: 150000000,
      vendue: true,
      artist: artists[1]._id
    },
    {
      titre: 'La Persistance de la mémoire',
      technique: 'huile',
      dimensions: { largeur: 33, hauteur: 24, unite: 'cm' },
      estimation: 35000000,
      artist: artists[2]._id
    },
    {
      titre: 'Girl with Balloon',
      technique: 'digital',
      dimensions: { largeur: 100, hauteur: 100, unite: 'cm' },
      estimation: 8000000,
      artist: artists[3]._id
    },
    {
      titre: 'Impression, soleil levant',
      technique: 'huile',
      dimensions: { largeur: 48, hauteur: 63, unite: 'cm' },
      estimation: 45000000,
      artist: artists[0]._id
    }
  ]);
  
  console.log(chalk.cyan(`🖼️  ${artworks.length} œuvres acquises pour la collection`));
  await mongoose.disconnect();
};

seed().catch(console.error);
