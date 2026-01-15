<img width="1919" height="1079" alt="Screenshot 2026-01-15 230650" src="https://github.com/user-attachments/assets/40fc54da-bb1e-4201-b0a3-a779b1b9825d" />
Simple User CRUD API(Node.js)

#Live Demo
Hosted on Render
 https://node-crud-api-kije.onrender.com/users

#This project focuses on learning :
*HTTP request handling
*API design using JSON
*File system operations
*ASynchronous callbacks
*Manual Routing
*Deployment of Node.js Application 

#Technologies and concepts used
*Node.js 
*http module
*fs module
*path module
*JSON data handling
*Streams
*Callbacks based asynchronous programming
*REST API principles
*Render(Deployment)


#How to run Locally ?
1.Clone the repository
git clone https://github.com/anaswararbabu/simple-user-crud-api.git
cd simple-user-crud-api
2.Install Dependencies
npm install
3.Start the Server
node server.js
Server will run at : http://localhost:3000

API Endpoints
GET
Http : GET/users
Local : http://localhost:3000/users
Live : https://node-crud-api-kije.onrender.com/users

POST
Http : POST/users
RequestBody : Json
{
"name":"Anaswara",
"role":"Developer"
}
Live Example : curl -X POST https://node-crud-api-kije.onrender.com/users ^
-H "Content-Type: application/json" ^
-d "{\"name\":\"Anaswara\",\"role\":\"Developer\"}"

DELETE
Http : DELETE/users/:id
Live : curl -X DELETE https://node-crud-api-kije<img width="1919" height="1079" alt="Screenshot 2026-01-15 230534" src="https://github.com/user-attachments/assets/920d09e3-1193-49b5-9684-3a5011300f3c" />
<img width="1919" height="1023" alt="Screenshot 2026-01-03 210114" src="https://github.com/user-attachments/assets/35ad048e-ac67-4852-aa9c-5f04e5b9a3e4" />
.onrender.com/users/1705400000000

#Data Storage
User data is stored in users.json
Acts as a mini database
Data persists across server restarts

Author 

linkedIn : www.linkedin.com/in/anaswara-r-babu-9b8970259
