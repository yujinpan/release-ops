#!/usr/bin/env node

import yargs from 'yargs';

import {
  release,
  updateChangeLog,
  updateVersion,
  makeTag,
} from '../lib/index.js';

const types = 'beta/rc/alpha/patch/minor/major/prerelease...';

const yesOption = {
  alias: 'yes',
  boolean: true,
  default: false,
  describe: 'skip confirmation prompts',
};

yargs(process.argv.slice(2))
  .scriptName('release-ops')
  .usage('$0 <command> [args]')
  .command(
    '$0',
    `release ${types}`,
    {
      p: { alias: 'preid', string: true },
      push: { boolean: true, default: true },
      publish: { boolean: true, default: true },
      y: yesOption,
    },
    (args) => {
      release(args._[0], { ...args, preId: args.p, yes: args.yes });
    },
  )
  .command('tag', `make tag with type: ${types}`, (args) =>
    args.command(
      '$0',
      '',
      { p: { alias: 'preid', string: true }, y: yesOption },
      (args) => {
        makeTag(args._[1], { preId: args.p, yes: args.yes });
      },
    ),
  )
  .command('version', `update version with type: ${types}`, (args) =>
    args.command(
      '$0',
      '',
      { p: { alias: 'preid', string: true }, y: yesOption },
      (args) => {
        updateVersion(args._[1], { preId: args.p, yes: args.yes });
      },
    ),
  )
  .command('changelog', 'update changelog', { y: yesOption }, (args) => {
    updateChangeLog({ yes: args.yes });
  })
  .alias('v', 'version')
  .alias('h', 'help')
  .parse();
