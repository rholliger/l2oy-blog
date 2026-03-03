import { PortableText, type PortableTextComponents } from '@portabletext/react'
import styled from 'styled-components'
import { type ReactNode } from 'react'

import HighlightCode from './HighlightCode'
import { urlFor } from '../sanity/utils'
import Image from 'next/image'
import { SanityImageSource } from '@sanity/image-url'
import Link from 'next/link'

type InterfacePositionType = 'left' | 'center' | 'right'

interface StyledBlockImageWrapperProps {
  position: InterfacePositionType
}

interface BlockCodeValue {
  language?: string
  code: string
}

interface BlockImageValue {
  asset: SanityImageSource
  caption?: string
  alt?: string
  position?: InterfacePositionType
}

interface ExternalLinkValue {
  href?: string
}

interface InternalLinkValue {
  slug?: {
    current?: string
  }
}

interface PostContentProps {
  content: any
}

const StyledBlockImageWrapper = styled.div<StyledBlockImageWrapperProps>`
  text-align: ${({ position }) => position};
`

const StyledBlockImageContainer = styled.a`
  display: inline-block;
  position: relative;
  width: 50vw;
`

const StyledBlockImageDescription = styled.div`
  text-align: center;
  font-size: 14px;
`

const StyledBlockQuote = styled.blockquote`
  border-left: 4px solid ${({ theme }) => theme.foreground};
  padding-left: 16px;
`

const StyledExternalLink = styled.a`
  color: ${({ theme }) => theme.foreground};
  text-decoration: underline;
`

const StyledInternalLink = styled(Link)`
  color: ${({ theme }) => theme.foreground};
  text-decoration: underline;
`

const components: PortableTextComponents = {
  types: {
    code: ({ value }: { value: BlockCodeValue }) => (
      <HighlightCode language={value.language ?? 'plaintext'}>
        {value.code}
      </HighlightCode>
    ),
    image: ({ value }: { value: BlockImageValue }) => (
      <StyledBlockImageWrapper position={value.position ?? 'center'}>
        <StyledBlockImageContainer href={urlFor(value.asset).url()}>
          {value.asset && (
            <Image
              src={urlFor(value.asset).fit('max').url()}
              width={0}
              height={0}
              sizes="100vw"
              style={{ width: '100%', height: 'auto' }}
              alt={value.alt ?? ''}
            />
          )}
          <StyledBlockImageDescription>{value.caption}</StyledBlockImageDescription>
        </StyledBlockImageContainer>
      </StyledBlockImageWrapper>
    ),
  },
  block: {
    blockquote: ({ children }) => <StyledBlockQuote>{children}</StyledBlockQuote>,
  },
  marks: {
    link: ({ children, value }: { children?: ReactNode; value?: ExternalLinkValue }) => (
      <StyledExternalLink href={value?.href ?? '#'} target="_blank" rel="noopener noreferrer">
        {children}
      </StyledExternalLink>
    ),
    internalLink: ({
      children,
      value,
    }: {
      children?: ReactNode
      value?: InternalLinkValue
    }) => (
      <StyledInternalLink href={value?.slug?.current ? `/${value.slug.current}` : '/'}>
        {children}
      </StyledInternalLink>
    ),
  },
}

const PostContent = ({ content }: PostContentProps) => (
  <PortableText value={content} components={components} />
)

export default PostContent
