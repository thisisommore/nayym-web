import { createPublicClient, http } from 'viem';
import { namehash, normalize } from 'viem/ens';

const REGISTRY_ADDRESS = '0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e';
const DEFAULT_SEPOLIA_RPC = 'https://ethereum-sepolia-rpc.publicnode.com';

const REGISTRY_ABI = [
  {
    inputs: [{ name: 'node', type: 'bytes32' }],
    name: 'resolver',
    outputs: [{ name: '', type: 'address' }],
    stateMutability: 'view',
    type: 'function',
  },
] as const;

const RESOLVER_READ_ABI = [
  {
    inputs: [
      { name: 'node', type: 'bytes32' },
      { name: 'key', type: 'string' },
    ],
    name: 'text',
    outputs: [{ name: '', type: 'string' }],
    stateMutability: 'view',
    type: 'function',
  },
] as const;

export interface SkillMetadata {
  cid: string | null;
  description: string | null;
  author: string | null;
  version: string | null;
  type: 'group' | 'single' | null;
}

export async function getSkillMetadata(domain: string): Promise<SkillMetadata | null> {
  const rpc = process.env.ETH_RPC_URL || DEFAULT_SEPOLIA_RPC;

  const publicClient = createPublicClient({
    transport: http(rpc),
  });

  const node = namehash(normalize(domain));

  const resolverAddr = await publicClient.readContract({
    address: REGISTRY_ADDRESS,
    abi: REGISTRY_ABI,
    functionName: 'resolver',
    args: [node],
  });

  if (!resolverAddr || resolverAddr === '0x0000000000000000000000000000000000000000') {
    return null;
  }

  const keys = ['skill.cid', 'skill.description', 'skill.author', 'skill.version', 'skill.type'];
  const results: Record<string, string> = {};

  await Promise.all(
    keys.map(async (key) => {
      try {
        const value = await publicClient.readContract({
          address: resolverAddr,
          abi: RESOLVER_READ_ABI,
          functionName: 'text',
          args: [node, key],
        });
        results[key] = value;
      } catch {
        results[key] = '';
      }
    })
  );

  return {
    cid: results['skill.cid'] || null,
    description: results['skill.description'] || null,
    author: results['skill.author'] || null,
    version: results['skill.version'] || null,
    type: (results['skill.type'] as 'group' | 'single') || null,
  };
}

export async function getSkillCid(domain: string): Promise<string | null> {
  const metadata = await getSkillMetadata(domain);
  return metadata?.cid ?? null;
}
