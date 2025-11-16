const http = require('http');
const fs = require('fs')
const PORT = 3000;
const hostName = '127.0.0.1';
const myServer = http.createServer((req, res)=>{

  const handleReadFile = (statusCode, FileLocation)=>{
    fs.readFile(FileLocation, (err, data) => {
      res.writeHead(statusCode, {'Content-Type':'text/html'})
      res.write(data);
      res.end()
    })
  }
  
  if(req.url === '/' || req.url === '/home'){
    handleReadFile(200, 'views/index.html')
  }
  else if(req.url === '/about'){
    handleReadFile(200, 'views/about.html')
  }
  else if(req.url === '/contact'){
    handleReadFile(200, 'views/contact.html')
  }

  else{
    handleReadFile(200, 'views/error.html')
  }
})

myServer.listen(PORT, hostName, ()=>{
  
  console.log(`Server is running at http://${hostName}:${PORT}`);
})

