// The web client bundles this module too, so it must not import anything.

// Repeat until stable so nested markup such as `<<b>b>` cannot survive a single pass
export function stripTags(value: string): string {
  let previous: string;
  let current = value;
  do {
    previous = current;
    current = current.replace(/<[^>]*>/g, '');
  } while (current !== previous);
  return current;
}

export function sanitizeName(name: unknown): string {
  return typeof name === 'string' ? stripTags(name).trim().slice(0, 20) : '';
}

const ADJECTIVES = ['Sunny', 'Lucky', 'Pixel', 'Cosmic', 'Jolly', 'Neon', 'Clever', 'Zesty'];
const NOUNS = ['Mango', 'Panda', 'Rocket', 'Waffle', 'Noodle', 'Comet', 'Puzzle', 'Sprout'];

export function randomName(random: () => number): string {
  const adjective = ADJECTIVES[Math.floor(random() * ADJECTIVES.length)];
  const noun = NOUNS[Math.floor(random() * NOUNS.length)];
  return `${adjective} ${noun} ${Math.floor(10 + random() * 90)}`;
}
