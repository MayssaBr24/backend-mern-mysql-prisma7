// src/app.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Logger middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Import des routes
const categoriesRouter = require('./routes/categories.route');
const scategoriesRouter = require('./routes/scategories.route');
const articlesRouter = require('./routes/articles.route');

// Routes
app.use('/api/categories', categoriesRouter);
app.use('/api/scategories', scategoriesRouter);
app.use('/api/articles', articlesRouter);

// Routes de test et santé
app.get('/', (req, res) => {
    res.json({
        message: 'API e-commerce avec Prisma 7',
        version: '1.0.0',
        technologies: ['Node.js', 'Express', 'Prisma 7', 'MySQL'],
        endpoints: {
            categories: '/api/categories',
            scategories: '/api/scategories',
            articles: '/api/articles'
        }
    });
});

app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        database: process.env.DATABASE_URL ? 'configured' : 'not configured'
    });
});

// Gestion des erreurs 404
app.use((req, res) => {
    res.status(404).json({
        error: 'Route non trouvée',
        path: req.url,
        method: req.method
    });
});

// Gestion des erreurs globales
app.use((err, req, res, next) => {
    console.error('Erreur serveur:', err.stack);

    res.status(500).json({
        error: 'Erreur serveur interne',
        message: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// Démarrer le serveur
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log('='.repeat(50));
    console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
    console.log(`📊 Environnement: ${process.env.NODE_ENV}`);
    console.log(`🔗 Database: ${process.env.DATABASE_URL ? 'Configurée' : 'À configurer'}`);
    console.log(`⚡ Prisma Version: 7.2.0`);
    console.log('='.repeat(50));
    console.log('\n📋 Endpoints disponibles:');
    console.log(`  GET  /                   - Informations API`);
    console.log(`  GET  /health             - Santé de l'application`);
    console.log(`  GET  /api/categories     - Liste des catégories`);
    console.log(`  POST /api/categories     - Créer une catégorie`);
    console.log(`  GET  /api/scategories    - Liste des sous-catégories`);
    console.log(`  GET  /api/articles       - Liste des articles`);
});