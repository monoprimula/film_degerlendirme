export interface Cast {
  name: string;
  character: string;
  profileImg: string;
}

export interface Comment {
  id: string;
  username: string;
  avatarUrl: string;
  text: string;
  date: string;
}

export interface Content {
  id: string;
  type: 'movie' | 'tvshow';
  title: string;
  posterUrl: string;
  backdropUrl: string;
  rating: number;
  releaseYear: number;
  plot: string;
  genre: string[];
  cast: Cast[];
  trailerUrl: string;
  comments: Comment[];
}

const sampleData: Content[] = [
  {
    id: '1',
    type: 'movie',
    title: 'Başlangıç',
    posterUrl: 'https://images.pexels.com/photos/3062545/pexels-photo-3062545.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    backdropUrl: 'https://images.pexels.com/photos/956999/milky-way-starry-sky-night-sky-star-956999.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 8.8,
    releaseYear: 2010,
    plot: 'Bir hırsız, rüya paylaşım teknolojisi kullanarak şirket sırlarını çalar. Bir CEO’nun aklında bir fikir yerleştirme görevi verilir.',
    genre: ['Aksiyon', 'Macera', 'Bilim Kurgu'],
    cast: [
      {
        name: 'Leonardo DiCaprio',
        character: 'Cobb',
        profileImg: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
      },
      {
        name: 'Joseph Gordon-Levitt',
        character: 'Arthur',
        profileImg: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
      },
      {
        name: 'Ellen Page',
        character: 'Ariadne',
        profileImg: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
      }
    ],
    trailerUrl: 'https://www.youtube.com/embed/YoHD9XEInc0',
    comments: [
      {
        id: 'c1',
        username: 'sinemasever123',
        avatarUrl: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        text: 'Gördüğüm en iyi filmlerden biri. Konsept gerçekten akıl almaz!',
        date: '2023-05-15'
      },
      {
        id: 'c2',
        username: 'filmmeraklisi',
        avatarUrl: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        text: 'Christopher Nolan zirvede. Görsel efektler harika.',
        date: '2023-06-20'
      }
    ]
  },
  {
    id: '2',
    type: 'movie',
    title: 'Esaretin Bedeli',
    posterUrl: 'https://images.pexels.com/photos/1200450/pexels-photo-1200450.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    backdropUrl: 'https://images.pexels.com/photos/1252890/pexels-photo-1252890.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 9.3,
    releaseYear: 1994,
    plot: 'İki mahkum yıllar boyunca bağ kurar, ortak insani erdemler sayesinde teselli bulur ve nihayetinde kurtuluşa ulaşırlar.',
    genre: ['Drama'],
    cast: [
      {
        name: 'Tim Robbins',
        character: 'Andy Dufresne',
        profileImg: 'https://images.pexels.com/photos/2406949/pexels-photo-2406949.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
      },
      {
        name: 'Morgan Freeman',
        character: 'Ellis Boyd \'Red\' Redding',
        profileImg: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
      }
    ],
    trailerUrl: 'https://www.youtube.com/embed/6hB3S9bIaco',
    comments: [
      {
        id: 'c3',
        username: 'filmkritik',
        avatarUrl: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        text: 'Hikaye anlatımı ve karakter gelişimi açısından bir başyapıt.',
        date: '2023-04-10'
      }
    ]
  },
  {
    id: '3',
    type: 'tvshow',
    title: 'Breaking Bad',
    posterUrl: 'https://images.pexels.com/photos/2873486/pexels-photo-2873486.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    backdropUrl: 'https://images.pexels.com/photos/4666754/pexels-photo-4666754.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 9.5,
    releaseYear: 2008,
    plot: 'Kanser teşhisi konan bir kimya öğretmeni, ailesinin geleceğini güvence altına almak için metamfetamin üretmeye ve satmaya başlar.',
    genre: ['Suç', 'Drama', 'Gerilim'],
    cast: [
      {
        name: 'Bryan Cranston',
        character: 'Walter White',
        profileImg: 'https://images.pexels.com/photos/937481/pexels-photo-937481.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
      },
      {
        name: 'Aaron Paul',
        character: 'Jesse Pinkman',
        profileImg: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
      }
    ],
    trailerUrl: 'https://www.youtube.com/embed/HhesaQXLuRY',
    comments: [
      {
        id: 'c4',
        username: 'dizisever',
        avatarUrl: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        text: 'Bu dizinin karakter gelişimi eşsiz.',
        date: '2023-03-05'
      },
      {
        id: 'c5',
        username: 'seriadik',
        avatarUrl: 'https://images.pexels.com/photos/834863/pexels-photo-834863.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        text: 'Bryan Cranston\'ın performansı gerçekten olağanüstü.',
        date: '2023-07-12'
      }
    ]
  },
  {
    id: '4',
    type: 'tvshow',
    title: 'Stranger Things',
    posterUrl: 'https://images.pexels.com/photos/2526105/pexels-photo-2526105.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    backdropUrl: 'https://images.pexels.com/photos/1252869/pexels-photo-1252869.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 8.7,
    releaseYear: 2016,
    plot: 'Genç bir çocuk kaybolduğunda, annesi, bir polis şefi ve arkadaşları onu geri almak için korkunç doğaüstü güçlerle yüzleşmek zorundadır.',
    genre: ['Drama', 'Fantastik', 'Korku'],
    cast: [
      {
        name: 'Millie Bobby Brown',
        character: 'Eleven',
        profileImg: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
      },
      {
        name: 'Finn Wolfhard',
        character: 'Mike Wheeler',
        profileImg: 'https://images.pexels.com/photos/1121796/pexels-photo-1121796.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
      }
    ],
    trailerUrl: 'https://www.youtube.com/embed/b9EkMc79ZSU',
    comments: [
      {
        id: 'c6',
        username: '80sever',
        avatarUrl: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        text: '80\'ler nostaljisi ve doğaüstü öğeler müthiş!',
        date: '2023-02-18'
      }
    ]
  },
  {
    id: '5',
    type: 'movie',
    title: 'Kara Şövalye',
    posterUrl: 'https://images.pexels.com/photos/1005324/literature-book-open-pages-1005324.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    backdropUrl: 'https://images.pexels.com/photos/3075993/pexels-photo-3075993.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 9.0,
    releaseYear: 2008,
    plot: 'Gotham şehrini kötülüklerden korumaya çalışan Batman, yeni bir düşmanla, Joker ile yüzleşmek zorunda kalır.',
    genre: ['Aksiyon', 'Suç', 'Drama'],
    cast: [
      {
        name: 'Christian Bale',
        character: 'Bruce Wayne / Batman',
        profileImg: 'https://images.pexels.com/photos/2406949/pexels-photo-2406949.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
      },
      {
        name: 'Heath Ledger',
        character: 'Joker',
        profileImg: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
      }
    ],
    trailerUrl: 'https://www.youtube.com/embed/EXeTwQWrcwY',
    comments: [
      {
        id: 'c7',
        username: 'filmhayrani',
        avatarUrl: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        text: 'Heath Ledger\'ın Joker rolündeki performansı unutulmaz.',
        date: '2023-04-05'
      },
      {
        id: 'c8',
        username: 'moviegeek',
        avatarUrl: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        text: 'The best superhero movie ever made, period.',
        date: '2023-06-05'
      }
    ]
  },
  {
    id: '6',
    type: 'tvshow',
    title: 'Game of Thrones',
    posterUrl: 'https://images.pexels.com/photos/4466381/pexels-photo-4466381.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    backdropUrl: 'https://images.pexels.com/photos/6487367/pexels-photo-6487367.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 9.2,
    releaseYear: 2011,
    plot: 'Nine noble families fight for control over the lands of Westeros, while an ancient enemy returns after being dormant for thousands of years.',
    genre: ['Action', 'Adventure', 'Drama'],
    cast: [
      {
        name: 'Emilia Clarke',
        character: 'Daenerys Targaryen',
        profileImg: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
      },
      {
        name: 'Kit Harington',
        character: 'Jon Snow',
        profileImg: 'https://images.pexels.com/photos/1121796/pexels-photo-1121796.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
      }
    ],
    trailerUrl: 'https://www.youtube.com/embed/KPLWWIOCOOQ',
    comments: [
      {
        id: 'c9',
        username: 'fantasyexpert',
        avatarUrl: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        text: 'The world-building in this show is incredible.',
        date: '2023-04-22'
      }
    ]
  },
  {
    id: '7',
    type: 'movie',
    title: 'Interstellar',
    posterUrl: 'https://images.pexels.com/photos/1169754/pexels-photo-1169754.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    backdropUrl: 'https://images.pexels.com/photos/956999/milky-way-starry-sky-night-sky-star-956999.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 8.6,
    releaseYear: 2014,
    plot: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    genre: ['Adventure', 'Drama', 'Sci-Fi'],
    cast: [
      {
        name: 'Matthew McConaughey',
        character: 'Cooper',
        profileImg: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
      },
      {
        name: 'Anne Hathaway',
        character: 'Amelia Brand',
        profileImg: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
      }
    ],
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    comments: [
      {
        id: 'c10',
        username: 'spacenerd',
        avatarUrl: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        text: 'The science in this film is fascinating and well-researched.',
        date: '2023-05-08'
      }
    ]
  },
  {
    id: '8',
    type: 'tvshow',
    title: 'The Mandalorian',
    posterUrl: 'https://images.pexels.com/photos/247431/pexels-photo-247431.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    backdropUrl: 'https://images.pexels.com/photos/1252890/pexels-photo-1252890.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 8.8,
    releaseYear: 2019,
    plot: 'The travels of a lone bounty hunter in the outer reaches of the galaxy, far from the authority of the New Republic.',
    genre: ['Action', 'Adventure', 'Fantasy'],
    cast: [
      {
        name: 'Pedro Pascal',
        character: 'The Mandalorian / Din Djarin',
        profileImg: 'https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
      },
      {
        name: 'Grogu',
        character: 'Baby Yoda',
        profileImg: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
      }
    ],
    trailerUrl: 'https://www.youtube.com/embed/aOC8E8z_ifw',
    comments: [
      {
        id: 'c11',
        username: 'starwarsfan',
        avatarUrl: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        text: 'This show captures the Star Wars spirit perfectly.',
        date: '2023-07-01'
      }
    ]
  }
];

export default sampleData;