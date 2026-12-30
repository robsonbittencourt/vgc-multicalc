# Infrastructure

Terraform for the AWS hosting. Infrastructure changes are applied from a local machine; the GitHub pipeline only deploys site releases and never runs Terraform.

The GitHub pipeline reads the deploy target from repository variables: `AWS_REGION`, `AWS_DEPLOY_ROLE`, `SITE_BUCKET`, `DISTRIBUTION_ID`, `ACTIVE_RELEASE_PARAMETER` and `PASTES_BUCKET`.

| Folder       | Purpose                                                |
| ------------ | ------------------------------------------------------ |
| `bootstrap/` | Remote state storage for the other roots (local state) |
| `email/`     | SES identities used by the feedback form               |
| `site/`      | Production environment                                 |
| `dev/`       | Isolated development environment                       |
| `modules/`   | Shared modules used by `site/` and `dev/`              |

## Prerequisites

- Terraform 1.16.4, AWS CLI v2, Node 24.16.0 and `jq`.
- A valid AWS session for the project account, exported as `AWS_PROFILE`. Check it before long steps with `aws sts get-caller-identity`.

## Starting from a clean checkout

**1. Install dependencies**

```bash
npm ci
npm ci --prefix infra/modules/pastes/lambda
```

The second command is only needed to run the Lambda tests (`npm run test-lambdas`).

**2. Build the generated Lambda files**

They are not committed, and `terraform plan` fails without them:

```bash
npm run og-assets
npm run build-paste-page
```

**3. Create the state storage (once per AWS account)**

```bash
terraform -chdir=infra/bootstrap init
terraform -chdir=infra/bootstrap apply
```

Skip this step if the storage already exists. This root keeps its state locally; if that file is lost, import the existing resources before running `apply`.

**4. Create the email identities (once per AWS account)**

`site/` and `dev/` read the outputs of `email/`, so apply it first. The recipient of the feedback form is a variable, so it never lands in the repository:

```bash
terraform -chdir=infra/email init
TF_VAR_feedback_recipient=<your address> terraform -chdir=infra/email apply
```

SES sends a confirmation link to the recipient; open it. Then apply `infra/cloudflare` to publish the DKIM records and wait until the domain shows `SUCCESS` in `aws sesv2 get-email-identity --email-identity vgcmulticalc.com`. The account stays in the SES sandbox on purpose: it can only send to verified addresses.

**5. Apply the environment**

```bash
terraform -chdir=infra/dev init
terraform -chdir=infra/dev plan
terraform -chdir=infra/dev apply
```

Use `site` instead of `dev` for production.

**6. Deploy the first site release**

The environment serves nothing until a release is deployed:

```bash
npm run build-release
SITE_BUCKET=$(terraform -chdir=infra/dev output -raw site_bucket_name) \
DISTRIBUTION_ID=$(terraform -chdir=infra/dev output -raw distribution_id) \
ACTIVE_RELEASE_PARAMETER=$(terraform -chdir=infra/dev output -raw active_release_parameter_name) \
PASTES_BUCKET=$(terraform -chdir=infra/dev output -raw pastes_bucket_name) \
RELEASES_TO_KEEP=2 \
scripts/aws/deploy-site.sh dev
```

- Build with `npm run build-release`, not `ng build`: it also produces the `404.html` and the `game-data.json` the deploy requires. It embeds the published usage data and, if that fails, builds with the data of the repository. The source files are restored at the end.
- The build downloads the team lists for the prerendered Teams page from the live site and fails when they are missing, so the lists must be published before the build. Set `API_ORIGIN` to read them from another environment.
- The deploy scripts have no default target and stop when a variable is missing. For production, use the outputs of `infra/site` or the repository variables (`gh variable list`).

## Recreating the dev distribution

The dev domain is written by hand in `public_origin` (`dev/main.tf`) and in `proxy.conf.json`. If the dev distribution is recreated:

1. Run `apply`.
2. Read the new domain with `terraform -chdir=infra/dev output -raw distribution_domain_name`.
3. Update both files.
4. Run `apply` again.

## Usage data (meta)

The `generate-meta` Lambda runs every day at 09:00 UTC, but only writes on Tuesdays and Saturdays, and every day in the first 14 days of a regulation. It publishes the usage order, default sets, meta moves and items, and speed statistics of the current regulation to `api/meta/<regulation>.json` in the pastes bucket. It reads the published teams, the [Limitless](https://play.limitlesstcg.com) tournaments (kept in `meta/limitless/`), the official ladder from the [Battle Data API](https://championsbattledata.com) and, once published, the [Showdown stats](https://www.smogon.com/stats) of the regulation. The code is in `modules/pastes/lambda/meta/`.

A result with too few teams, a large drop in teams or a very different top 30 is not published: the run fails, the last version stays, and the refused one goes to `meta/blocked/`. After checking it, publish with `{"force": true}` as the event. Every published version is kept in `meta/history/`. A publication that fails is tried again the next day. Browsers keep the file until the next publication day (`publication.mjs`). `force` also publishes on any other day.

It also sends the daily email: what the team collection found, the problems and, on publication days, what changed in the usage data. The `meta_email` variable of the `pastes` module chooses what is sent: `all` (default), `errors` (only days with a problem) or `off`. In dev the daily runs (`collect_schedule_enabled`, `meta_schedule_enabled`) and the email are off: invoke the Lambdas by hand when needed.

```bash
npm run meta -- dev               # same code, reading the dev bucket; writes only to tmp/meta and meta-report.html
npm run meta -- dev --offline     # reuses what was already downloaded
npm run meta-embed -- [file|URL]  # rewrites the data embedded in the repository; reads the live site by default
```

The site reads `/api/meta/<regulation>.json` when a calc opens. Until it arrives, or if it fails, the site uses the embedded data. Each deploy embeds the data published at that moment. The Cypress tests run on another build, with the data of the repository, so new usage data never breaks the pipeline.

- A new regulation needs its start date and exclusive Pokémon in `modules/pastes/lambda/meta/regulations.mjs`.
- The Pokémon, items, moves and default sets come from the site: each deploy writes them to `meta/game-data.json` in the pastes bucket, and `generate-meta`, `collect-teams` and `team-lists` read them from there. They fail until the first deploy writes the file.

## Team collection

The `collect-teams` Lambda runs every day at 08:30 UTC and adds the new teams to the Teams page. The code is in `modules/pastes/lambda/collect/`. The sources are:

- the VGCPastes sheet of the current regulation, and of the previous one for 30 days;
- the Victory Road pages of the events that ended, found through its season calendar;
- the Victory Road Circuit, until the event enters the season calendar and its page is published;
- MetaVGC, only when Victory Road has no lists a week after the event;
- the Victory Road replica codes;
- the Limitless tournaments with more than 50 players.

Rules:

- **Only what is new.** `collect/state.json` keeps what was already read, and each paste is downloaded once to `collect/pastes/`. A run without news writes no team and no list.
- **One team, one link.** A team found in two sources is matched by event and player, or by event, placement and Pokémon. The version with more detail wins and is written to the paste that is already published.
- Teams sent by visitors and teams hidden by moderation are never changed.
- A team that leaves the VGCPastes sheet is hidden after 14 days, and comes back if it returns to the sheet.
- An event is read until it has no news for 14 days, for at most 45 days.
- A source that fails does not stop the others. Each run downloads at most 300 pastes; the rest waits for the next day.

Manual fixes go in `collect/corrections.mjs`: event names and the handle, replica code or paste of a team (`<event slug>/<division>-<rank>`).

A new regulation needs its start date and sheet in `collect/regulations.mjs`; the email warns when the calendar already has events of a regulation that is not there.

## Teams page lists

`api/teams/index/<regulation>.json` holds every public team and is the only list anything writes to. Each change to it runs the `team-lists` Lambda, which writes the files the page reads:

- `api/teams/index/first/<regulation>.json`: the newest 100 teams plus the filter options and the total, read when the page opens. The Pokémon options include the Mega Evolution of each Mega Stone the teams hold, found in `meta/game-data.json`.
- `api/teams/index/parts/<regulation>/<hash>.json`: the teams of one week in a compact format. The first file lists the parts, and the page reads them only when the visitor searches, filters or goes past the first 100. The name is a hash of the content, so browsers keep each part for a year and download again only the weeks that changed. Parts no longer used are deleted after 7 days.
- `api/teams/index/all/<regulation>.json`: every team in one file, read by older versions of the site and when a part fails.

The format lives in `src/domain/multicalc/community-teams/community-team-list.ts`, shared by the site and the Lambda. After changing it, run `npm run team-list` and `apply`; `npm run check` fails while the Lambda copy is outdated. Raise `TEAM_LIST_VERSION` when an older site could not read the new format.

The Lambda only runs on changes. In a new environment, or after changing the format, run it once for each regulation:

```bash
aws lambda invoke --function-name <prefix>-team-lists --cli-binary-format raw-in-base64-out \
  --payload '{"Records":[{"s3":{"object":{"key":"api/teams/index/m-d.json"}}}]}' /dev/stdout
```

## Rebuilding the paste page Lambda

| When this changes                | Run                                                      |
| -------------------------------- | -------------------------------------------------------- |
| Pokémon, items, moves or sprites | `npm run og-assets`, `npm run build-paste-page`, `apply` |
| Code in `modules/pastes/lambda/` | `npm run build-paste-page`, `apply`                      |

Link previews depend on these files, so rebuild them whenever the app data changes.
