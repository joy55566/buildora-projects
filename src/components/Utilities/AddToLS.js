
const getStoredApp=()=>{

    const storedAppSTR = localStorage.getItem("installed");
    if(storedAppSTR){
        const storedAppData =JSON.parse(storedAppSTR);
        return storedAppData;
    } else{
        return [];
    }

}

const AddToStoreLS=id=>{
    const storedAppData =getStoredApp();

    if(storedAppData.includes(id)){
        alert("This id already exists")
    }else {
        storedAppData.push(id);

        const data =JSON.stringify(storedAppData);
        localStorage.setItem("installed",data)
    }
}
const removeFromLS=id=>{
    const storedAppData =getStoredApp();
    const remaining = storedAppData.filter(appId => parseInt(appId) !== parseInt(id));
    const data = JSON.stringify(remaining);
    localStorage.setItem("installed", data);
}

export {AddToStoreLS,getStoredApp,removeFromLS};