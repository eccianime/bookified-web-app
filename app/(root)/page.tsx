import BookCard from '@/components/book-card';
import HeroSection from '@/components/hero-section';
import { sampleBooks } from '@/lib/constants';

function Page() {
  return (
    <main className='wrapper container'>
      <HeroSection />
      <div className='library-books-grid'>
        {sampleBooks.map((book) => (
          <BookCard
            key={book._id}
            title={book.title}
            author={book.author}
            coverURL={book.coverURL}
            slug={book.slug}
          />
        ))}
      </div>
      <h1 className='text-5xl text-center font-bold'>
        https://www.youtube.com/watch?v=NiwawEe92Co
      </h1>
      <h1 className='text-5xl text-center font-bold'>36:37</h1>
    </main>
  );
}

export default Page;
