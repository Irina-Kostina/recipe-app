import express from 'express'
import * as db from '../db/recipes.ts' // this uses your existing db logic

const router = express.Router()

// GET /api/v1/recipes
router.get('/', async (req, res) => {
  try {
    const recipes = await db.getAllRecipes()
    res.json(recipes)
  } catch (err) {
    res.status(500).json({ error: 'Failed to get recipes' })
  }
})

// POST /api/v1/recipes
router.post('/', async (req, res) => {
  try {
    const { title, instructions } = req.body
    await db.addRecipe({ title, instructions })
    res.sendStatus(201)
  } catch (err) {
    res.status(500).json({ error: 'Failed to add recipe' })
  }
})

export default router
