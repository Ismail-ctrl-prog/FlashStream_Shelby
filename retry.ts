import { ShelbyNodeClient } from '@shelby-protocol/sdk/node';
import { Network, Account, Ed25519PrivateKey } from '@aptos-labs/ts-sdk';
import * as fs from 'node:fs/promises';

const API_KEY = 'aptoslabs_G8yGV938eQu_31wm4T6othxKdmGquFwaDNbagN8XESwdD';

const account = Account.fromPrivateKey({
  privateKey: new Ed25519PrivateKey('ed25519-priv-0x9c65b57afdda3c992e976dab4d46291a1509b98595d988d5a3526509deebf4d8'),
});

const client = new ShelbyNodeClient({
  network: Network.TESTNET,
  apiKey: API_KEY,
  indexer: { apiKey: API_KEY },
  shelby: { rpc: { baseUrl: 'https://api.testnet.shelby.xyz/shelby' } },
});

const failed = [
  { file: 'output/2/index.m3u8', blobName: 'video/2/index.m3u8' },
  { file: 'output/1/segment_00000.m4s', blobName: 'video/1/segment_00000.m4s' },
];

async function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function retry() {
  const oneDayFromNow = Date.now() * 1000 + 86400_000_000;

  for (const item of failed) {
    let success = false;
    for (let attempt = 1; attempt <= 5; attempt++) {
      console.log(`Attempt ${attempt}/5 for ${item.blobName}...`);
      try {
        const data = await fs.readFile(item.file);
        await client.batchUpload({
          blobs: [{ blobData: new Uint8Array(data), blobName: item.blobName }],
          signer: account,
          expirationMicros: oneDayFromNow,
        });
        console.log(`✓ ${item.blobName}`);
        success = true;
        break;
      } catch (err: any) {
        console.error(`✗ Failed: ${err.message}`);
        console.log(`Waiting 5s before retry...`);
        await sleep(5000);
      }
    }
    if (!success) console.error(`Gave up on ${item.blobName} after 5 attempts`);
  }

  console.log('\nDone!');
}

retry();
