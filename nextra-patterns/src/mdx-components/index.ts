import { useMDXComponents as getNextraMDXComponents } from 'nextra/mdx-components'

export const useMDXComponents = (components: any) => {
  return {
    ...getNextraMDXComponents(components),
    ...components,
  }
}
