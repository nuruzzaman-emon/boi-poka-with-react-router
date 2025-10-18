import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getFromLocal } from '../../Components/Utility/AddToLC';
import Book from '../Book/Book';
import { ToastContainer, toast } from 'react-toastify';



const ReadList = () => {
    const [readList, setReadList] = useState([]);
    const [sorted, setSorted] = useState("")
    const allData = useLoaderData();
    // console.log(allData)

    useEffect(() => {
        const storedIds = getFromLocal();
        const parseId = storedIds.map(id => parseInt(id))
        // console.log(parseId)
        const markedBook = allData.filter(book => parseId.includes(book.bookId))
        setReadList(markedBook)
        console.log(readList)
    }, [allData])


    const handleSorted = (type) => {
        setSorted(type)

        if (type === "rating") {
            const sortedByRating = [...readList].sort((a, b) => a.rating - b.rating);
            setReadList(sortedByRating)
            toast("See ratingwise")
        }
        if (type === "year") {
            const sortedByYear = [...readList].sort((a, b) => a.yearOfPublishing - b.yearOfPublishing);
            setReadList(sortedByYear)
            toast("See yearwise")

        }

    }

    return (


        <div>
            <details className="dropdown mb-7">
                <summary className="btn m-1">Sorted By : {sorted ? sorted : ""}</summary>
                <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                    <li><a onClick={() => handleSorted("year")}>Year</a></li>
                    <li><a onClick={() => handleSorted("rating")}>Rating</a></li>
                </ul>
            </details>



            <Tabs>
                <TabList>
                    <Tab>Read List : {readList.length}</Tab>
                    <Tab>Whish List</Tab>
                </TabList>

                <TabPanel>
                    {readList.map(b => <Book key={b.bookId} book={b}></Book>)}
                </TabPanel>
                <TabPanel>
                    <h2>My Wish List</h2>
                </TabPanel>
            </Tabs>
            <ToastContainer />

        </div>
    );
};

export default ReadList;