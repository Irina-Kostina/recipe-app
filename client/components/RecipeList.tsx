import { useEffect, useState } from 'react'
import { fetchRecipes } from '../../client/apis/recipes'

export default function RecipeList() {
  const [recipes, setRecipes] = useState([])

  useEffect(() => {
    async function loadRecipes() {
      const data = await fetchRecipes()
      setRecipes(data)
    }
    loadRecipes()
  }, [])

  return (
    <div>
      <h2>All Recipes</h2>
      <ul>
        {recipes.map(
          (recipe: { id: number; title: string; instructions: string }) => (
            <li key={recipe.id}>
              <h3>{recipe.title}</h3>
              <p>{recipe.instructions}</p>
            </li>
          ),
        )}
      </ul>
    </div>
  )
}
