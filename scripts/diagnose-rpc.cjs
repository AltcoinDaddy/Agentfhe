const https = require('https');

const candidateUrls = [
    'https://gateway.sepolia.zama.ai/',
    'https://relayer.testnet.zama.cloud',
    'https://rpc.sepolia.org',
    'https://eth-sepolia.public.blastapi.io',
    'https://rpc.testnet.zama.ai',
    'https://devnet.zama.ai'
];

async function checkUrl(url) {
    return new Promise((resolve) => {
        const req = https.request(url, { method: 'HEAD', timeout: 5000 }, (res) => {
            console.log(`[OK] ${url} (Status: ${res.statusCode})`);
            resolve(true);
        });

        req.on('error', (e) => {
            console.log(`[FAIL] ${url} (${e.message})`);
            resolve(false);
        });

        req.on('timeout', () => {
            req.destroy();
            console.log(`[TIMEOUT] ${url}`);
            resolve(false);
        });

        req.end();
    });
}

async function main() {
    console.log("Checking candidate Zama/Sepolia RPCs...\n");
    for (const url of candidateUrls) {
        await checkUrl(url);
    }
}

main();
