import { GraphQLClient, gql } from 'graphql-request';

const endpoint = `https://gateway.thegraph.com/api/f6efa2bf436d845c783d71476cb7f68a/subgraphs/id/DmMXLtMZnGbQXASJ7p1jfzLUbBYnYUD9zNBTxpkjHYXV`;

export const theGraphClient = new GraphQLClient(endpoint, {
  headers: {
    'Content-Type': 'application/json',
  },
});

export const GET_RESOLVERS = gql`
  query GetResolvers($first: Int!, $skip: Int!) {
    resolvers(first: $first, skip: $skip, where: { texts_contains: ["skill.cid"] }) {
      domain {
        name
      }
    }
  }
`;
