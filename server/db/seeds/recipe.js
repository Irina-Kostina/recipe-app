/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('recipes').del()

  // Inserts sample recipes
  await knex('recipes').insert([
    {
      id: 1,
      title: 'Apple Pie',
      instructions: 'Slice apples, mix with sugar and cinnamon, bake in crust.',
      // fruit_id: 1, // Apple
    },
    {
      id: 2,
      title: 'Banana Smoothie',
      instructions: 'Blend bananas with milk and ice.',
      // fruit_id: 2, // Banana
    },
    {
      id: 3,
      title: 'Strawberry Jam',
      instructions: 'Cook strawberries with sugar until thick.',
      // fruit_id: 3, // Strawberry
    },
  ])
}
