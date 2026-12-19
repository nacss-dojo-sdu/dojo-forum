import nextra from 'nextra'

const withNextra = nextra({
  defaultShowCopyCode: true,
  contentDirBasePath: '/',
  codeHighlight: false,
  search: false,
  mdxOptions: {
    rehypePrettyCodeOptions: {
      transformers: [],
      theme: {
        light: 'github-light',
        dark: 'github-dark'
      },
    },
    recmaPlugins: [],
    rehypePlugins: [],
    remarkPlugins: [],
  },
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
  transpilePackages: ['nextra', 'nextra-theme-docs'],
  turbopack: {
    rules: {},
  },
}

export default withNextra(nextConfig)
