const promise1 = new Promise((resolve, reject) => {
    let success = true;

    if (success) {
        resolve({
            id: 124589,
            username: "divyanshdigari"
        });
    } else {
        reject(new Error("Data not Fetched"));
    }
});
const promise2=new promise((resolve,reject)=>{


})
promise.all(promise1,promise2))
.then((response)=>{
    console.log(response);
})
.catch((error)=>{
    console.log(error);
})

//promise1
    //.then((data) => {
        //console.log(data);
    //})
    //.catch((err) => {
        //console.log(err);
    //});
.then(promise1,promise2])
.then((response))=>{
    console.log(response);
)}



funtion fetchUserDta(){
    .then((response)=>{
        console.log(response2);
    })
    .catch((error)=>{
        console.log(error);
    })l


}
async function getUser(){
    const user=await fetchUserData()
    console.log(user);
}
getUser()amera





