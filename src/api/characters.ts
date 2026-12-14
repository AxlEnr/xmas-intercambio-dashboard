/** Nombre y color de cada personaje (el dashboard no dibuja los modelos 3D, solo los nombra). */
export const CHARACTERS: Record<string, { name: string; color: string }> = {
  santa: { name: 'Santa Claus', color: '#d62839' },
  ginger: { name: 'Galleta de jengibre', color: '#c8843a' },
  reindeer: { name: 'Reno', color: '#8a5a33' },
  snowman: { name: 'Muñeco de nieve', color: '#a9dcf7' },
  elf: { name: 'Elfo', color: '#1d8f4e' },
  judy: { name: 'Judy Hopps', color: '#9aa5b1' },
  nick: { name: 'Nick Wilde', color: '#e8772e' },
  spider: { name: 'Spider-Man', color: '#d62839' },
  goku: { name: 'Goku', color: '#f58a1f' },
  vegeta: { name: 'Vegeta', color: '#2b4db3' },
  sloth: { name: 'Flash', color: '#b59b78' },
  nutcracker: { name: 'Cascanueces', color: '#b01f2f' },
  grinch: { name: 'El Grinch', color: '#6cb33f' },
  polar: { name: 'Oso polar', color: '#dfe9ef' },
};
export const characterOf = (id: string) => CHARACTERS[id] ?? { name: id, color: '#ffd23f' };
