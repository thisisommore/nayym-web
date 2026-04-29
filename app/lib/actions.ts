'use server';

import { theGraphClient, GET_RESOLVERS } from './thegraph';
import { getSkillMetadata, type SkillMetadata } from './ens';
import { gql } from 'graphql-request';

const GET_LATEST_TEXT_CHANGED = gql`
  query GetLatestTextChanged {
    textChangeds(
      where: { key: "skill.cid" }
      orderBy: blockNumber
      orderDirection: desc
      first: 1
    ) {
      blockNumber
      transactionID
      resolver {
        domain {
          name
        }
      }
    }
  }
`;

interface ResolverResponse {
  resolvers: Array<{
    domain: {
      name: string;
    } | null;
  }>;
}

interface TextChangedResponse {
  textChangeds: Array<{
    blockNumber: string;
    transactionID: string;
    resolver: {
      domain: {
        name: string;
      } | null;
    } | null;
  }>;
}

export async function fetchDomains(skip: number, first: number = 20): Promise<string[]> {
  const data = await theGraphClient.request<ResolverResponse>(GET_RESOLVERS, { first, skip });
  return data.resolvers.map((r) => r.domain?.name).filter((name): name is string => Boolean(name));
}

export interface DomainWithMetadata {
  domain: string;
  metadata: SkillMetadata;
}

export async function fetchDomainsWithMetadata(skip: number, first: number = 20): Promise<DomainWithMetadata[]> {
  const names = await fetchDomains(skip, first);
  const results = await Promise.all(
    names.map(async (domain) => {
      try {
        const metadata = await getSkillMetadata(domain);
        if (!metadata?.cid) return null;
        return { domain, metadata };
      } catch {
        return null;
      }
    })
  );
  return results.filter((r): r is DomainWithMetadata => r !== null);
}

export async function fetchLatestPublish(): Promise<{ domain: string; relativeTime: string } | null> {
  const data = await theGraphClient.request<TextChangedResponse>(GET_LATEST_TEXT_CHANGED);
  const event = data.textChangeds[0];
  if (!event) return null;

  const blockNumber = parseInt(event.blockNumber, 10);
  const domain = event.resolver?.domain?.name;
  if (!domain || Number.isNaN(blockNumber)) return null;

  const timestamp = await getBlockTimestamp(blockNumber);
  if (!timestamp) return null;

  return { domain, relativeTime: formatRelativeTime(timestamp) };
}

async function getBlockTimestamp(blockNumber: number): Promise<number | null> {
  const rpc = process.env.SEPOLIA_RPC_URL || 'https://ethereum-sepolia.publicnode.com';
  const res = await fetch(rpc, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      method: 'eth_getBlockByNumber',
      params: [`0x${blockNumber.toString(16)}`, false],
      id: 1,
    }),
  });

  const json = (await res.json()) as { result?: { timestamp?: string }; error?: unknown };
  if (json.error) return null;
  const hex = json.result?.timestamp;
  if (!hex) return null;
  return parseInt(hex, 16);
}

function formatRelativeTime(timestamp: number): string {
  const now = Math.floor(Date.now() / 1000);
  const diff = now - timestamp;

  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hr ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)} days ago`;

  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
