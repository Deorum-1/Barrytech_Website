'use client'

import NextLink from 'next/link'

export default function Link({ to, ...props }) {
  return <NextLink href={to} {...props} />
}
