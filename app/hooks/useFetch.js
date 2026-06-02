'use client';

import { useState, useEffect } from 'react';

/**
 * Hook personalizado para realizar peticiones a una API
 * Maneja tres estados: loading, data y error
 * 
 * @param {string} url - URL de la API a consultar
 * @param {*} dependencies - Dependencias para ejecutar el useEffect
 * @returns {Object} - { data, loading, error }
 */
export const useFetch = (url, dependencies = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Si no hay URL, no hacer nada
    if (!url) {
      setData(null);
      setLoading(false);
      setError(null);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const response = await fetch(url);
        
        if (!response.ok) {
          throw new Error(`Error: ${response.status} ${response.statusText}`);
        }
        
        const result = await response.json();
        setData(result);
        setLoading(false);
      } catch (err) {
        setError(err.message || 'Error al obtener los datos');
        setLoading(false);
        setData(null);
      }
    };

    fetchData();
  }, dependencies);

  return { data, loading, error };
};
