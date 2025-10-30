import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getQuote } from '../../features/quote/quoteSlice'
import styles from './Quote.module.css'
export const Quote = () => {
  const dispatch = useDispatch()
  const { text, author, status, error } = useSelector((state) => state.quote)

  useEffect(() => {
    dispatch(getQuote())
  }, [dispatch])

  const handleNewQuote = () => {
    dispatch(getQuote())
  }

  return (
    <div className={styles.container}>
      {status === 'loading' && <p>Loading...</p>}
      {status === 'failed' && <p className={styles.error}>Error: {error}</p>}
      {status === 'succeeded' && (
        <>
          <p className={styles.text}>"{text}"</p>
          <p className={styles.author}>— {author}</p>
        </>
      )}
      <button onClick={handleNewQuote} className={styles.button}>
        New Quote
      </button>
    </div>
  )
}
