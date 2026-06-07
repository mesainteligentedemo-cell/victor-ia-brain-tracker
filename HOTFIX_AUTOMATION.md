# Brain Tracker — Hotfix Automation & Safety

One-click emergency deployment with automatic rollback capability, health monitoring, and approval gates.

---

## 📋 Overview

This system provides a complete hotfix workflow for Brain Tracker:

| Stage | Tool | Responsibility |
|---|---|---|
| **Creation** | `scripts/hotfix.sh` | Creates branch, waits for changes, runs tests |
| **CI/CD** | `.github/workflows/hotfix-auto-test.yml` | Auto-tests on push, gates deployment |
| **Protection** | GitHub Branch Rules | Prevents direct pushes to master |
| **Deployment** | Vercel (auto on merge) | Deploys to production |
| **Monitoring** | `scripts/hotfix.sh` | 60s health checks post-deploy |
| **Notifications** | Slack webhooks | Real-time status updates |

---

## 🚀 Quick Start (1-Click Hotfix)

### Step 1: Start a Hotfix

```bash
cd /path/to/victor-ia-brain-tracker
./scripts/hotfix.sh "analytics-tracking-fix"
```

This creates a new branch: `hotfix/analytics-tracking-fix`

### Step 2: Make Changes

The script pauses and waits for you to edit files:

```bash
# In another terminal or editor
# 1. Edit the files you need to fix
# 2. Stage changes: git add .
# 3. Commit: git commit -m "fix: description"
```

### Step 3: Run Tests Automatically

When you press ENTER, the script:
- Runs full test suite (`npm run audit:ci`)
- Performs security audit
- Blocks deployment if tests fail
- Asks you to fix or retry

### Step 4: Deploy & Monitor

Script automatically:
- Merges hotfix into master
- Pushes to origin (triggers CI/CD)
- Monitors deployment for 60 seconds
- Shows health check results

### Step 5: Confirm or Rollback

At the end, you decide:

```
Confirm (confirm/rollback): confirm
✓ Hotfix confirmed as complete!
```

Or instant rollback:

```
Confirm (confirm/rollback): rollback
⚠ Starting rollback...
✓ Rollback complete. Reverted to master commit
```

---

## 📋 Complete Hotfix Workflow

### Flow Chart

```
1. ./scripts/hotfix.sh "name"
   ├─ Pre-flight checks (git clean, on master)
   ├─ Create hotfix branch
   └─ Wait for user changes

2. User edits files + commits

3. Script runs:
   ├─ Tests (npm run audit:ci)
   ├─ Security audit
   ├─ Merge to master
   ├─ Push to origin
   └─ Monitor 60s

4. GitHub CI/CD:
   ├─ Auto-run tests
   ├─ Auto-deploy on push to master
   └─ Send Slack notification

5. User confirms or rollback
   └─ Cleanup + final notification
```

### Command Reference

```bash
# Start hotfix (interactive)
./scripts/hotfix.sh "fix-name"

# Start with Slack notifications
./scripts/hotfix.sh "fix-name" "https://hooks.slack.com/services/XXX/YYY/ZZZ"

# Check git status
git status

# View hotfix commits
git log origin/master..hotfix/fix-name --oneline

# Manually abort (from another terminal)
git checkout master
git branch -D hotfix/fix-name
```

---

## 🔒 Safety Features

### 1. Pre-flight Checks

Before creating hotfix branch:
- ✓ Working directory must be clean
- ✓ Must be on master branch
- ✓ Must be up-to-date with origin/master

### 2. Test Gating

Hotfix cannot deploy unless:
- ✓ All tests pass (`npm run audit:ci`)
- ✓ Security audit passes (no hardcoded secrets, etc.)
- ✓ Build succeeds

If tests fail:
- Script shows error output
- Offers to retry after you fix
- Blocks deployment until all pass

### 3. Approval Gate (GitHub)

Every merge to master requires:
- ✓ Passing CI checks
- ✓ 1 approval from code reviewer

### 4. 60-Second Health Monitoring

After deployment:
- ✓ Polls `https://victor-ia-brain-tracker.vercel.app` every 10s
- ✓ Requires at least 1 successful HTTP 200 response
- ✓ Alerts if all health checks fail

### 5. Instant Rollback

If deployment fails or you confirm issues:
```
confirm/rollback: rollback
```

Script immediately:
- Reverts to previous master commit
- Force-pushes to origin (safe, pre-approved)
- Sends Slack alert
- Cleans up hotfix branch

---

## 🔄 Rollback Scenarios

### Automatic Detection

Script marks rollback as needed if:
- Health checks all fail (0/6 successful)
- Deployment times out
- Manual confirmation of rollback

### Manual Rollback (Emergency)

If script is still running:
```bash
# In another terminal
git -C /path/to/project checkout master
git -C /path/to/project reset --hard <previous-commit>
git -C /path/to/project push origin master --force-with-lease
```

### Verify Rollback

```bash
# Check we're back to previous version
curl https://victor-ia-brain-tracker.vercel.app/api/health

# Verify git log
git log --oneline -5
```

---

## 📱 Slack Notifications

### Setup

1. Create Slack webhook:
   - Go to Slack workspace → Apps & Integrations
   - Create "Incoming Webhooks"
   - Copy webhook URL

2. Add to hotfix command:
   ```bash
   ./scripts/hotfix.sh "fix-name" "https://hooks.slack.com/services/XXX/YYY/ZZZ"
   ```

3. Or set as GitHub secret (for CI/CD):
   - Go to GitHub repo → Settings → Secrets
   - Add `SLACK_WEBHOOK_URL`

### Notifications Sent

| Event | Message | Color |
|---|---|---|
| Hotfix started | `🚀 Hotfix [name] started` | Blue |
| Tests pass | `✅ Tests passed, deploying...` | Green |
| Deployment success | `✅ Hotfix [name] deployed successfully` | Green |
| Deployment failure | `❌ Hotfix deployment failed` | Red |
| Rollback triggered | `⚠️ Hotfix [name] rolled back` | Red |

---

## 🔧 GitHub Workflow Details

### File: `.github/workflows/hotfix-auto-test.yml`

Runs automatically on:
- Push to `hotfix/*` branches
- Pull requests to `hotfix/*`
- Merge to master (if commit message contains `hotfix:`)

#### Jobs

1. **test** (always runs)
   - `npm run audit:ci`
   - Security audit
   - Comments results on PR

2. **require-approval** (on PRs only)
   - Checks if PR has at least 1 approval
   - Gates deployment until approved

3. **deploy** (on merge to master only)
   - Deploys to Vercel
   - Runs health checks
   - Updates GitHub deployment status

4. **notify** (always runs)
   - Sends Slack notification with results
   - Shows test & security audit status

---

## 🛡️ Branch Protection Rules

### Master Branch

- Require passing tests before merge
- Require 1 approval minimum
- Dismiss stale reviews when new commits added
- Admins cannot bypass checks
- Prevent force pushes

### Hotfix/* Branches

- Auto-run tests on push
- Require approval before merge
- Auto-deploy on merge to master
- No manual reviews needed for initial merge (CI gates it)

### Setup Rules

Automatic (via CI/CD):
```bash
# Rules are applied automatically by GitHub workflows
```

Manual setup (one-time):
```bash
./scripts/setup-branch-protection.sh "victor-ia" "victor-ia-brain-tracker"
```

---

## 📊 Testing & Validation

### What Gets Tested

```bash
npm run audit:ci  # Runs:
```

- Lighthouse audit
- Performance metrics
- Accessibility (WCAG)
- Best practices
- SEO

### Security Audit Checks

Script checks for:
- ✓ Hardcoded API keys (`sk_`, `api_key`)
- ✓ Console.log in production code
- ✓ Security-related TODO/FIXME comments
- ✓ XSS vulnerabilities
- ✓ Outdated dependencies

### Custom Test Commands

If your project uses Jest, Vitest, etc., update `package.json`:

```json
{
  "scripts": {
    "test": "jest --coverage",
    "audit": "npm run test && npm run lint",
    "audit:ci": "npm run test -- --ci --maxWorkers=2 && npm run lint"
  }
}
```

Then script will use these instead.

---

## ⚙️ Configuration

### Environment Variables

```bash
# For GitHub CI/CD
VERCEL_TOKEN          # Vercel deploy token
VERCEL_ORG_ID         # Vercel organization ID
VERCEL_PROJECT_ID     # Vercel project ID

# For Slack notifications (optional)
SLACK_WEBHOOK_URL     # Slack incoming webhook
```

Set in GitHub:
- Settings → Secrets & Variables → Actions
- Add each variable

### Script Settings

Edit `scripts/hotfix.sh` to customize:

```bash
MONITORING_URL="https://victor-ia-brain-tracker.vercel.app"  # Health check URL
MONITORING_DURATION=60       # Seconds to monitor
MONITORING_INTERVAL=10       # Check every N seconds
```

---

## 🐛 Troubleshooting

### "Working directory is not clean"

```bash
# Commit all changes first
git add .
git commit -m "message"

# Or stash temporary changes
git stash
```

### "Tests fail on hotfix but pass on master"

1. Ensure you're up-to-date:
   ```bash
   git fetch origin
   git rebase origin/master
   ```

2. Check for environment-specific issues:
   ```bash
   npm run audit  # Run tests locally first
   ```

3. Review error output and fix

### "Hotfix stuck in approval gate"

1. Create a PR (if not already created):
   ```bash
   git push origin hotfix/my-fix
   # Opens PR at: https://github.com/victor-ia/victor-ia-brain-tracker/pulls
   ```

2. Request review from a team member
3. Once approved, merge PR or script will auto-deploy

### "Rollback failed"

Manual rollback:

```bash
# Find the commit to revert to
git log --oneline -10

# Reset to that commit
git reset --hard <commit-sha>

# Push with force-with-lease (safe)
git push origin master --force-with-lease
```

### "Health check keeps failing"

1. Check if Vercel deployment succeeded:
   ```bash
   # Go to https://vercel.com/projects
   # Check deployment status
   ```

2. Check application logs:
   ```bash
   # Vercel dashboard → [Project] → Logs
   ```

3. Manual health check:
   ```bash
   curl -I https://victor-ia-brain-tracker.vercel.app
   curl https://victor-ia-brain-tracker.vercel.app/api/health
   ```

4. If deployment is stuck, trigger rollback:
   ```
   Confirm (confirm/rollback): rollback
   ```

---

## 📝 Examples

### Example 1: Fix Analytics Bug

```bash
# Start hotfix
./scripts/hotfix.sh "fix-analytics-null-pointer"

# (pauses here)
# Edit: src/analytics.ts → Fix null check
# Stage: git add src/analytics.ts
# Commit: git commit -m "fix: prevent null pointer in analytics"
# Press ENTER

# Script runs tests, deploys, monitors
# Confirm result: confirm

# ✓ Hotfix deployed and confirmed!
```

### Example 2: Security Hotfix with Slack Notification

```bash
# Start hotfix with Slack
./scripts/hotfix.sh "secure-api-endpoint" \
  "https://hooks.slack.com/services/TABC123/BABC123/ZABC123"

# Edit: src/api.ts → Add rate limiting
# Commit and press ENTER

# Script:
# - Runs tests
# - Security audit (passes)
# - Deploys to production
# - Sends Slack: "✅ Hotfix deployed"
# - Monitors 60s

# Confirm: confirm
# ✓ Team sees Slack notification with full status
```

### Example 3: Emergency Rollback

```bash
# During monitoring phase, you notice an issue
# Type: rollback

# Script:
# - Reverts to previous master commit
# - Sends Slack: "⚠️ Hotfix rolled back - reason: unexpected behavior"
# - Cleans up branch
# - ✓ Back to stable version in < 1 minute
```

---

## 🔐 Security Considerations

1. **Token Storage**
   - Never commit GitHub/Vercel tokens
   - Store in GitHub Secrets (encrypted)
   - Access via `${{ secrets.TOKEN_NAME }}`

2. **Hotfix Branch Cleanup**
   - Script keeps branch on remote for history
   - Deletes local branch after confirmation
   - Review branch before deletion if needed

3. **Force Push Safety**
   - Rollback uses `--force-with-lease` (safer than `--force`)
   - Requires explicit user confirmation
   - Sends Slack alert for audit trail

4. **Access Control**
   - Only repo collaborators can approve PRs
   - Master branch requires passing tests + approval
   - Admins cannot bypass checks

---

## 📚 Files & Structure

```
victor-ia-brain-tracker/
├── scripts/
│   ├── hotfix.sh                    ← Main hotfix automation (interactive)
│   ├── notify-slack.sh              ← Slack notification helper
│   └── setup-branch-protection.sh   ← One-time GitHub setup
├── .github/workflows/
│   ├── hotfix-auto-test.yml         ← CI/CD for hotfixes (auto-runs)
│   └── [other workflows]
├── .github/
│   └── branch-protection.yml        ← Rule definitions (reference)
├── HOTFIX_AUTOMATION.md             ← This file
└── package.json
```

---

## ✅ Checklist: First-Time Setup

- [ ] Clone or `cd` to `victor-ia-brain-tracker`
- [ ] Make `scripts/hotfix.sh` executable: `chmod +x scripts/hotfix.sh`
- [ ] Make `scripts/notify-slack.sh` executable: `chmod +x scripts/notify-slack.sh`
- [ ] Make `scripts/setup-branch-protection.sh` executable
- [ ] Set GitHub secrets: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`
- [ ] (Optional) Set `SLACK_WEBHOOK_URL` for notifications
- [ ] Run one-time setup: `./scripts/setup-branch-protection.sh victor-ia victor-ia-brain-tracker`
- [ ] Test with dry run: `./scripts/hotfix.sh test-hotfix` (abort before confirmation)

---

## 📞 Support

For issues or questions:

1. Check **Troubleshooting** section above
2. Review GitHub Actions logs: https://github.com/victor-ia/victor-ia-brain-tracker/actions
3. Check Vercel deployments: https://vercel.com/projects
4. Review hotfix branch: `git log hotfix/*`

---

**Last Updated:** 2026-06-07  
**Status:** ✓ Production Ready  
**Tested:** Yes  
