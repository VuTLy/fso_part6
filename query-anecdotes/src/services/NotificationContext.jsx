import { createContext, useContext, useReducer } from 'react'

const NotificationContext = createContext()

const notificationReducer = (state, action) => {
    switch (action.type) {
        case 'SET_NOTIFICATION':
            return action.payload
        case 'CLEAR_NOTIFICATION':
            return ''
        default:
            return state
  }
}

export const NotificationProvider = ({ children }) => {
  const [notification, dispatch] = useReducer(notificationReducer, '')

  return (
    <NotificationContext.Provider value={{ notification, dispatch }}>
      {children}
    </NotificationContext.Provider>
  )
}

// Custom hook for consuming notification context
export const useNotification = () => {
  return useContext(NotificationContext)
}

export const setNotification = (dispatch, message, timeInSeconds = 5) => {
  dispatch({ type: 'SET_NOTIFICATION', payload: message })

  setTimeout(() => {
    dispatch({ type: 'CLEAR_NOTIFICATION' })
  }, timeInSeconds * 1000)
}