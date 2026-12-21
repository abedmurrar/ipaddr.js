'use strict'

// The fork against ipaddr.js 1.9.1 on the same calls: operations per second
// for each, and the ratio. Run with `npm run bench`. CI writes the table to
// the job summary. The calls are the ones proxy-addr makes for each request
// (isValid, parse, the IPv4-mapped check and match) and the parsers.

const fs = require('node:fs')
const { Bench } = require('tinybench')
const fork = require('..')
const reference = require('ipaddr.js-1.9.1')

const subnet = (m) => [m.IPv4.parse('10.0.0.0'), 8]
const cases = {
  'isValid, IPv4': (m) => m.isValid('192.168.1.1'),
  'isValid, IPv6': (m) => m.isValid('2001:db8::1'),
  'parse, IPv4': (m) => m.parse('192.168.1.1').toString(),
  'parse, IPv6': (m) => m.parse('fe80::1%eth0').toString(),
  'parse, IPv4-mapped to IPv4': (m) => m.process('::ffff:10.0.0.1').toString(),
  'match, IPv4 /8': (m) => m.IPv4.parse('10.1.2.3').match(...subnet(m)),
  'parseCIDR, IPv6': (m) => m.parseCIDR('2001:db8::/32').toString(),
  'toRFC5952String': (m) => m.IPv6.parse('2001:db8:0:0:1:0:0:1').toRFC5952String()
}

async function main() {
  for (const fn of Object.values(cases)) {
    if (JSON.stringify(fn(fork)) !== JSON.stringify(fn(reference))) {
      throw new Error('different results')
    }
  }

  const rows = []
  for (const [name, fn] of Object.entries(cases)) {
    const bench = new Bench({ time: Number(process.env.BENCH_TIME_MS) || 500 })
    bench.add('1.9.1', () => fn(reference))
    bench.add('fork', () => fn(fork))
    await bench.run()
    const [ref, fk] = bench.tasks.map((t) => t.result.throughput.mean)
    rows.push('| ' + name + ' | ' + fmt(ref) + ' | ' + fmt(fk) + ' | ' + (fk / ref).toFixed(2) + 'x |')
  }
  const table = ['| call | 1.9.1 (ops/s) | fork (ops/s) | fork / 1.9.1 |', '|---|---:|---:|---:|']
    .concat(rows)
    .join('\n')
  console.log('Node.js ' + process.version + '\n\n' + table)
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      '### Benchmark, Node.js ' + process.version + '\n\n' + table + '\n'
    )
  }
}

function fmt(n) {
  return Math.round(n).toLocaleString('en-US')
}

main()
