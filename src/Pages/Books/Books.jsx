import React from 'react';
import Book from '../Book/Book';

const Books = ({books}) => {
    return (
        <div>
            <h2 className='text-4xl font-semibold text-center mb-8'>All Books Here</h2>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                {
                    books.map(book => <Book key={book.bookId} book={book}></Book>)
                }
            </div>
        </div>
    );
};

export default Books;