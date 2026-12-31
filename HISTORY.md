# 1.9.2-fork.0 / unreleased

- Fork of ipaddr.js 1.9.1 (whitequark/ipaddr.js, by whitequark and
  contributors) at abedmurrar/ipaddr.js, with the same results, the same
  errors and the same reads
- Strict TypeScript in `src/ipaddr.ts`, compiled by tsc to CommonJS
  `lib/ipaddr.js` (`module.exports` is the `ipaddr` object, as in 1.9.1,
  with no `__esModule` marker), in place of the CoffeeScript source and its
  compiled output. Methods are still added by assignment, so they stay
  enumerable and unnamed, in 1.9.1's order
- Strict mode, where 1.9.1 is sloppy; see the README for the three ways that
  shows, all on misuse or function internals
- A hand-written `lib/ipaddr.js.d.ts`: 1.9.1's, without the four functions
  it declares but doesn't have, and with what it has but doesn't declare
- `IPv6.parser`'s `if (addr.parts)`, which can't be false (it is there
  for the read that throws on null, which is kept), is a plain read
- Requires Node.js 22 or newer. No browser build (`ipaddr.min.js`) or bower
  file
- Tests: 1.9.1's nodeunit suite, compiled once from CoffeeScript and run on
  `node:test`, plus a property test against ipaddr.js 1.9.1
- CI: Node.js 22, 24 and 26 on Linux and Windows, 100% coverage, lint,
  types, and a tinybench benchmark against 1.9.1
- Tooling: Biome, TypeScript 7; CoffeeScript, Cake, nodeunit, uglify-js and
  Travis are gone
- Fix: the dotted part of a transitional IPv6 address is plain decimal, as
  for `inet_pton(AF_INET6)`: `::ffff:0x7f.0.0.1` and `::ffff:0177.0.0.1`
  are not valid, where 1.9.1 read them as `::ffff:127.0.0.1` and
  `::ffff:177.0.0.1` (upstream's unreleased commit 97f20854 on its 2.x
  line, by Parikshit Pawde, with its tests). An IPv4 address made from
  string octets such as `'0x10'` then throws a TypeError from
  `toIPv4MappedAddress()`
- Fix: it loads once `Object.prototype` is frozen, as 1.9.1 does. The two
  `toString` methods are defined, as assigning one throws then in strict mode

1.9.1 and earlier: see https://github.com/whitequark/ipaddr.js/releases
