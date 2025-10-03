export function calculateExp(action: 'wake' | 'challenge' | 'extra'): number {
  switch (action) {
    case 'wake':
      return 5;
    case 'challenge':
      return 10;
    case 'extra':
      return 20;
    default:
      return 0;
  }
}
