/** Basic EVM address: 0x + 40 hex chars */
const EVM_REGEX = /^0x[a-fA-F0-9]{40}$/;

/** Solana: base58, typically 32-44 chars */
const SOLANA_REGEX = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

export function isValidAddress(address: string, chainType: 'evm' | 'solana'): boolean {
  const trimmed = address.trim();
  if (!trimmed) return false;
  if (chainType === 'solana') return SOLANA_REGEX.test(trimmed);
  return EVM_REGEX.test(trimmed);
}

export function getAddressValidationError(
  address: string,
  chainType: 'evm' | 'solana'
): string | null {
  const t = address.trim();
  if (!t) return 'Введите адрес кошелька';
  if (chainType === 'solana') {
    return SOLANA_REGEX.test(t) ? null : 'Неверный формат адреса Solana (base58, 32–44 символа)';
  }
  return EVM_REGEX.test(t) ? null : 'Неверный формат адреса EVM (0x + 40 hex-символов)';
}
