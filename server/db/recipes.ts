import connection from './connection.ts'
import { Recipe } from '../../models/recipe.ts'

// Get all recipes
export function getAllRecipes(db = connection) {
  return db('recipes').select()
}

// Add new recipe
export function addRecipe(recipe: Recipe, db = connection) {
  return db('recipes').insert(recipe)
}
