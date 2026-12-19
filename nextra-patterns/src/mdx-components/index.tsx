import type { MDXComponents } from 'nextra/mdx-components'
import { useMDXComponents as getNextraMDXComponents } from 'nextra/mdx-components'
import { cn } from '../lib/utils'

interface BadgeProps {
  label: string;
  variant: 'default' | 'belt' | 'division' | 'achievement';
  color?: string;
}

export function Badge({ label, variant, color }: BadgeProps) {
  const base = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium';
  const variants = {
    default: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200',
    belt: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    division: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
    achievement: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  };
  return <span className={cn(base, variants[variant], color && `bg-[${color}]`)}>{label}</span>;
}

interface CardProps {
  title: string;
  description: string;
  href?: string;
  children?: React.ReactNode;
}

export function Card({ title, description, href, children }: CardProps) {
  return (
    <article className="group relative p-6 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-accent transition-colors">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-accent transition-colors">
        {href ? <a href={href}>{title}</a> : title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{description}</p>
      {children}
    </article>
  );
}

const BELTS = ['white', 'blue', 'purple', 'brown', 'black'] as const;

export function BeltProgress({ current }: { current: typeof BELTS[number] }) {
  const index = BELTS.indexOf(current);
  return (
    <div className="flex items-center gap-2">
      {BELTS.map((belt, i) => (
        <span
          key={belt}
          className={cn(
            'px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wide',
            i <= index
              ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white'
              : 'bg-gray-200 text-gray-500 dark:bg-gray-700 dark:text-gray-400'
          )}
        >
          {belt}
        </span>
      ))}
    </div>
  );
}

const DIVISIONS = [
  'Shugyō',
  'Kanshu',
  'Shihan',
  'Soke',
  'Hanshi',
  'Kyoshi',
  'Renshi',
  'Kodansha',
] as const;

export function DivisionBadge({ division }: { division: typeof DIVISIONS[number] }) {
  const colors = {
    Shugyō: 'from-gray-500 to-gray-700',
    Kanshu: 'from-blue-500 to-blue-700',
    Shihan: 'from-purple-500 to-purple-700',
    Soke: 'from-red-500 to-red-700',
    Hanshi: 'from-orange-500 to-orange-700',
    Kyoshi: 'from-green-500 to-green-700',
    Renshi: 'from-teal-500 to-teal-700',
    Kodansha: 'from-yellow-500 to-yellow-700',
  };
  return (
    <span className={cn(
      'px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r',
      colors[division]
    )}>
      {division}
    </span>
  );
}

export const useMDXComponents = (components: MDXComponents): MDXComponents => {
  return {
    ...getNextraMDXComponents(components),
    ...components,
    Badge,
    Card,
    BeltProgress,
    DivisionBadge,
  }
}
