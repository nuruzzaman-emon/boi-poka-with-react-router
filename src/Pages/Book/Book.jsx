import React, { use } from 'react';
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { NavLink } from 'react-router';



const Book = ({book}) => {
    // console.log(book)

    const { bookId,author, bookName, category, image, rating, yearOfPublishing, tags } = book;
    return (
        
        <NavLink to={`/bookDetails/${bookId}`}>
            <div className="card bg-base-100 w-96 shadow-md p-5">
                <figure className='bg-gray-100 py-8 px-12'>
                    <img className='h-[166px]'
                        src={image}
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                    <div className='flex justify-center gap-16 items-center'>
                        {tags.map((tag, index) => <button className='bg-gray-100 text-green-600 px-3 py-2 rounded-4xl font-mediumbold' key={index}>{tag}</button>)}
                    </div>
                    <h2 className="card-title">
                        {bookName}
                        <div className="badge badge-secondary">{yearOfPublishing}</div>
                    </h2>
                    <p className='text-lg font-medium text-gray-400'> By : {author}</p>
                    <div className='border-t-1 border-dashed my-4 border-gray-400'></div>
                    <div className="card-actions flex justify-between items-center">
                        <div className="badge badge-outline text-lg p-2 text-gray-500">{category}</div>
                        <div className="badge badge-outline text-lg p-2 text-gray-500">{rating}<FaRegStarHalfStroke />
                        </div>
                    </div>
                </div>
            </div>
        </NavLink>
    );
};

export default Book;