import express from 'express';
import dotenv from 'dotenv';
import chalk from 'chalk';
import connectDB from './config/database.js';
import artistRoutes from './routes/artists.js';
import artworkRoutes from './routes/artworks.js';
import statsRoutes from './routes/stats.js';


dotenv.config();
const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api/artists', artistRoutes);
app.use('/api/artworks', artworkRoutes);
app.use('/api/stats', statsRoutes);

// Route 404
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Œuvre ou artiste introuvable dans ArtVault' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(chalk.red('🎨 Erreur serveur :', err.stack));
  res.status(500).json({ error: 'Erreur interne du serveur' });
});

// Démarrage
const PORT = process.env.PORT || 3000;
await connectDB();
app.listen(PORT, () => {
  console.log(chalk.magenta.bold(`
    ╔════════════════════════════════════════╗
    ║  🎨 ArtVault Galerie API ONLINE 🎨    ║
    ║  Port: ${PORT.toString().padEnd(34, ' ')}║
    ╚════════════════════════════════════════╝
  `));
});
