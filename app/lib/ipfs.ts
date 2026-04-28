import tar from 'tar-stream';
import AdmZip from 'adm-zip';
import { Readable } from 'node:stream';

export interface IpfsFile {
  path: string;
  size: number;
  content: string;
}

export interface TreeNode {
  name: string;
  path: string;
  type: 'file' | 'directory';
  size?: number;
  content?: string;
  children: TreeNode[];
}

const DEFAULT_GATEWAY = 'https://united-walrus-r80im.lighthouseweb3.xyz/ipfs';
const ZIP_MAGIC = Buffer.from([0x50, 0x4b, 0x03, 0x04]);

export async function downloadAndParseTar(cid: string): Promise<IpfsFile[]> {
  const gateways = [
    `${DEFAULT_GATEWAY}/${cid}?format=tar`,
    `https://ipfs.io/ipfs/${cid}?format=tar`,
    `https://dweb.link/ipfs/${cid}?format=tar`,
    `https://w3s.link/ipfs/${cid}?format=tar`,
  ];

  let buffer: Buffer | null = null;

  for (const url of gateways) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(60000) });
      if (response.ok) {
        const ab = await response.arrayBuffer();
        buffer = Buffer.from(ab);
        break;
      }
    } catch {
      // try next gateway
    }
  }

  if (!buffer) {
    throw new Error(`Failed to download CID ${cid} from IPFS`);
  }

  const files = await parseTar(buffer);
  if (files.length > 0) {
    return files;
  }

  // No files extracted from tar - the CID might be a single ZIP file
  // Check if the tar contained a single root-level ZIP file
  const rootZip = await extractRootZipFromTar(buffer);
  if (rootZip && rootZip.length > 0) {
    return rootZip;
  }

  // Fallback: download raw content and check if it's a ZIP
  return await downloadRawAndExtract(cid);
}

function parseTar(buffer: Buffer): Promise<IpfsFile[]> {
  return new Promise((resolve, reject) => {
    const extract = tar.extract();
    const files: IpfsFile[] = [];

    extract.on('entry', (header, stream, next) => {
      const parts = header.name.split('/');
      parts.shift(); // remove root CID directory
      const relPath = parts.join('/');

      if (!relPath || header.type === 'directory') {
        stream.on('end', next);
        stream.resume();
        return;
      }

      const chunks: Buffer[] = [];
      stream.on('data', (chunk: Buffer) => chunks.push(chunk));
      stream.on('end', () => {
        files.push({
          path: relPath,
          size: header.size ?? 0,
          content: Buffer.concat(chunks).toString('utf-8'),
        });
        next();
      });
      stream.on('error', reject);
    });

    extract.on('finish', () => resolve(files));
    extract.on('error', reject);

    const readable = Readable.from([buffer]);
    readable.pipe(extract);
  });
}

async function extractRootZipFromTar(buffer: Buffer): Promise<IpfsFile[] | null> {
  return new Promise((resolve, reject) => {
    const extract = tar.extract();
    let rootFile: Buffer | null = null;

    extract.on('entry', (header, stream, next) => {
      const parts = header.name.split('/');
      const hasSubPath = parts.length > 1 && parts[1] !== '';

      if (hasSubPath || header.type === 'directory') {
        stream.on('end', next);
        stream.resume();
        return;
      }

      const chunks: Buffer[] = [];
      stream.on('data', (chunk: Buffer) => chunks.push(chunk));
      stream.on('end', () => {
        rootFile = Buffer.concat(chunks);
        next();
      });
      stream.on('error', reject);
    });

    extract.on('finish', () => {
      if (rootFile && rootFile.slice(0, 4).equals(ZIP_MAGIC)) {
        resolve(extractZip(rootFile));
      } else {
        resolve(null);
      }
    });
    extract.on('error', reject);

    const readable = Readable.from([buffer]);
    readable.pipe(extract);
  });
}

async function downloadRawAndExtract(cid: string): Promise<IpfsFile[]> {
  const gateways = [
    `${DEFAULT_GATEWAY}/${cid}`,
    `https://ipfs.io/ipfs/${cid}`,
    `https://dweb.link/ipfs/${cid}`,
    `https://w3s.link/ipfs/${cid}`,
  ];

  for (const url of gateways) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(60000) });
      if (response.ok) {
        const ab = await response.arrayBuffer();
        const buffer = Buffer.from(ab);
        if (buffer.slice(0, 4).equals(ZIP_MAGIC)) {
          return extractZip(buffer);
        }
        // Raw single file
        return [{
          path: 'content',
          size: buffer.length,
          content: buffer.toString('utf-8'),
        }];
      }
    } catch {
      // try next gateway
    }
  }

  return [];
}

function extractZip(buffer: Buffer): IpfsFile[] {
  const zip = new AdmZip(buffer);
  const files: IpfsFile[] = [];

  for (const entry of zip.getEntries()) {
    if (entry.isDirectory) continue;
    files.push({
      path: entry.entryName,
      size: entry.header.size,
      content: zip.readAsText(entry),
    });
  }

  return files;
}

export function buildTree(files: IpfsFile[]): TreeNode[] {
  const root: TreeNode[] = [];

  for (const file of files) {
    const parts = file.path.split('/');
    let current = root;

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const isLast = i === parts.length - 1;
      const existing = current.find((n) => n.name === part);

      if (existing) {
        current = existing.children;
      } else {
        const node: TreeNode = {
          name: part,
          path: parts.slice(0, i + 1).join('/'),
          type: isLast ? 'file' : 'directory',
          children: [],
        };
        if (isLast) {
          node.size = file.size;
          node.content = file.content;
        }
        current.push(node);
        current.sort((a, b) => {
          if (a.type === b.type) return a.name.localeCompare(b.name);
          return a.type === 'directory' ? -1 : 1;
        });
        current = node.children;
      }
    }
  }

  return root;
}
