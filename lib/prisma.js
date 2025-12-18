// src/lib/prisma.js
const { PrismaClient } = require('@prisma/client');

// Configuration spécifique pour Prisma 7
const prisma = new PrismaClient({
    // Configuration directe (Prisma 7)
    adapter: {
        url: process.env.DATABASE_URL,
    },
    // Options de logging
    log: process.env.NODE_ENV === 'development'
        ? ['query', 'info', 'warn', 'error']
        : ['error'],
    // Désactiver les avertissements de dépréciation
    // (utile pour la compatibilité)
    __internal: {
        engine: {
            enableEngineDebugMode: false,
        },
    },
});

// Gestion de la connexion
prisma.$connect()
    .then(() => {
        console.log('✅ Prisma Client connecté à la base de données');
    })
    .catch((error) => {
        console.error('❌ Erreur de connexion Prisma:', error.message);
        process.exit(1);
    });

// Fermer la connexion proprement à l'arrêt
process.on('beforeExit', async () => {
    await prisma.$disconnect();
});

module.exports = prisma;