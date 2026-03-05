export interface Pet {
  id: string;
  name: string;
  breed: string;
  age: string;
  gender: string;
  weight: string;
  location: string;
  description: string;
  imageUrl: string;
  avatarUrl: string;
  tags: string[];
  isVaccinated: boolean;
  isNeutered: boolean;
  isChipped: boolean;
  type: 'dog' | 'cat' | 'bird' | 'other';
  status?: 'new' | 'popular';
}

export type ViewType = 'home' | 'detail' | 'form' | 'addPet' | 'favorites' | 'messages' | 'profile';
