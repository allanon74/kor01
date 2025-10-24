import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

// Questo hook è una scorciatoia per non dover importare
// useContext e AuthContext in ogni componente.
export const useAuth = () => {
  return useContext(AuthContext);
};