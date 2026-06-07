# GitHub Secrets Setup for Hotfix Automation

This guide walks you through setting up the required GitHub secrets for automated hotfix deployment and notifications.

---

## 🔐 Required Secrets

| Secret Name | Purpose | Where to Get |
|---|---|---|
| `VERCEL_TOKEN` | Deploy to production on Vercel | Vercel account |
| `VERCEL_ORG_ID` | Vercel organization identifier | Vercel account |
| `VERCEL_PROJECT_ID` | Vercel project identifier | Vercel account |
| `SLACK_WEBHOOK_URL` | (Optional) Slack notifications | Slack workspace |

---

## 📋 Step-by-Step Setup

### Part 1: Get Vercel Credentials

#### 1.1 Get VERCEL_TOKEN

1. Go to https://vercel.com/account/tokens
2. Click "Create" → "New Token"
3. Name it: `Github-Hotfix-CI`
4. Select scope: **Full Account Access** (recommended) or **All Deployments**
5. Copy the token (you'll never see it again)
6. Store somewhere safe temporarily

#### 1.2 Get VERCEL_ORG_ID

1. Go to https://vercel.com/account/general
2. Find **Team ID** or **Slug** in the page URL
3. Example: If URL is `https://vercel.com/teams/my-org/...`, then ID is `my-org`
4. Or in settings, look for "Team ID" field

#### 1.3 Get VERCEL_PROJECT_ID

1. Go to https://vercel.com/projects
2. Find your project: `victor-ia-brain-tracker`
3. Click on it
4. Go to Settings → General
5. Find **Project ID** (looks like: `prj_abc123xyz`)
6. Copy it

---

### Part 2: Add Secrets to GitHub

#### 2.1 Navigate to GitHub Secrets

1. Go to: https://github.com/victor-ia/victor-ia-brain-tracker
2. Click **Settings** (tab at top)
3. In left sidebar, click **Secrets and variables** → **Actions**

#### 2.2 Add VERCEL_TOKEN

1. Click **New repository secret**
2. **Name:** `VERCEL_TOKEN`
3. **Value:** (paste your token from 1.1)
4. Click **Add secret**

#### 2.3 Add VERCEL_ORG_ID

1. Click **New repository secret**
2. **Name:** `VERCEL_ORG_ID`
3. **Value:** (paste your org ID from 1.2)
4. Click **Add secret**

#### 2.4 Add VERCEL_PROJECT_ID

1. Click **New repository secret**
2. **Name:** `VERCEL_PROJECT_ID`
3. **Value:** (paste your project ID from 1.3)
4. Click **Add secret**

---

### Part 3: (Optional) Setup Slack Notifications

#### 3.1 Create Slack Webhook

1. Go to your Slack workspace
2. Click **Settings & administration** → **Manage apps**
3. Search for **Incoming Webhooks**
4. Click **Install** or **Add**
5. Choose a channel (e.g., `#deployments`)
6. Copy the **Webhook URL** (looks like: `https://hooks.slack.com/services/TABC/BABC/ZABC`)

#### 3.2 Add Secret to GitHub

1. Go to GitHub repo → Settings → Secrets → Actions
2. Click **New repository secret**
3. **Name:** `SLACK_WEBHOOK_URL`
4. **Value:** (paste your Slack webhook)
5. Click **Add secret**

---

## ✅ Verification

After adding all secrets:

1. Go to GitHub repo → Settings → Secrets → Actions
2. You should see:
   - ✓ `VERCEL_TOKEN` (masked)
   - ✓ `VERCEL_ORG_ID` (masked)
   - ✓ `VERCEL_PROJECT_ID` (masked)
   - ✓ `SLACK_WEBHOOK_URL` (optional)

---

## 🧪 Test the Setup

### Test 1: Run Tests

```bash
cd victor-ia-brain-tracker
npm run audit:ci
```

Should pass without errors.

### Test 2: Create a Test Hotfix

```bash
./scripts/hotfix.sh "test-setup"
```

When prompted to make changes, press CTRL+C to abort (don't actually deploy).

This tests the script without deploying.

### Test 3: Check GitHub Workflow

1. Go to: https://github.com/victor-ia/victor-ia-brain-tracker/actions
2. Look for workflow runs on `hotfix/*` branches
3. Verify tests pass

### Test 4: Check Slack (if configured)

1. Push a test commit to a `hotfix/test` branch
2. Verify Slack message appears in your channel

---

## 🔒 Security Notes

- **Never commit secrets** to git
- **Never share tokens** publicly
- **Rotate tokens** periodically (every 90 days recommended)
- **Use minimal scopes** (only what's needed)
- **Remove old tokens** from Vercel/Slack when creating new ones

---

## 🐛 Troubleshooting

### "Deployment failed: Authentication error"

**Cause:** `VERCEL_TOKEN` is invalid or expired

**Fix:**
1. Delete the secret from GitHub
2. Generate a new token from Vercel
3. Re-add the secret

### "Slack notification not sent"

**Cause:** `SLACK_WEBHOOK_URL` is invalid or missing

**Fix:**
1. Delete the secret
2. Generate a new webhook from Slack
3. Re-add the secret
4. Or run hotfix without Slack: `./scripts/hotfix.sh "fix-name"`

### "Vercel deployment works but workflow shows as failed"

**Cause:** GitHub Actions can't access the deployment status

**Fix:**
1. Verify `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` are correct
2. Check Vercel deployment logs: https://vercel.com/projects
3. Re-run the workflow

---

## 📖 Additional Resources

- [Vercel Tokens](https://vercel.com/docs/rest-api#authentication)
- [GitHub Secrets](https://docs.github.com/en/actions/security-guides/encrypted-secrets)
- [Slack Webhooks](https://api.slack.com/messaging/webhooks)

---

**Last Updated:** 2026-06-07
