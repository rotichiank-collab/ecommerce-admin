// API utility functions to fetch and manage coffee data
const API_URL = 'http://localhost:3000';

// Get all coffee products
export const getCoffees = async () => {
  try {
    const response = await fetch(`${API_URL}/coffee`);
    if (!response.ok) throw new Error('Failed to fetch coffees');
    return await response.json();
  } catch (error) {
    console.error('Error fetching coffees:', error);
    return [];
  }
};

// Get a single coffee by ID
export const getCoffeeById = async (id) => {
  try {
    const response = await fetch(`${API_URL}/coffee/${id}`);
    if (!response.ok) throw new Error('Failed to fetch coffee');
    return await response.json();
  } catch (error) {
    console.error('Error fetching coffee:', error);
    return null;
  }
};

// Create a new coffee product
export const createCoffee = async (coffeeData) => {
  try {
    const response = await fetch(`${API_URL}/coffee`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(coffeeData),
    });
    if (!response.ok) throw new Error('Failed to create coffee');
    return await response.json();
  } catch (error) {
    console.error('Error creating coffee:', error);
    return null;
  }
};

// Update a coffee product
export const updateCoffee = async (id, coffeeData) => {
  try {
    const response = await fetch(`${API_URL}/coffee/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(coffeeData),
    });
    if (!response.ok) throw new Error('Failed to update coffee');
    return await response.json();
  } catch (error) {
    console.error('Error updating coffee:', error);
    return null;
  }
};

// Delete a coffee product
export const deleteCoffee = async (id) => {
  try {
    const response = await fetch(`${API_URL}/coffee/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete coffee');
    return true;
  } catch (error) {
    console.error('Error deleting coffee:', error);
    return false;
  }
};

// Get store information
export const getStoreInfo = async () => {
  try {
    const response = await fetch(`${API_URL}/store_info`);
    if (!response.ok) throw new Error('Failed to fetch store info');
    const data = await response.json();
    return data[0] || {};
  } catch (error) {
    console.error('Error fetching store info:', error);
    return {};
  }
};
