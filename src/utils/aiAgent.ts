interface AgentRequest {
  message: string
  agent_id: string
  user_id?: string
  session_id?: string
}

interface AgentResponse {
  success: boolean
  response: unknown
  raw_response: string
  agent_id: string
  user_id?: string
  session_id?: string
  timestamp: string
}

export async function callAIAgent(request: AgentRequest): Promise<AgentResponse> {
  const response = await fetch('/api/agent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request)
  })

  if (!response.ok) {
    throw new Error(`Agent API error: ${response.status}`)
  }

  return response.json()
}
