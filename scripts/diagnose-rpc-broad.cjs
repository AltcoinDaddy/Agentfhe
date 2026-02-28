const https = require('https');

const candidateUrls = [
    'https://gateway.sepolia.zama.ai/',
    'https://gateway.sepolia.zama.cloud/',
    'https://relayer.testnet.zama.ai/',
    'https://relayer.testnet.zama.cloud/',
    'https://rpc.sepolia.org',
    'https://eth-sepolia.g.alchemy.com/v2/demo', // Alchemy demo
    'https://ethereum-sepolia-rpc.publicnode.com'
];

async function checkUrl(url) {
    return new Promise((resolve) => {
        const req = https.get(url, { timeout: 3000 }, (res) => {
            console.log(`[OK] ${url} (Status: ${res.statusCode})`);
            resolve(true);
        }).on('error', (e) => {
            console.log(`[FAIL] ${url} (${e.message})`);
            resolve(false);
        }).on('timeout', () => {
            req.destroy();
            console.log(`[TIMEOUT] ${url}`);
            resolve(false);
        });
    });
}

async function main() {
    console.log("Broadening Diagnostic Scan...\n");
    for (const url of candidateUrls) {
        await checkUrl(url);
    }
}

main();
