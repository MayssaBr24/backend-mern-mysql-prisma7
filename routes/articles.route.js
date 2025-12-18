const express = require('express');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const router = express.Router();

// Ajouter un article
router.post('/', async (req, res) => {
    try {
        const {
            designation,
            marque,
            reference,
            qtestock,
            prix,
            imageart,
            scategorieID
        } = req.body;

        const article = await prisma.articles.create({
            data: {
                designation,
                marque,
                reference,
                qtestock: parseInt(qtestock),
                prix: parseFloat(prix),
                imageart,
                scategorieID: parseInt(scategorieID)
            }
        });

        res.status(201).json(article);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Erreur lors de la création",
            error: error.message
        });
    }
});

// Afficher tous les articles avec pagination
router.get('/', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const [articles, total] = await Promise.all([
            prisma.articles.findMany({
                skip,
                take: limit,
                include: {
                    sousCategorie: {
                        include: {
                            categorie: true
                        }
                    }
                },
                orderBy: {
                    id: 'desc'
                }
            }),
            prisma.articles.count()
        ]);

        res.json({
            data: articles,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        res.status(500).json({
            message: "Erreur serveur",
            error: error.message
        });
    }
});

// Afficher un article par ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const article = await prisma.articles.findUnique({
            where: {
                id: parseInt(id)
            },
            include: {
                sousCategorie: {
                    include: {
                        categorie: true
                    }
                }
            }
        });

        if (!article) {
            return res.status(404).json({ message: "Article non trouvé" });
        }

        res.json(article);
    } catch (error) {
        res.status(500).json({
            message: "Erreur serveur",
            error: error.message
        });
    }
});

// Modifier un article
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const {
            designation,
            marque,
            reference,
            qtestock,
            prix,
            imageart,
            scategorieID
        } = req.body;

        const article = await prisma.articles.update({
            where: {
                id: parseInt(id)
            },
            data: {
                designation,
                marque,
                reference,
                qtestock: qtestock ? parseInt(qtestock) : undefined,
                prix: prix ? parseFloat(prix) : undefined,
                imageart,
                scategorieID: scategorieID ? parseInt(scategorieID) : undefined
            }
        });

        res.json(article);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Erreur lors de la mise à jour",
            error: error.message
        });
    }
});

// Supprimer un article
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        await prisma.articles.delete({
            where: {
                id: parseInt(id)
            }
        });

        res.json({ message: `Article ${id} supprimé avec succès` });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Erreur lors de la suppression",
            error: error.message
        });
    }
});

// Liste des articles pour une catégorie donnée
router.get('/cat/:idCateg', async (req, res) => {
    try {
        const { idCateg } = req.params;

        const articles = await prisma.articles.findMany({
            where: {
                sousCategorie: {
                    categorieID: parseInt(idCateg)
                }
            },
            include: {
                sousCategorie: {
                    include: {
                        categorie: true
                    }
                }
            }
        });

        res.json(articles);
    } catch (error) {
        res.status(500).json({
            message: "Erreur serveur",
            error: error.message
        });
    }
});

module.exports = router;