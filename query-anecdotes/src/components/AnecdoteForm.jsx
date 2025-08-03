import { useState } from 'react'

const AnecdoteForm = ({ onCreate }) => {
  const [content, setContent] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    console.log('new anecdote:', content)
    onCreate(content)
    setContent('')  // clears input by resetting state
}

  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={handleSubmit}>
        <input 
          value={content}
          onChange={(e) => setContent(e.target.value)} 
        />
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm
