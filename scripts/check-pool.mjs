const rpcUrl = process.env.SEPOLIA_RPC_URL ?? 'https://ethereum-sepolia-rpc.publicnode.com';
const pool = '0x644Da211BB604B58666b8a9a2419E4F3F2aceC0A';

async function rpc(method, params) {
  const res = await fetch(rpcUrl, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params })
  });
  if (!res.ok) throw new Error(`RPC HTTP ${res.status}`);
  const body = await res.json();
  if (body.error) throw new Error(JSON.stringify(body.error));
  return body.result;
}

const [chainIdHex, balanceHex, blockHex] = await Promise.all([
  rpc('eth_chainId', []),
  rpc('eth_getBalance', [pool, 'latest']),
  rpc('eth_blockNumber', [])
]);
const wei = BigInt(balanceHex);
const eth = Number(wei) / 1e18;
console.log(JSON.stringify({
  network: 'sepolia',
  chainId: Number(BigInt(chainIdHex)),
  blockNumber: Number(BigInt(blockHex)),
  pool,
  balanceWei: wei.toString(),
  balanceEth: eth.toFixed(6),
  rpcUrl
}, null, 2));
