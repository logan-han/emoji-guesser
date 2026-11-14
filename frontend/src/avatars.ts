export const avatarColors = ['var(--tomato)', 'var(--teal)', 'var(--gold)', 'var(--plum)', 'var(--sage)'];

export const getInitials = (name: string): string => (
  name
    .split(' ')
    .map(part => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase() || '?'
);
