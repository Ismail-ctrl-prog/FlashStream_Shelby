import { execFfmpeg } from '@shelby-protocol/media-prepare/node';
import * as fs from 'node:fs/promises';

async function transcodeVideo() {
  await fs.rm('output', { recursive: true, force: true });
  await fs.mkdir('output', { recursive: true });

  const args = [
    '-i', 'input.mp4',
    '-filter_complex', '[0:v]split=2[v0][v1];[v0]scale=320:176[v0out];[v1]scale=256:144[v1out]',
    '-map', '[v0out]', '-map', '0:a:0',
    '-map', '[v1out]', '-map', '0:a:0',
    '-c:v', 'libx264', '-preset', 'medium', '-profile:v', 'high',
    '-b:v:0', '300000', '-b:v:1', '150000',
    '-c:a', 'aac', '-b:a', '128000',
    '-f', 'hls',
    '-hls_time', '4',
    '-hls_playlist_type', 'vod',
    '-hls_flags', 'independent_segments',
    '-hls_segment_type', 'fmp4',
    '-hls_segment_filename', 'output/%v/segment_%05d.m4s',
    '-master_pl_name', 'master.m3u8',
    '-var_stream_map', 'v:0,a:0 v:1,a:1',
    'output/%v/index.m3u8',
  ];

  console.log('Starting transcoding...');
  await execFfmpeg(args);
  console.log('Transcoding complete!');

  const files = await fs.readdir('output', { recursive: true });
  console.log('Output files:', files);
}

transcodeVideo();
