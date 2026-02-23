import { useState, useEffect, useCallback } from 'react';
import { getCoffees, createCoffee, updateCoffee, deleteCoffee } from '../utils/api';

// Custom hook for managing coffee data
export const useCoffeeData = () => {
  const [coffees, setCoffees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all coffees
  const fetchCoffees = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCoffees();
      setCoffees(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Add a new coffee
  const addCoffee = useCallback(async (coffeeData) => {
    try {
      const newCoffee = await createCoffee(coffeeData);
      if (newCoffee) {
        setCoffees((prev) => [...prev, newCoffee]);
        return newCoffee;
      }
    } catch (err) {
      setError(err.message);
    }
    return null;
  }, []);

  // Update a coffee
  const editCoffee = useCallback(async (id, coffeeData) => {
    try {
      const updated = await updateCoffee(id, coffeeData);
      if (updated) {
        setCoffees((prev) =>
          prev.map((coffee) => (coffee.id === id ? updated : coffee))
        );
        return updated;
      }
    } catch (err) {
      setError(err.message);
    }
    return null;
  }, []);

  // Delete a coffee
  const removeCoffee = useCallback(async (id) => {
    try {
      const success = await deleteCoffee(id);
      if (success) {
        setCoffees((prev) => prev.filter((coffee) => coffee.id !== id));
        return true;
      }
    } catch (err) {
      setError(err.message);
    }
    return false;
  }, []);

  // Fetch coffees on mount
  useEffect(() => {
    fetchCoffees();
  }, [fetchCoffees]);

  return {
    coffees,
    loading,
    error,
    fetchCoffees,
    addCoffee,
    editCoffee,
    removeCoffee,
  };
};
