// The hand-written lib/ipaddr.js.d.ts and the implementation's types must
// describe the same module: each is assignable to the other.
import ipaddr = require('..')
import implementation = require('../src/ipaddr')

const a: Omit<typeof implementation, 'IPv4' | 'IPv6'> = ipaddr
const b: Omit<typeof ipaddr, 'IPv4' | 'IPv6'> = implementation
void [a, b]

// the static methods, both ways
type Statics<T> = { [K in keyof T as K extends 'prototype' ? never : K]: T[K] }
const s1: Statics<typeof implementation.IPv4> = ipaddr.IPv4
const s2: Statics<typeof ipaddr.IPv4> = implementation.IPv4
const s3: Statics<typeof implementation.IPv6> = ipaddr.IPv6
const s4: Statics<typeof ipaddr.IPv6> = implementation.IPv6
void [s1, s2, s3, s4]

// the instances, both ways
const i1: implementation.IPv4 = new ipaddr.IPv4([1, 2, 3, 4])
const i2: ipaddr.IPv4 = new implementation.IPv4([1, 2, 3, 4])
const i3: implementation.IPv6 = new ipaddr.IPv6([0, 0, 0, 0, 0, 0, 0, 1])
const i4: ipaddr.IPv6 = new implementation.IPv6([0, 0, 0, 0, 0, 0, 0, 1], 'eth0')
void [i1, i2, i3, i4]

// what code typed against 1.9.1's declarations writes (proxy-addr among it)
const addr = ipaddr.parse('::ffff:10.0.0.1')
if (addr.kind() === 'ipv6' && (addr as ipaddr.IPv6).isIPv4MappedAddress()) {
  const v4: ipaddr.IPv4 = (addr as ipaddr.IPv6).toIPv4Address()
  const inRange: boolean = v4.match(ipaddr.IPv4.parse('10.0.0.0'), 8)
  const cidr: [ipaddr.IPv4, number] = ipaddr.IPv4.parseCIDR('10.0.0.0/8')
  const both: boolean = v4.match(cidr)
  const prefix: number | null = ipaddr.IPv4.parse('255.255.255.0').prefixLengthFromSubnetMask()
  const range: ipaddr.IPv4Range = v4.range()
  const name: string = ipaddr.subnetMatch(v4, { private: [cidr] }, 'other')
  void [inRange, both, prefix, range, name]
}
const valid: boolean = ipaddr.isValid('1.2.3.4') && ipaddr.IPv6.isValid('::1')

// @ts-expect-error 1.9.1 has no IPv6.subnetMaskFromPrefixLength
ipaddr.IPv6.subnetMaskFromPrefixLength(64)
// @ts-expect-error parse takes a string
ipaddr.parse(1)
void valid
