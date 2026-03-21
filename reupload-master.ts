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
});

async function reupload() {
  const data = await fs.readFile('output/master.m3u8');
  const oneDayFromNow = Date.now() * 1000 + 86400_000_000;

  console.log('Uploading fixed master.m3u8...');
  await client.batchUpload({
    blobs: [{ blobData: new Uint8Array(data), blobName: 'video3/master.m3u8' }],
    signer: account,
    expirationMicros: oneDayFromNow,
  });

  const address = account.accountAddress.toString();
  console.log('✓ Done!');
  console.log('\nNew playback URL:');
  console.log(`https://api.testnet.shelby.xyz/shelby/v1/blobs/${address}/video3%2Fmaster.m3u8`);
}

reupload();
