# Start

How to install, run, and develop Station.

## Install

```
npm install -g @stationprotocol/station    # or: npx @stationprotocol/station <verb>
```

Node 20 or newer. Nothing else.

## A project

```
cd my-repo
station init --plugin project   # writes the Level 2 layout, creating only files that do not exist
                                # now add a LICENSE: init does not choose one, and check fails without it
station add project-plugin      # installs its skills, @work, @site, and neue-asset into .station/modules/
station check                   # green means the repository is in shape
```

The layout includes `public/` and a root `index.html` that opens it. A repository with no site or interface deletes both, and drops `DESIGN` from `standards` in `station.json`. A deployable one adds `deploy/`.

## A machine

```
mkdir -p ~/Station && cd ~/Station
station init                  # the six zones and a machine folder
station add machine-plugin    # @machine, @inbox, @news
station where fonts           # ~/Station/Assets/fonts
station add station-asset     # a color set, placed at Assets/colors/station/
station add inter-asset       # a font, fetched into Assets/fonts/inter/
station status --cron         # a crontab for @machine, @inbox, @news
```

Set `STATION_ROOT` to use a root other than `~/Station/`.

## A team

```
cd shared-repo
station init --scope team
```

Point a machine at it: set `team` in `~/Station/.station/config.json` to the team root's path. Set `publish` in the team's `config.json` to a directory or an https address (plain http works only for this machine, such as `http://localhost`); `station status --publish` writes there. For https, put the key the service gave you in the `STATION_KEY` environment variable; it is never written to a file.

## A workspace without a dotfolder

```
cd /Volumes/shared
station init --workspace --owner "Studio team"
```

This writes `STATION.md` and the six zones for a shared drive or a personal folder. `station check` holds it to the standards its frontmatter lists.

## Modules from elsewhere

```
station add @acme/hello-skill                                   # from the registry npm is set up to use
station add ./hello-skill                                       # from a local path
station add hello-skill --directory https://example.org/index.json
```

Set `directory` in `.station/config.json` to use another index every time. A row's `source` names a repository and a path; the repository is shallow-cloned into `~/.station/cache` (or `STATION_CACHE`) and the directory copied from there.

## Develop

```
git clone https://github.com/stationprotocol/station && cd station
npm test                      # node --test
npm run check                 # station check on this repository
npm run directory             # regenerate directory/index.json after adding a module
```
