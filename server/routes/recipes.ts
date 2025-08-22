import express from 'express'
import * as db from '../db/recipe'

const router = express.Router()

// GET /api/v1/recipes
router.get('/', async (req, res) => {
  const recipes = await db.getAllRecipes()
  res.json(recipes)
})

// POST /api/v1/recipes
router.post('/', async (req, res) => {
  const newRecipe = req.body
  await db.addRecipe(newRecipe)
  res.sendStatus(201)
})

export default router
