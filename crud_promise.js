import fs from "fs/promise"
 
async function readFileContent(filename){
      const data=await fs.readfile(filename,"utf-8")
     console.log(data);
}
async function writeFileMethod(filename,content){
    await.fs.writeFile(filename,content)

}

writeFileMethod("notes.txt","hello world")

readFilecontent("notes.txt")


