const https = require('https');

const rpc = 'https://sepolia.public.blastapi.io';

const data = JSON.stringify({
    jsonrpc: '2.0',
    method: 'eth_chainId',
    params: [],
    id: 1
});

const options = {
    hostname: 'sepolia.public.blastapi.io',
    path: '/',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    }
};

const req = https.request(options, (res) => {
    let responseBody = '';
    res.on('data', (chunk) => responseBody += chunk);
    res.on('end', () => {
        console.log("RPC Response:", responseBody);
        const result = JSON.parse(responseBody);
        console.log("Detected Chain ID:", parseInt(result.result, 16));
    });
});

req.on('error', (e) => {
    console.error("RPC Error:", e.message);
});

req.write(data);
req.end();
