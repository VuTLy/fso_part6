// src/selectors/anecdotes.js
import { createSelector } from '@reduxjs/toolkit'

const selectAnecdotes = state => state.anecdotes || []
const selectFilter = state => state.filter || ''

export const selectSortedAnecdotes = createSelector(
  [selectAnecdotes, selectFilter],
  (anecdotes, filter) => {
    const filtered = filter === ''
      ? anecdotes
      : anecdotes.filter(a => a.content.toLowerCase().includes(filter.toLowerCase()))
    
    // Return a new sorted array, but only when anecdotes or filter change
    return [...filtered].sort((a, b) => b.votes - a.votes)
  }
)
