import { NextRequest, NextResponse } from 'next/server'

const LYZR_API_URL = 'https://agent-prod.studio.lyzr.ai/v3/inference/chat/'

const AGENT_IDS = {
  researcher: '69277637e758b644132e5294',
  strategist: '69277673cebc7452a28fa75e',
  builder: '692776fbcebc7452a28fa75f'
}

function generateSessionId(agentId: string): string {
  return `${agentId}-${Math.random().toString(36).substring(2, 15)}`
}

function parseLyzrResponse(responseText: string, agentType?: string): unknown {
  if (!responseText || typeof responseText !== 'string') {
    return responseText
  }

  let cleaned = responseText
    .replace(/```json\s*/gi, '')
    .replace(/```\s*/g, '')
    .trim()

  try {
    const parsed = JSON.parse(cleaned)
    
    if (agentType === 'builder' && parsed.code && typeof parsed.code === 'string') {
      const unescapedCode = parsed.code
        .replace(/\\n/g, '\n')
        .replace(/\\r/g, '\r')
        .replace(/\\t/g, '\t')
        .replace(/\\"/g, '"')
        .replace(/\\\\/g, '\\')
      return { ...parsed, code: unescapedCode }
    }
    
    return parsed
  } catch {
    const jsonMatch = cleaned.match(/\{[\s\S]*\}|\[[\s\S]*\]/)
    if (jsonMatch) {
      try {
        const parsed = JSON.parse(jsonMatch[0])
        
        if (agentType === 'builder' && parsed.code && typeof parsed.code === 'string') {
          const unescapedCode = parsed.code
            .replace(/\\n/g, '\n')
            .replace(/\\r/g, '\r')
            .replace(/\\t/g, '\t')
            .replace(/\\"/g, '"')
            .replace(/\\\\/g, '\\')
          return { ...parsed, code: unescapedCode }
        }
        
        return parsed
      } catch {
        if (agentType === 'builder') {
          const codeMatch = cleaned.match(/"code"\s*:\s*"([\s\S]*?)(?:"\s*[,}]|"$)/)
          if (codeMatch) {
            const extractedCode = codeMatch[1]
              .replace(/\\n/g, '\n')
              .replace(/\\r/g, '\r')
              .replace(/\\t/g, '\t')
              .replace(/\\"/g, '"')
              .replace(/\\\\/g, '\\')
            return { code: extractedCode }
          }
        }
        return responseText
      }
    }
    return responseText
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { agent_type, message } = body

    const apiKey = process.env.LYZR_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { success: false, error: 'LYZR_API_KEY not configured' },
        { status: 500 }
      )
    }

    const agentId = AGENT_IDS[agent_type as keyof typeof AGENT_IDS]
    if (!agentId) {
      return NextResponse.json(
        { success: false, error: `Invalid agent type: ${agent_type}. Use: researcher, strategist, or builder` },
        { status: 400 }
      )
    }

    const sessionId = generateSessionId(agentId)
    const userId = 'vidur@lyzr.ai'

    console.log(`Calling Lyzr ${agent_type} agent with message:`, message)

    const response = await fetch(LYZR_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey
      },
      body: JSON.stringify({
        user_id: userId,
        agent_id: agentId,
        session_id: sessionId,
        message: typeof message === 'string' ? message : JSON.stringify(message)
      })
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('Lyzr API error:', response.status, errorText)
      return NextResponse.json(
        { success: false, error: `Lyzr API error: ${response.status}` },
        { status: response.status }
      )
    }

    const data = await response.json()
    console.log('Lyzr API raw response:', JSON.stringify(data).substring(0, 500))

    const rawResponse = data.response || data.message || data.result || JSON.stringify(data)
    const parsedResponse = parseLyzrResponse(rawResponse, agent_type)

    return NextResponse.json({
      success: true,
      response: parsedResponse,
      raw_response: rawResponse,
      agent_id: agentId,
      agent_type: agent_type,
      session_id: sessionId,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Agent API error:', error)
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Failed to process agent request' },
      { status: 500 }
    )
  }
}
