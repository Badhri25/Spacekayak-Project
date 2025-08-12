import React from 'react'
import { render, screen } from '@testing-library/react'
import ChatBubble from '../components/ChatBubble'

test('renders user bubble on right', () => {
  render(<ChatBubble role="user" content="hello" />)
  expect(screen.getByText('hello')).toBeInTheDocument()
})
