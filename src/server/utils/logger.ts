type LogLevel = 'info' | 'warn' | 'error';

function writeLog(
  level: LogLevel,
  message: string,
  meta?: Record<string, unknown>,
): void {
  const entry = JSON.stringify({
    level,
    timestamp: new Date().toISOString(),
    message,
    ...(meta ? { meta } : {}),
  });

  if (level === 'error') {
    console.error(entry);
    return;
  }
  if (level === 'warn') {
    console.warn(entry);
    return;
  }
  console.info(entry);
}

/**
 * Zero-dependency structured server logger.
 * Never pass PII (name, email, phone, IP) in log metadata.
 */
export const logger = {
  info(metaOrMessage: Record<string, unknown> | string, message?: string): void {
    if (typeof metaOrMessage === 'string') {
      writeLog('info', metaOrMessage);
      return;
    }
    writeLog('info', message ?? 'Info', metaOrMessage);
  },
  warn(metaOrMessage: Record<string, unknown> | string, message?: string): void {
    if (typeof metaOrMessage === 'string') {
      writeLog('warn', metaOrMessage);
      return;
    }
    writeLog('warn', message ?? 'Warning', metaOrMessage);
  },
  error(metaOrMessage: Record<string, unknown> | string, message?: string): void {
    if (typeof metaOrMessage === 'string') {
      writeLog('error', metaOrMessage);
      return;
    }
    writeLog('error', message ?? 'Error', metaOrMessage);
  },
};
