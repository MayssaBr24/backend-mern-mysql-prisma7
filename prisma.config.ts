import { defineConfig } from 'prisma/config';

export default defineConfig({
    datasource: {
        url: process.env.DATABASE_URL,
    },
    // Configuration optionnelle pour les migrations
    migrate: {
        provider: 'prisma',
    },
    // Configuration optionnelle pour Prisma Client
    client: {
        // Vous pouvez spécifier la sortie du client ici
    }
});