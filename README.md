# Release operators

Project release operators.

## Usage

```shell
npm i -D release-ops
```

register scripts in package.json:

```json
{
  "scripts": {
    "publish:beta": "release-ops beta",
    "publish:patch": "release-ops"
  }
}
```

### Release

Release next version.

> WorkFlow: update version => build => generate changelog => generate tag => publish npm => push git

```shell
# beta
release-ops beta
# 1.0.0 => 1.0.1-beta.0

# patch
release-ops patch
# 1.0.0 => 1.0.1

# custom
release-ops 1.0.1-beta.0
# 1.0.0 => 1.0.1-beta.0

# custom prerelease-id
release-ops prerelease -p custom
# 1.0.0 => 1.0.1-custom.0

# skip confirmation prompts (for agents / CI)
release-ops patch --yes
```

All commands (`release-ops`, `tag`, `version`, `changelog`) accept `-y` / `--yes` to skip interactive confirmation prompts.

### Tag

Make tag.

> WorkFlow: update version => build => generate changelog => generate tag

```shell
# beta
release-ops tag beta

# patch
release-ops tag patch

# non-interactive
release-ops tag patch --yes
```

### Version

Update version.

```shell
# beta
release-ops version beta

# patch
release-ops version patch

# non-interactive
release-ops version patch --yes
```

### Changelog

Update changelog.

```shell
release-ops changelog
release-ops changelog --yes
```

## API

- `release(type?, { preId?, push?, publish?, yes? })`
- `makeTag(type?, preIdOrOptions?)`
- `updateVersion(type?, preIdOrOptions?)`
- `updateChangeLog({ yes? })`