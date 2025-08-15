import { gql } from "../graphql-client"

export const LOGIN_USER = gql`
  mutation Login($username: String!, $password: String!) {
    login(input: { username: $username, password: $password }) {
      authToken
      user {
        id
        username
        email
      }
    }
  }
`
