
const getFromLocal = () => { 
    const storedData = localStorage.getItem("readList");
    if(storedData){ 
        const data = JSON.parse(storedData)
        return data;
    }
    else{
        return [];
    }
}



const addToLC = (id) => { 
    const storedData = getFromLocal();
    if(storedData.includes(id)){ 
        alert("This item Already Exist")
    }
    else{ 
        storedData.push(id);
        const strngData = JSON.stringify(storedData);
        localStorage.setItem("readList",strngData)
    }

}

export {addToLC,getFromLocal};