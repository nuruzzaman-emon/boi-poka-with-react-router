
const getFromLc = () => { 
    const storedWish  = localStorage.getItem("wishlist");
    if(storedWish){ 
        const wishData = JSON.parse(storedWish);
        return wishData;
    }
    else{
        return [];
    }
}

const addWishToLocal = (id) => { 
    const storedWish = getFromLc();
    if(storedWish.includes(id)){ 
        return alert("Already Exist")
    }
    else{ 
        storedWish.push(id)
        const strgWish = JSON.stringify(storedWish)
        localStorage.setItem("wishlist",strgWish)
    }
}
export {addWishToLocal};