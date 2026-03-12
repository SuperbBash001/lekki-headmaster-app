// app/lib/gameLogic.ts
export const saveGameScore = (points: number) => {
  if (typeof window !== 'undefined') {
    const currentXP = localStorage.getItem('userXP') || '0';
    const newXP = parseInt(currentXP) + points;
    localStorage.setItem('userXP', newXP.toString());
    return newXP;
  }
  return 0;
};