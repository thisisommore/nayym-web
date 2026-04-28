'use server';

import { theGraphClient, GET_RESOLVERS } from './thegraph';

interface ResolverResponse {
  resolvers: Array<{
    domain: {
      name: string;
    } | null;
  }>;
}

export async function fetchDomains(skip: number, first: number = 20): Promise<string[]> {
  const data = await theGraphClient.request<ResolverResponse>(GET_RESOLVERS, { first, skip });
  return data.resolvers.map((r) => r.domain?.name).filter((name): name is string => Boolean(name));
}
