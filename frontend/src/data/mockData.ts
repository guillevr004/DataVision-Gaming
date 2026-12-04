export const yellow = '#FFE600'

export const games = [
  { rank: 1, name: 'Wii Sports', platform: 'Wii', year: 2006, genre: 'Deportes', publisher: 'Nintendo', na: 41.49, eu: 29.02, jp: 3.77, other: 8.46, global: 82.74 },
  { rank: 2, name: 'Super Mario Bros.', platform: 'NES', year: 1985, genre: 'Plataformas', publisher: 'Nintendo', na: 29.08, eu: 3.58, jp: 6.81, other: 0.77, global: 40.24 },
  { rank: 3, name: 'Mario Kart Wii', platform: 'Wii', year: 2008, genre: 'Carreras', publisher: 'Nintendo', na: 15.85, eu: 12.88, jp: 3.79, other: 3.31, global: 35.82 },
  { rank: 4, name: 'Wii Sports Resort', platform: 'Wii', year: 2009, genre: 'Deportes', publisher: 'Nintendo', na: 15.75, eu: 11.01, jp: 3.28, other: 2.96, global: 33.0 },
  { rank: 5, name: 'Pokémon Red/Blue', platform: 'GB', year: 1996, genre: 'Rol', publisher: 'Nintendo', na: 11.27, eu: 8.89, jp: 10.22, other: 1.0, global: 31.37 },
]

export const genreData = [
  { name: 'Acción', value: 1751, color: yellow },
  { name: 'Deportes', value: 1331, color: '#D6C200' },
  { name: 'Shooter', value: 1037, color: '#FFF4A3' },
  { name: 'Rol', value: 927, color: '#8A7D00' },
  { name: 'Otros', value: 1648, color: '#494949' },
]

export const yearly = [
  64, 78, 93, 118, 146, 191, 238, 268, 336,
  410, 462, 515, 612, 678, 611, 521, 449, 382
]

export const reports = [
  {
    date: '18 JUN 2025',
    type: 'Análisis general de mercado',
    data: 'vgsales_historical.csv',
    status: 'COMPLETADO'
  },
  {
    date: '12 JUN 2025',
    type: 'Comparación por plataformas',
    data: 'vgsales_2024_clean.csv',
    status: 'COMPLETADO'
  },
  {
    date: '03 JUN 2025',
    type: 'Tendencias por género',
    data: 'gaming_sales_global.csv',
    status: 'COMPLETADO'
  },
  {
    date: '27 MAY 2025',
    type: 'Distribución regional',
    data: 'vgsales_historical.csv',
    status: 'ARCHIVADO'
  }
]
