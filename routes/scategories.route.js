const express = require('express');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const router = express.Router();

// Ajouter une sous-catégorie
router.post('/', async (req, res) => {
    try {
        const { nomscategorie, imagescategorie, categorieID } = req.body;

        const scategorie = await prisma.scategories.create({
            data: {
                nomscategorie,
                imagescategorie,
                categorieID: parseInt(categorieID)
            }
        });

        res.status(201).json(scategorie);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Erreur lors de la création",
            error: error.message
        });
    }
});

// Afficher toutes les sous-catégories avec leur catégorie
router.get('/', async (req, res) => {
    try {
        const scategories = await prisma.scategories.findMany({
            include: {
                categorie: {
                    select: {
                        id: true,
                        nomcategorie: true
                    }
                }
            }
        });

        res.json(scategories);
    } catch (error) {
        res.status(500).json({
            message: "Erreur serveur",
            error: error.message
        });
    }
});

// Afficher une sous-catégorie par ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const scategorie = await prisma.scategories.findUnique({
            where: {
                id: parseInt(id)
            },
            include: {
                categorie: true,
                articles: true
            }
        });

        if (!scategorie) {
            return res.status(404).json({ message: "Sous-catégorie non trouvée" });
        }

        res.json(scategorie);
    } catch (error) {
        res.status(500).json({
            message: "Erreur serveur",
            error: error.message
        });
    }
});

// Modifier une sous-catégorie
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { nomscategorie, imagescategorie, categorieID } = req.body;

        const scategorie = await prisma.scategories.update({
            where: {
                id: parseInt(id)
            },
            data: {
                nomscategorie,
                imagescategorie,
                categorieID: parseInt(categorieID)
            }
        });

        res.json(scategorie);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Erreur lors de la mise à jour",
            error: error.message
        });
    }
});

// Supprimer une sous-catégorie
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        await prisma.scategories.delete({
            where: {
                id: parseInt(id)
            }
        });

        res.json({ message: `Sous-catégorie ${id} supprimée avec succès` });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Erreur lors de la suppression",
            error: error.message
        });
    }
});

module.exports = router;