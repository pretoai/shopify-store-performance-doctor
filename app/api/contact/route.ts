import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, company, phone, message, stores, budget, plan, source } = body

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      )
    }

    // Save to Supabase
    const { data, error } = await supabase
      .from('contacts')
      .insert({
        name,
        email,
        company: company || null,
        phone: phone || null,
        message,
        stores: stores || null,
        budget: budget || null,
        plan: plan || 'Agency',
        source: source || 'pricing_page',
        status: 'new'
      })
      .select()

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json(
        { error: 'Failed to save contact form' },
        { status: 500 }
      )
    }

    console.log('Contact form saved to Supabase:', data)

    return NextResponse.json({ 
      success: true, 
      message: 'Contact form submitted successfully',
      data: data?.[0]
    })

  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to submit contact form' },
      { status: 500 }
    )
  }
} 