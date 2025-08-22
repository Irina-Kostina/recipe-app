import connection from './connection.ts'
import { Fruit } from '../../models/fruit.ts'

export async function getAllRecipes(db = connection): Promise<Fruit[]> {
  return db('recipe').select()
}
