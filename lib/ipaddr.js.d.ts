// Hand-written, because tsc emits no declarations for a CommonJS
// `module.exports =` file. test/types.ts checks it against src/ipaddr.ts.
//
// The shape is that of the lib/ipaddr.js.d.ts ipaddr.js 1.9.1 ships, as a
// plain module declaration (1.9.1's is `declare module "ipaddr.js"`), so code
// typed against 1.9.1 compiles unchanged, with two kinds of change to match
// what 1.9.1 does:
//
//   * gone: IPv6.broadcastAddressFromCIDR, IPv6.subnetMaskFromPrefixLength
//     and the instance subnetMatch() of IPv4 and IPv6, which 1.9.1 declares
//     but doesn't have (calling them throws a TypeError);
//   * added: what 1.9.1 has but doesn't declare: IPv4.parser, IPv6.parser,
//     IPv6.isValid, toRFC5952String, toFixedLengthString, SpecialRanges, and
//     the IPv6 constructor's zone id.

export = ipaddr

declare namespace ipaddr {
  type IPv4Range =
    | 'unicast'
    | 'unspecified'
    | 'broadcast'
    | 'multicast'
    | 'linkLocal'
    | 'loopback'
    | 'carrierGradeNat'
    | 'private'
    | 'reserved'
  type IPv6Range =
    | 'unicast'
    | 'unspecified'
    | 'linkLocal'
    | 'multicast'
    | 'loopback'
    | 'uniqueLocal'
    | 'ipv4Mapped'
    | 'rfc6145'
    | 'rfc6052'
    | '6to4'
    | 'teredo'
    | 'reserved'

  interface RangeList<T> {
    [name: string]: [T, number] | [T, number][]
  }

  function isValid(addr: string): boolean
  function fromByteArray(bytes: number[]): IPv4 | IPv6
  function parse(addr: string): IPv4 | IPv6
  function parseCIDR(mask: string): [IPv4 | IPv6, number]
  function process(addr: string): IPv4 | IPv6
  function subnetMatch(addr: IPv4, rangeList: RangeList<IPv4>, defaultName?: string): string
  function subnetMatch(addr: IPv6, rangeList: RangeList<IPv6>, defaultName?: string): string

  class IPv4 {
    static broadcastAddressFromCIDR(addr: string): IPv4
    static isIPv4(addr: string): boolean
    static isValidFourPartDecimal(addr: string): boolean
    static isValid(addr: string): boolean
    static networkAddressFromCIDR(addr: string): IPv4
    static parse(addr: string): IPv4
    static parseCIDR(addr: string): [IPv4, number]
    static parser(addr: string): number[] | null
    static subnetMaskFromPrefixLength(prefix: number): IPv4
    constructor(octets: number[])
    octets: number[]
    SpecialRanges: RangeList<IPv4>

    kind(): 'ipv4'
    match(addr: IPv4, bits: number): boolean
    match(mask: [IPv4, number]): boolean
    prefixLengthFromSubnetMask(): number | null
    range(): IPv4Range
    toByteArray(): number[]
    toIPv4MappedAddress(): IPv6
    toNormalizedString(): string
    toString(): string
  }

  class IPv6 {
    static isIPv6(addr: string): boolean
    static isValid(addr: string): boolean
    static parse(addr: string): IPv6
    static parseCIDR(addr: string): [IPv6, number]
    static parser(addr: string): { parts: number[]; zoneId: string | undefined } | null
    constructor(parts: number[], zoneId?: string)
    parts: number[]
    zoneId?: string
    SpecialRanges: RangeList<IPv6>

    isIPv4MappedAddress(): boolean
    kind(): 'ipv6'
    match(addr: IPv6, bits: number): boolean
    match(mask: [IPv6, number]): boolean
    prefixLengthFromSubnetMask(): number | null
    range(): IPv6Range
    toByteArray(): number[]
    toFixedLengthString(): string
    toIPv4Address(): IPv4
    toNormalizedString(): string
    toRFC5952String(): string
    toString(): string
  }
}
