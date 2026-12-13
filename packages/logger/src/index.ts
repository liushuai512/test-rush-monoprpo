import { formatTime } from '@ls/utils'

export type LogLevel = 'info' | 'warn' | 'error'

export interface Logger {
  info(message: string, ...args: unknown[]): void
  warn(message: string, ...args: unknown[]): void
  error(message: string, ...args: unknown[]): void
}

const LEVEL_PREFIX: Record<LogLevel, string> = {
  info: 'INFO',
  warn: 'WARN',
  error: 'ERROR',
}

export function createLogger(name: string): Logger {
  const log = (level: LogLevel, message: string, args: unknown[]): void => {
    const time = formatTime(Date.now())
    // eslint-disable-next-line no-console
    console.log(`[${time}] [${LEVEL_PREFIX[level]}] [${name}] ${message}`, ...args)
  }

  return {
    info: (message, ...args) => log('info', message, args),
    warn: (message, ...args) => log('warn', message, args),
    error: (message, ...args) => log('error', message, args),
  }
}

export const logger = createLogger('app')
