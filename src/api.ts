import { Pet } from './types';

const API_BASE_URL = 'http://localhost:3001/api';

export const getPets = async (): Promise<Pet[]> => {
    const response = await fetch(`${API_BASE_URL}/pets`);
    if (!response.ok) throw new Error('Failed to fetch pets');
    return response.json();
};

export const addPet = async (pet: Omit<Pet, 'id'>): Promise<Pet> => {
    const response = await fetch(`${API_BASE_URL}/pets`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pet),
    });
    if (!response.ok) throw new Error('Failed to add pet');
    return response.json();
};

export const submitApplication = async (application: any): Promise<any> => {
    const response = await fetch(`${API_BASE_URL}/applications`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(application),
    });
    if (!response.ok) throw new Error('Failed to submit application');
    return response.json();
};
