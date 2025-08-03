import AnecdoteForm from './components/AnecdoteForm'
import Notification from './components/Notification'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getAnecdotes, createAnecdote, updateAnecdote } from './services/requests'
import { useNotification, setNotification } from './services/NotificationContext'

const App = () => {
  const { dispatch } = useNotification()
  const queryClient = useQueryClient()

  const updateAnecdoteMutation = useMutation({
    mutationFn: updateAnecdote,
    onSuccess: (updatedAnecdote) => {
      const currentAnecdotes = queryClient.getQueryData(['anecdotes']) || []
      queryClient.setQueryData(
        ['anecdotes'], 
        currentAnecdotes.map(anecdote =>
          anecdote.id === updatedAnecdote.id ? updatedAnecdote : anecdote
        )
      )

      setNotification(dispatch, `You voted '${updatedAnecdote.content}'`, 5)
    },
  })

  const createAnecdoteMutation = useMutation({
    mutationFn: createAnecdote,
    onSuccess: (addedAnecdote) => {
      const currentAnecdotes = queryClient.getQueryData(['anecdotes']) || []
      queryClient.setQueryData(['anecdotes'], [...currentAnecdotes, addedAnecdote])

      setNotification(dispatch, `Anecdote '${addedAnecdote.content}' created`, 5)
    },
    onError: (error) => {
      setNotification(dispatch, error.response?.data?.error || 'Error creating anecdote', 5)
    }
  })

  const handleCreate = (content) => {
    createAnecdoteMutation.mutate({ content, votes: 0 })
  }

  const handleVote = (anecdote) => {
    const updated ={ ...anecdote, votes: anecdote.votes + 1 }
    updateAnecdoteMutation.mutate(updated)
  }

  const { data: anecdotes = [], isLoading, isError } = useQuery({
    queryKey: ['anecdotes'],
    queryFn: getAnecdotes,
    retry: false, // ❌ don't retry if server is down
    refetchOnWindowFocus: false
  })


  if (isLoading) {
    return <div>loading notes...</div>
  }

  if (isError) {
    return <div style={{ color: 'red' }}>Error fetching notes</div>
  }


  return (
    <div>
      <h3>Anecdote app</h3>
    
      <Notification />
      <AnecdoteForm onCreate={handleCreate}/>
    
      {anecdotes.map(anecdote =>
        <div key={anecdote.id}>
          <div>
            {anecdote.content}
          </div>
          <div>
            has {anecdote.votes}
            <button onClick={() => handleVote(anecdote)}>vote</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
