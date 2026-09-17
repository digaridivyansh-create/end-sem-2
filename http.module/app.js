// Create an HTTP server
// using es module syntax
import http from 'http';

const server = http.createServer((req, res) => {
    console.log("hello");
    res statusCode=404
    res.setheader(200,{
        "content-type="text/plain"
        "custom-header":"hello"
    })
    const order={
        orderid:123
        ordername:"iphone"
    }
    res.end("welcome from server")
});

const PORT = 1000;
const ADDRESS = "127.0.0.1";

server.listen(PORT, ADDRESS, () => {
    console.log("server is running ...");
});