import { Challenge } from '@/models/Challenge';

export function generateChallenge(type: 'fisico' | 'mental' | 'combinado'): Challenge {
  // Ejemplo simple, puedes expandir con lógica real
  return {
    id: Math.random().toString(36).substr(2, 9),
    type,
    description: type === 'fisico' ? 'Haz 20 lagartijas' : type === 'mental' ? 'Resuelve este puzzle' : 'Haz 10 burpees y una foto',
    completed: false,
  };
}
