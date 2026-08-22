import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import { Loader } from '../components/Common.jsx';

export const STATIC_AUTHORS = [
  {
    _id: 'sa1',
    name: 'James Clear',
    nationality: 'American',
    genre: 'Self Help',
    booksCount: 1,
    bio: 'James Clear is an American author, entrepreneur, and photographer. He is best known for his 2018 book Atomic Habits, which discusses how small changes in behavior can lead to remarkable results over time.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/James_Clear%2C_author_of_Atomic_Habits_%28cropped%29.jpg/220px-James_Clear%2C_author_of_Atomic_Habits_%28cropped%29.jpg',
  },
  {
    _id: 'sa2',
    name: 'Robert T. Kiyosaki',
    nationality: 'American',
    genre: 'Business',
    booksCount: 26,
    bio: 'Robert Toru Kiyosaki is an American businessman and author. He is best known for his personal finance book Rich Dad Poor Dad, which has sold over 32 million copies worldwide.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Robert_Kiyosaki_2.jpg/220px-Robert_Kiyosaki_2.jpg',
  },
  {
    _id: 'sa3',
    name: 'Paulo Coelho',
    nationality: 'Brazilian',
    genre: 'Literary Fiction',
    booksCount: 30,
    bio: 'Paulo Coelho de Souza is a Brazilian lyricist and novelist. He is best known for his novel The Alchemist, an international bestseller that has been translated into 80 languages.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Paulo_Coelho%2C_June_2024.jpg/330px-Paulo_Coelho%2C_June_2024.jpg',
  },
  {
    _id: 'sa4',
    name: 'Morgan Housel',
    nationality: 'American',
    genre: 'Business',
    booksCount: 2,
    bio: 'Morgan Housel is a partner at The Collaborative Fund and a former columnist at The Motley Fool and The Wall Street Journal. He is the author of The Psychology of Money.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Morgan_Housel_%28cropped%29.jpg/220px-Morgan_Housel_%28cropped%29.jpg',
  },
  {
    _id: 'sa5',
    name: 'J. K. Rowling',
    nationality: 'British',
    genre: 'Fantasy',
    booksCount: 14,
    bio: 'Joanne Rowling, better known as J. K. Rowling, is a British author and philanthropist. She is best known for writing the Harry Potter fantasy series, which has won multiple awards and sold more than 500 million copies.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/J._K._Rowling_2010.jpg/220px-J._K._Rowling_2010.jpg',
  },
  {
    _id: 'sa6',
    name: 'George Orwell',
    nationality: 'British',
    genre: 'Literary Fiction',
    booksCount: 9,
    bio: 'Eric Arthur Blair, better known by his pen name George Orwell, was an English novelist, essayist, journalist, and critic. His work is characterised by lucid prose, social criticism, opposition to totalitarianism, and support for democratic socialism.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/George_Orwell_press_photo.jpg/220px-George_Orwell_press_photo.jpg',
  },
  {
    _id: 'sa7',
    name: 'Stephen King',
    nationality: 'American',
    genre: 'Horror & Suspense',
    booksCount: 64,
    bio: 'Stephen Edwin King is an American author of horror, supernatural fiction, suspense, crime, science-fiction, and fantasy novels. His books have sold more than 350 million copies, and many have been adapted into films, television series, miniseries, and comic books.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Stephen_King_at_the_2024_Toronto_International_Film_Festival_2_%28cropped%29.jpg/330px-Stephen_King_at_the_2024_Toronto_International_Film_Festival_2_%28cropped%29.jpg',
  },
  {
    _id: 'sa8',
    name: 'Dan Brown',
    nationality: 'American',
    genre: 'Thriller',
    booksCount: 7,
    bio: 'Daniel Gerhard Brown is an American author best known for his thriller novels, including The Da Vinci Code. His novels are treasure hunts set in a 24-hour period, and feature the recurring themes of cryptography, keys, symbols, and codes.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Dan_Brown_bookfoto.jpg/220px-Dan_Brown_bookfoto.jpg',
  },
  {
    _id: 'sa9',
    name: 'Chetan Bhagat',
    nationality: 'Indian',
    genre: 'Novel',
    booksCount: 11,
    bio: 'Chetan Bhagat is an Indian author, columnist, and public speaker. His books have remained bestsellers since 2004 and seven of his novels have been adapted into Bollywood films.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Chetan_Bhagat_2013.jpg/220px-Chetan_Bhagat_2013.jpg',
  },
  {
    _id: 'sa10',
    name: 'Ruskin Bond',
    nationality: 'Indian',
    genre: 'Literary Fiction',
    booksCount: 50,
    bio: 'Ruskin Bond is an Indian author of British descent. He has written over 500 short stories, essays, novels and more than 60 books for children. He received the Sahitya Akademi Award for English writing in India in 1992.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Ruskin_Bond_-_Kolkata_2011-02-01_7022.jpg/220px-Ruskin_Bond_-_Kolkata_2011-02-01_7022.jpg',
  },
  {
    _id: 'sa11',
    name: 'Robin Sharma',
    nationality: 'Canadian',
    genre: 'Self Help',
    booksCount: 15,
    bio: 'Robin Sharma is a Canadian writer, leadership expert, and motivational speaker. He is best known for his internationally bestselling book The Monk Who Sold His Ferrari and for founding Sharma Leadership International.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Robin_Sharma.jpg/220px-Robin_Sharma.jpg',
  },
  {
    _id: 'sa12',
    name: 'Napoleon Hill',
    nationality: 'American',
    genre: 'Business',
    booksCount: 8,
    bio: 'Oliver Napoleon Hill was an American self-help author. He is best known for his book Think and Grow Rich, which is among the 10 best-selling self-help books of all time.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Napoleon_Hill.jpg/220px-Napoleon_Hill.jpg',
  },
  {
    _id: 'sa13',
    name: 'J. R. R. Tolkien',
    nationality: 'British',
    genre: 'Fantasy',
    booksCount: 12,
    bio: 'John Ronald Reuel Tolkien was an English author and philologist. He is best known as the author of the high fantasy works The Hobbit and The Lord of the Rings, which have sold 150 million and 150 million copies respectively.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/J._R._R._Tolkien%2C_1940s.jpg/220px-J._R._R._Tolkien%2C_1940s.jpg',
  },
  {
    _id: 'sa14',
    name: 'Cal Newport',
    nationality: 'American',
    genre: 'Self Help',
    booksCount: 7,
    bio: 'Calvin C. Newport is an American nonfiction author and associate professor of computer science at Georgetown University. He is known for arguing against the use of social media and for his book Deep Work.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Cal_Newport_2014.jpg/220px-Cal_Newport_2014.jpg',
  },
  {
    _id: 'sa15',
    name: 'Eric Matthes',
    nationality: 'American',
    genre: 'Programming',
    booksCount: 3,
    bio: 'Eric Matthes is an American author and teacher who lives in Juneau, Alaska. He is the author of Python Crash Course, the world\'s best-selling guide to the Python programming language.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Eric_Matthes.jpg/220px-Eric_Matthes.jpg',
  },
];

const COLORS = ['#d15737', '#742a65', '#172647', '#285c34', '#8f5d21', '#3ea6ff', '#a3372c', '#5b3929'];

function AuthorCard({ author }) {
  const [imgError, setImgError] = useState(false);
  const initials = author.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  const color = COLORS[author.name.charCodeAt(0) % COLORS.length];

  return (
    <Link to={`/author/${author._id}`} state={{ author }} className="authorPageCard">
      <div className="authorPageImgWrap">
        {author.image && !imgError ? (
          <img
            src={author.image}
            alt={author.name}
            className="authorPageImg"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="authorPageInitials" style={{ background: color }}>{initials}</div>
        )}
      </div>
      <div className="authorPageInfo">
        <h3 className="authorPageName">{author.name}</h3>
        {author.genre && <p className="authorPageGenre">{author.genre}</p>}
        {author.bio && <p className="authorPageBio">{author.bio}</p>}
        {(author.booksCount > 0 || author.bookCount > 0) && (
          <span className="authorPageCount">{author.booksCount || author.bookCount} books</span>
        )}
      </div>
    </Link>
  );
}

export default function Authors() {
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    api.getAuthors()
      .then((res) => {
        if (alive) {
          setAuthors(res.authors && res.authors.length > 0 ? res.authors : STATIC_AUTHORS);
          setLoading(false);
        }
      })
      .catch(() => {
        if (alive) { setAuthors(STATIC_AUTHORS); setLoading(false); }
      });
    return () => { alive = false; };
  }, []);

  if (loading) return <Loader label="Loading authors" />;

  return (
    <div className="watchPage">
      <div className="videoShelf" style={{ borderBottom: 'none' }}>
        <div className="shelfHead">
          <h2 style={{ fontSize: 18 }}>Authors</h2>
        </div>
        <div className="authorPageGrid">
          {authors.map((author) => (
            <AuthorCard key={author._id} author={author} />
          ))}
        </div>
      </div>
    </div>
  );
}
