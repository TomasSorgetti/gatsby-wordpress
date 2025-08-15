import { client } from "../graphql-client"
import { LOGIN_USER } from "../queries/auth"

export const handleLogin = async (username, password) => {
  try {
    const variables = { username, password }
    const response = await client.request(LOGIN_USER, variables)

    const { authToken, user } = response.login

    localStorage.setItem("token", authToken)

    client.setHeader("authorization", `Bearer ${authToken}`)

    return user
  } catch (error) {
    console.error("Error al hacer login:", error)
    throw error
  }
}
