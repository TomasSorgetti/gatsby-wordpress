import { GraphQLClient, gql } from "graphql-request"

const endpoint = "http://localhost/wordpress/headless-test/graphql"

export const client = new GraphQLClient(endpoint, {
  headers: {
    authorization: "",
  },
})

export { gql }
