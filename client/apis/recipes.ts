const baseUrl = '/api/v1/recipes'

export async function fetchRecipes() {
  const res = await fetch(baseUrl)
  if (!res.ok) throw new Error('Failed to fetch recipes')
  return res.json()
}

export async function addRecipe(recipe: {
  title: string
  instructions: string
}) {
  const res = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(recipe),
  })
  if (!res.ok) throw new Error('Failed to add recipe')
}
