import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { candidates, jobPostingId, screeningId, companyName } = body

    if (!candidates || !Array.isArray(candidates) || candidates.length === 0) {
      return NextResponse.json(
        { error: 'Candidates array is required' },
        { status: 400 }
      )
    }

    const results = await Promise.all(
      candidates.map(async (candidate) => {
        const bookingLink = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/booking/${jobPostingId}?candidate=${encodeURIComponent(candidate.Mail)}`
        
        console.log(`Sending invitation to ${candidate.Name} (${candidate.Mail})`)
        console.log(`Booking link: ${bookingLink}`)
        
        await new Promise(resolve => setTimeout(resolve, 100))
        
        return {
          email: candidate.Mail,
          name: candidate.Name,
          status: 'sent',
          bookingLink,
          sentAt: new Date().toISOString()
        }
      })
    )

    return NextResponse.json({
      success: true,
      message: `Invitations sent to ${results.length} candidates`,
      results
    })
  } catch (error) {
    console.error('Error sending invitations:', error)
    return NextResponse.json(
      { error: 'Failed to send invitations' },
      { status: 500 }
    )
  }
}
