import { BlockList, isIP } from 'node:net';

// Cloudflare's published edge ranges (https://www.cloudflare.com/ips/, checked 2026-12-02). They change rarely;
// if one is missing the only effect is that a visitor on it is recorded with Cloudflare's address instead of their own.
const CLOUDFLARE_RANGES = [
  '173.245.48.0/20',
  '103.21.244.0/22',
  '103.22.200.0/22',
  '103.31.4.0/22',
  '141.101.64.0/18',
  '108.162.192.0/18',
  '190.93.240.0/20',
  '188.114.96.0/20',
  '197.234.240.0/22',
  '198.41.128.0/17',
  '162.158.0.0/15',
  '104.16.0.0/13',
  '104.24.0.0/14',
  '172.64.0.0/13',
  '131.0.72.0/22',
  '2400:cb00::/32',
  '2606:4700::/32',
  '2803:f800::/32',
  '2405:b500::/32',
  '2405:8100::/32',
  '2a06:98c0::/29',
  '2c0f:f248::/32',
];

const cloudflareEdge = new BlockList();
for (const range of CLOUDFLARE_RANGES) {
  const [network, prefix] = range.split('/');
  cloudflareEdge.addSubnet(network, Number(prefix), network.includes(':') ? 'ipv6' : 'ipv4');
}

/**
 * The visitor's own address, with or without Cloudflare in front of the site.
 *
 * Behind Cloudflare the host sees Cloudflare's edge as the client and the visitor's address arrives in
 * CF-Connecting-IP. That header is believed only when the connection really came from a Cloudflare range: the
 * Netlify origin stays reachable directly, and there anyone can send the header.
 */
export const resolveClientIp = (connectionIp: string, headers: Headers): string => {
  const family = isIP(connectionIp);
  if (!family || !cloudflareEdge.check(connectionIp, family === 6 ? 'ipv6' : 'ipv4')) return connectionIp;
  const forwarded = headers.get('cf-connecting-ip')?.trim() ?? '';
  return isIP(forwarded) ? forwarded : connectionIp;
};
