import { ShelbyNodeClient } from '@shelby-protocol/sdk/node';
import { Network, Account, Ed25519PrivateKey } from '@aptos-labs/ts-sdk';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';

const API_KEY = 'aptoslabs_G8yGV938eQu_31wm4T6othxKdmGquFwaDNbagN8XESwdD';
const PREFIX = 'video4';
const ADDRESS = '0x271096106682d5b04903b9880ac4b213df44d624072986de2f762729364c5cd6';
const BASE_URL = `https://api.testnet.shelby.xyz/shelby/v1/blobs/${ADDRESS}`;

const account = Account.fromPrivateKey({
  privateKey: new Ed25519PrivateKey('ed25519-priv-0x9c65b57afdda3c992e976dab4d46291a1509b98595d988d5a3526509deebf4d8'),
});

const client = new ShelbyNodeClient({
  network: Network.TESTNET,
  apiKey: API_KEY,
  indexer: { apiKey: API_KEY },
});

async function getAllFiles(dir: string): Promise<string[]> {
  const entries = await fs.readdir(dir, { recursive: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry);
    const stat = await fs.stat(full);
    if (stat.isFile()) files.push(full);
  }
  return files;
}

async function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function fixMasterManifest() {
  let master = await fs.readFile('output/master.m3u8', 'utf-8');
  master = master
    .replace('0/index.m3u8', `${BASE_URL}/${PREFIX}%2F0%2Findex.m3u8`)
    .replace('1/index.m3u8', `${BASE_URL}/${PREFIX}%2F1%2Findex.m3u8`);
  await fs.writeFile('output/master.m3u8', master);
  console.log('Fixed master.m3u8');
}

async function uploadWithRetry(blob: { blobData: Uint8Array, blobName: string }, expirationMicros: number) {
  for (let attempt = 1; attempt <= 10; attempt++) {
    try {
      await client.batchUpload({
        blobs: [blob],
        signer: account,
        expirationMicros,
      });
      console.log(`✓ ${blob.blobName}`);
      return true;
    } catch (err: any) {
      console.error(`✗ Attempt ${attempt}/10 failed: ${blob.blobName} — ${err.message}`);
      if (attempt < 10) {
        const wait = attempt * 3000;
        console.log(`Waiting ${wait/1000}s before retry...`);
        await sleep(wait);
      }
    }
  }
  console.error(`Gave up on ${blob.blobName} after 10 attempts`);
  return false;
}

async function uploadVideo() {
  await fixMasterManifest();

  const files = await getAllFiles('output');
  console.log(`Found ${files.length} files to upload...`);

  const blobs = await Promise.all(
    files.map(async (filePath) => {
      const data = await fs.readFile(filePath);
      const blobName = `${PREFIX}/${filePath.replace('output/', '')}`;
      return { blobData: new Uint8Array(data), blobName };
    })
  );

  const sevenDaysFromNow = Date.now() * 1000 + 86400_000_000 * 7;

  console.log('Uploading to Shelby...');
  for (const blob of blobs) {
    console.log(`Uploading ${blob.blobName}...`);
    await uploadWithRetry(blob, sevenDaysFromNow);
    await sleep(2000);
  }

  console.log('\nAll done!');
  console.log('\nYour playback URL:');
  console.log(`${BASE_URL}/${PREFIX}%2Fmaster.m3u8`);
}

uploadVideo();
