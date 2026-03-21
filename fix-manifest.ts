import * as fs from 'node:fs/promises';

async function fixManifest() {
  let master = await fs.readFile('output/master.m3u8', 'utf-8');
  
  // Reset any previous fixes first
  master = master
    .replace(/https:\/\/api\.testnet\.shelby\.xyz\/shelby\/v1\/blobs\/0x[^/]+\/video\d+%2F0%2Findex\.m3u8/, '/shelby/v1/blobs/0x271096106682d5b04903b9880ac4b213df44d624072986de2f762729364c5cd6/video4%2F0%2Findex.m3u8')
    .replace(/https:\/\/api\.testnet\.shelby\.xyz\/shelby\/v1\/blobs\/0x[^/]+\/video\d+%2F1%2Findex\.m3u8/, '/shelby/v1/blobs/0x271096106682d5b04903b9880ac4b213df44d624072986de2f762729364c5cd6/video4%2F1%2Findex.m3u8');

  await fs.writeFile('output/master.m3u8', master);
  console.log('Fixed master.m3u8:');
  console.log(master);
}

fixManifest();
