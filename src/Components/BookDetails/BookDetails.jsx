import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToLC } from '../Utility/AddToLC';
import { addWishToLocal } from '../Utility/WishListToLc';
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MySwal = withReactContent(Swal)








const BookDetails = () => {
    const { id } = useParams();
    const bookId = parseInt(id);
    const books = useLoaderData();
    const singlebook = books.find(book => book.bookId === bookId)
    // console.log(singlebook)
    const { author, bookName, category, image, publisher, review, tags, totalPages, yearOfPublishing, rating } = singlebook;


    const handleReadBtn = (bookId) => {
        // console.log(bookId)
        addToLC(bookId)
        Swal.fire({
            title: "Added as a Read",
            icon: "success",
            draggable: true
        });




    }





    return (
        <div className='flex flex-col lg:flex-row gap-12 items-center mt-12'>
            <div className='bg-gray-100 p-16 w-1/2'>
                <img className='rounded-lg ' src={image} alt="" />
            </div>
            <div className='w-1/2'>
                <div>
                    <h2 className='text-4xl font-bold mb-5'>{bookName}</h2>
                    <p className='text-lg font-medium text-gray-300'>By : {author}</p>
                </div>
                <div className='border-t-1 border-gray-200 border-b-1 w-full'>
                    <p className='my-4 text-lg font-bold text-gray-700'>{category}</p>
                </div>
                <div>
                    <p className='text-lg my-5'>Review : {review}</p>
                    <h2 className='flex gap-16 font-bold'>Tags : {tags.map((tag, index) => <button className='text-green-600 font-medium bg-[#23BE0A10] rounded-4xl px-4 py-2' key={index}>{tag}</button>)}</h2>
                </div>
                <div className='text-lg space-y-3 mt-8 pt-8 border-t-1 border-gray-200 '>
                    <p>Number of Pages : {totalPages}</p>
                    <p>Publisher : {publisher}</p>
                    <p>Year of Publishing : {yearOfPublishing}</p>
                    <p>Rating : {rating}</p>
                    <div className='flex gap-8'>
                        <button onClick={() => handleReadBtn(bookId)} className='btn'>Read as Mark</button>
                        <button onClick={() => addWishToLocal(bookId)} className='btn btn-primary'>Add to Wishlist</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;