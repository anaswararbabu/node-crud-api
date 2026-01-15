const http = require('http');
const { readUsers,writeUsers } = require('./helpers/fileHelper');
const PORT = process.env.PORT || 3000;

const server = http.createServer((req,res) => {
    const { method,url } = req;
    if(method === 'GET' && url === '/users'){
        readUsers((err,users) => {
            if(err){
                res.writeHead(500);
                return res.end("Server Error");
            }

            res.writeHead(200,{ 'content-type' : 'application/json'});
            res.end(JSON.stringify(users));
        });
    }else if(method === 'POST' && url === '/users'){
        let body = "";
        req.on('data',chunk=>{
            body += chunk;
        });

        req.on('end',() => {
            console.log('Body received',body);
            
            const newUser = JSON.parse(body);

            readUsers((err,users)=>{
                newUser.id = Date.now();
                users.push(newUser);

            writeUsers(users,()=>{
                res.writeHead(201,{'content-type' : 'application/json'});
                res.end(JSON.stringify(newUser));
            })
            })
        })
    }else if(method === 'DELETE' && url.startsWith('/users/')){
        const id = Number(url.split('/')[2]);

        readUsers((err,users) => {
            const filtered = users.filter(user=> user.id !== id);

            writeUsers(filtered,()=>{
                res.writeHead(200);
                res.end('User Deleted');
            })
        })
    }else{
        res.writeHead(404);
        res.end('Route not found');
    }
});
server.listen(PORT,()=>{
    console.log("Server running at port ${PORT}");
    
})