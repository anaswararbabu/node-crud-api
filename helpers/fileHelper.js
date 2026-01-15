const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname,'..','users.json');

function readUsers(callback){
    fs.readFile(dataPath,'utf8',(err,data) => {
        if(err)
            return callback(err);
        let  users = [];
        if(data.trim()){
            users = JSON.parse(data);
        }
        if(!Array.isArray(users)){
            users=[];
        }

        callback(null,users);
    })
}
function writeUsers(users,callback){
    fs.writeFile(dataPath,JSON.stringify(users,null,2),callback);
}
module.exports ={
    readUsers,
    writeUsers
};