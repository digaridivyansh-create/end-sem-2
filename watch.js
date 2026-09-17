import fs from 'fs'

fs.watchFile("notes.txt",  (prev,curr)=>{
    console.log("Prevoius",prev)
    console.log("current",curr)

    if(prev!=curr){
        console.log("file changed");
    }
})
setTimeout()=>{
    watcher.close()
    console.log("file watching closeer")

}  ,5000)