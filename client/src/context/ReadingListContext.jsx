import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react';

const ReadingListContext = createContext(null);
const GUEST_KEY = 'library-reading-list';
const USER_ID_KEY = 'library-user-id';

function readList(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK':
      return state.some((book) => book.id === action.book.id) ? state : [...state, action.book];
    case 'REMOVE_BOOK':
      return state.filter((book) => book.id !== action.id);
    case 'CLEAR_LIST':
      return [];
    case 'SET_LIST':
      return action.books;
    default:
      return state;
  }
}

function getInitialUserId() {
  return localStorage.getItem(USER_ID_KEY) || '';
}

export function ReadingListProvider({ children }) {
  const [userId, setUserId] = useState(getInitialUserId);
  const [books, dispatch] = useReducer(readingListReducer, null, () => readList(getInitialUserId() ? `library-reading-list:${getInitialUserId()}` : GUEST_KEY));

  useEffect(() => {
    localStorage.setItem(userId ? `library-reading-list:${userId}` : GUEST_KEY, JSON.stringify(books));
  }, [books, userId]);

  function addBook(book) { dispatch({ type: 'ADD_BOOK', book }); }
  function removeBook(id) { dispatch({ type: 'REMOVE_BOOK', id }); }
  function clearList() { dispatch({ type: 'CLEAR_LIST' }); }

  function mergeGuestList(nextUserId) {
    const accountKey = `library-reading-list:${nextUserId}`;
    const merged = [...readList(accountKey), ...readList(GUEST_KEY)];
    const unique = [...new Map(merged.map((book) => [book.id, book])).values()];
    localStorage.setItem(USER_ID_KEY, nextUserId);
    setUserId(nextUserId);
    dispatch({ type: 'SET_LIST', books: unique });
    localStorage.setItem(accountKey, JSON.stringify(unique));
    localStorage.removeItem(GUEST_KEY);
  }

  function signOut() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem(USER_ID_KEY);
    setUserId('');
    dispatch({ type: 'SET_LIST', books: [] });
  }

  const value = useMemo(() => ({ books, count: books.length, addBook, removeBook, clearList, mergeGuestList, signOut }), [books]);
  return <ReadingListContext.Provider value={value}>{children}</ReadingListContext.Provider>;
}

export function useReadingList() {
  const context = useContext(ReadingListContext);
  if (!context) throw new Error('useReadingList must be used within ReadingListProvider');
  return context;
}
