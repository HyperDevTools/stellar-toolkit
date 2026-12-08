import BigNumber from 'bignumber.js';

const MAX_STROOPS = '9223372036854775807';

/** Convert an unsigned Stellar decimal amount to its exact ledger units. */
export function amountToStroops(amount: string): bigint | undefined {
  if (typeof amount !== 'string') return undefined;
  const stroops = new BigNumber(amount).shiftedBy(7);
  if (!stroops.isInteger() || stroops.isNegative() || stroops.gt(MAX_STROOPS)) return undefined;
  return BigInt(stroops.toFixed());
}
