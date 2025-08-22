import { useState } from 'react'
import { addRecipe } from '../../client/apis/recipes'

export default function AddRecipeForm() {
  const [title, setTitle] = useState('')
  const [instructions, setInstructions] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    await addRecipe({ title, instructions })
    setTitle('')
    setInstructions('')
    window.location.reload() // quick way to refresh the list
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add a Recipe</h2>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <br />
      <textarea
        placeholder="Instructions"
        value={instructions}
        onChange={(e) => setInstructions(e.target.value)}
        required
      />
      <br />
      <button type="submit">Add Recipe</button>
    </form>
  )
}
