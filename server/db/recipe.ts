import connection from './connection.ts'
import { Recipe } from '../../models/recipe.ts'

const db = connection

export function getAllRecipes(): Promise<Recipe[]> {
  return db('recipes').select()
}

export function addRecipe(recipe: Omit<Recipe, 'id'>): Promise<number[]> {
  return db('recipes').insert(recipe)
}
