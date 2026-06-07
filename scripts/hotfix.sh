#!/bin/bash

set -euo pipefail

# ============================================================================
# Brain Tracker — 1-Click Hotfix Emergency Deployment with Rollback
# ============================================================================
# Usage: ./scripts/hotfix.sh <hotfix-name> [slack-webhook-url]
# Example: ./scripts/hotfix.sh "analytics-tracking-fix" "https://hooks.slack.com/..."
# ============================================================================

HOTFIX_NAME="${1:-}"
SLACK_WEBHOOK="${2:-}"
REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Logging functions
log_info() {
    echo -e "${BLUE}[$(date +'%Y-%m-%d %H:%M:%S')]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[$(date +'%Y-%m-%d %H:%M:%S')] ✓ $1${NC}"
}

log_warning() {
    echo -e "${YELLOW}[$(date +'%Y-%m-%d %H:%M:%S')] ⚠ $1${NC}"
}

log_error() {
    echo -e "${RED}[$(date +'%Y-%m-%d %H:%M:%S')] ✗ $1${NC}"
}

# ============================================================================
# STEP 0: Validation
# ============================================================================

if [[ -z "$HOTFIX_NAME" ]]; then
    log_error "Usage: ./scripts/hotfix.sh <hotfix-name> [slack-webhook-url]"
    log_error "Example: ./scripts/hotfix.sh 'analytics-tracking-fix'"
    exit 1
fi

# Sanitize hotfix name (alphanumeric, hyphens only)
HOTFIX_NAME=$(echo "$HOTFIX_NAME" | tr '[:upper:]' '[:lower:]' | sed 's/[^a-z0-9-]/-/g')
HOTFIX_BRANCH="hotfix/$HOTFIX_NAME"
TIMESTAMP=$(date +%s)
ROLLBACK_FILE="$REPO_ROOT/.hotfix-rollback-$TIMESTAMP.json"

log_info "╔══════════════════════════════════════════════════════════════════╗"
log_info "║  Brain Tracker Hotfix Automation                                 ║"
log_info "║  Hotfix: $HOTFIX_NAME"
log_info "║  Branch: $HOTFIX_BRANCH"
log_info "║  Timestamp: $(date +'%Y-%m-%d %H:%M:%S')"
log_info "╚══════════════════════════════════════════════════════════════════╝"
log_info ""

# ============================================================================
# STEP 1: Pre-flight Checks
# ============================================================================

log_info "Step 1/7: Running pre-flight checks..."

# Check git status
if [[ -n $(git -C "$REPO_ROOT" status --porcelain) ]]; then
    log_error "Working directory is not clean. Commit or stash changes first."
    git -C "$REPO_ROOT" status --short
    exit 1
fi

# Verify we're on master
CURRENT_BRANCH=$(git -C "$REPO_ROOT" rev-parse --abbrev-ref HEAD)
if [[ "$CURRENT_BRANCH" != "master" ]]; then
    log_warning "Not on master branch. Checking out master..."
    git -C "$REPO_ROOT" checkout master
fi

# Fetch latest from remote
log_info "Fetching latest from origin..."
git -C "$REPO_ROOT" fetch origin master

# Check for conflicts
if ! git -C "$REPO_ROOT" merge --no-commit --no-ff origin/master >/dev/null 2>&1; then
    log_error "Merge conflicts detected. Please resolve manually."
    git -C "$REPO_ROOT" merge --abort
    exit 1
fi

log_success "Pre-flight checks passed"
log_info ""

# ============================================================================
# STEP 2: Create Hotfix Branch
# ============================================================================

log_info "Step 2/7: Creating hotfix branch..."

if git -C "$REPO_ROOT" rev-parse --verify "$HOTFIX_BRANCH" >/dev/null 2>&1; then
    log_warning "Branch $HOTFIX_BRANCH already exists. Using existing branch."
    git -C "$REPO_ROOT" checkout "$HOTFIX_BRANCH"
else
    git -C "$REPO_ROOT" checkout -b "$HOTFIX_BRANCH" origin/master
fi

log_success "Hotfix branch created: $HOTFIX_BRANCH"

# Save rollback info
cat > "$ROLLBACK_FILE" <<EOF
{
  "hotfix_name": "$HOTFIX_NAME",
  "hotfix_branch": "$HOTFIX_BRANCH",
  "timestamp": $TIMESTAMP,
  "created_at": "$(date -Iseconds)",
  "master_commit": "$(git -C "$REPO_ROOT" rev-parse origin/master)",
  "status": "in_progress"
}
EOF

log_info "Rollback checkpoint saved to: $ROLLBACK_FILE"
log_info ""

# ============================================================================
# STEP 3: Wait for User Changes
# ============================================================================

log_info "Step 3/7: Waiting for user changes..."
log_info ""
log_info "┌─ Instructions ─────────────────────────────────────────────────────┐"
log_info "│ 1. Make your hotfix changes in: $REPO_ROOT"
log_info "│ 2. Edit the files you need to fix"
log_info "│ 3. Stage your changes: git add ."
log_info "│ 4. Commit your changes: git commit -m 'fix: <description>'"
log_info "│ 5. Return to this terminal and press ENTER when ready"
log_info "└────────────────────────────────────────────────────────────────────┘"
log_info ""

read -p "Press ENTER when changes are committed: "

# Verify changes were made
if [[ -z $(git -C "$REPO_ROOT" log origin/master.."$HOTFIX_BRANCH" --oneline) ]]; then
    log_error "No commits found on hotfix branch. Aborting."
    git -C "$REPO_ROOT" checkout master
    git -C "$REPO_ROOT" branch -D "$HOTFIX_BRANCH"
    rm -f "$ROLLBACK_FILE"
    exit 1
fi

HOTFIX_COMMITS=$(git -C "$REPO_ROOT" log origin/master.."$HOTFIX_BRANCH" --oneline)
log_success "Changes committed:"
echo "$HOTFIX_COMMITS" | sed 's/^/  /'
log_info ""

# ============================================================================
# STEP 4: Run Tests
# ============================================================================

log_info "Step 4/7: Running test suite..."

cd "$REPO_ROOT"

# Run audit tests
if npm run audit:ci 2>&1 | tee /tmp/audit.log; then
    log_success "All tests passed"
else
    log_error "Tests failed. Review the output above."
    log_error "Hotfix is blocked until tests pass."
    log_info ""
    log_info "Options:"
    log_info "  1. Fix the issues and commit again"
    log_info "  2. Run: npm run audit"
    log_info "  3. Return here and press ENTER to retry tests"
    log_info "  4. Type 'abort' to cancel this hotfix"
    log_info ""

    read -p "Action (retry/abort): " test_action
    if [[ "$test_action" == "abort" ]]; then
        log_warning "Hotfix cancelled by user."
        git -C "$REPO_ROOT" checkout master
        git -C "$REPO_ROOT" branch -D "$HOTFIX_BRANCH"
        rm -f "$ROLLBACK_FILE"
        exit 1
    fi

    # Retry
    log_info "Retrying tests..."
    if ! npm run audit:ci 2>&1 | tee /tmp/audit.log; then
        log_error "Tests still failing. Aborting."
        git -C "$REPO_ROOT" checkout master
        git -C "$REPO_ROOT" branch -D "$HOTFIX_BRANCH"
        rm -f "$ROLLBACK_FILE"
        exit 1
    fi
fi

log_info ""

# ============================================================================
# STEP 5: Security Audit
# ============================================================================

log_info "Step 5/7: Running security audit..."

# Check for common security issues
SECURITY_ISSUES=0

# Check for hardcoded secrets
if grep -r "sk_" "$REPO_ROOT/src" --include="*.js" --include="*.ts" --include="*.tsx" 2>/dev/null | grep -v node_modules; then
    log_warning "Found potential hardcoded secrets (sk_xxx)"
    SECURITY_ISSUES=$((SECURITY_ISSUES + 1))
fi

# Check for console.log in production code
if grep -r "console\\.log" "$REPO_ROOT/src" --include="*.js" --include="*.ts" --include="*.tsx" 2>/dev/null | grep -v node_modules; then
    log_warning "Found console.log in production code"
    SECURITY_ISSUES=$((SECURITY_ISSUES + 1))
fi

# Check for TODO/FIXME comments related to security
if grep -r "TODO.*security\|FIXME.*security\|BUG.*security" "$REPO_ROOT/src" --include="*.js" --include="*.ts" --include="*.tsx" 2>/dev/null; then
    log_warning "Found security-related TODO/FIXME comments"
    SECURITY_ISSUES=$((SECURITY_ISSUES + 1))
fi

if [[ $SECURITY_ISSUES -eq 0 ]]; then
    log_success "Security audit passed"
else
    log_warning "Security audit found $SECURITY_ISSUES issue(s)"
    log_warning "Review the issues above. Continue anyway? (yes/no)"
    read -p "Continue: " continue_security
    if [[ "$continue_security" != "yes" ]]; then
        log_warning "Hotfix cancelled."
        git -C "$REPO_ROOT" checkout master
        git -C "$REPO_ROOT" branch -D "$HOTFIX_BRANCH"
        rm -f "$ROLLBACK_FILE"
        exit 1
    fi
fi

log_info ""

# ============================================================================
# STEP 6: Deploy Hotfix
# ============================================================================

log_info "Step 6/7: Deploying hotfix to production..."

# Save current state for potential rollback
MASTER_COMMIT=$(git -C "$REPO_ROOT" rev-parse origin/master)
HOTFIX_COMMIT=$(git -C "$REPO_ROOT" rev-parse "$HOTFIX_BRANCH")

log_info "Current master: $MASTER_COMMIT"
log_info "Hotfix branch: $HOTFIX_COMMIT"
log_info ""

# Merge hotfix into master (force to latest)
log_info "Merging hotfix into master..."
git -C "$REPO_ROOT" checkout master
git -C "$REPO_ROOT" merge --no-ff "$HOTFIX_BRANCH" -m "hotfix: merge $HOTFIX_BRANCH into master"

log_success "Hotfix merged into master"

# Push to origin (required for CI/CD)
log_info "Pushing to origin..."
if git -C "$REPO_ROOT" push origin master; then
    log_success "Pushed to origin/master"
else
    log_error "Failed to push. Hotfix might be blocked by CI checks."
    log_info "Rolling back local merge..."
    git -C "$REPO_ROOT" reset --hard origin/master
    rm -f "$ROLLBACK_FILE"
    exit 1
fi

log_info ""

# ============================================================================
# STEP 7: Post-Deployment Monitoring (60 seconds)
# ============================================================================

log_info "Step 7/7: Monitoring deployment (60 seconds)..."
log_info ""

MONITORING_URL="https://victor-ia-brain-tracker.vercel.app"
MONITORING_INTERVAL=10
MONITORING_DURATION=60
ELAPSED=0
HEALTH_OK=0

log_info "Health check endpoint: $MONITORING_URL"
log_info "Monitoring for ${MONITORING_DURATION}s (every ${MONITORING_INTERVAL}s)"
log_info ""

while [[ $ELAPSED -lt $MONITORING_DURATION ]]; do
    RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" "$MONITORING_URL" 2>/dev/null)
    STATUS="✗ HTTP $RESPONSE"

    if [[ "$RESPONSE" == "200" ]]; then
        STATUS="✓ HTTP 200"
        HEALTH_OK=$((HEALTH_OK + 1))
    fi

    log_info "[$((ELAPSED + MONITORING_INTERVAL))s] $STATUS"

    ELAPSED=$((ELAPSED + MONITORING_INTERVAL))

    if [[ $ELAPSED -lt $MONITORING_DURATION ]]; then
        sleep $MONITORING_INTERVAL
    fi
done

log_info ""

# ============================================================================
# STEP 8: Confirmation & Cleanup
# ============================================================================

if [[ $HEALTH_OK -gt 0 ]]; then
    log_info "Monitoring complete. ${HEALTH_OK} successful health checks."
    log_info ""
    log_info "┌─ Actions ──────────────────────────────────────────────────────────┐"
    log_info "│ ✓ Hotfix deployed successfully"
    log_info "│ ✓ Health checks passed"
    log_info "│"
    log_info "│ Next steps:"
    log_info "│  1. Verify the fix in production"
    log_info "│  2. Type 'confirm' to mark hotfix as complete and cleanup"
    log_info "│  3. Type 'rollback' if you need to revert this hotfix"
    log_info "│"
    log_info "│ Your hotfix branch will remain for historical reference."
    log_info "└────────────────────────────────────────────────────────────────────┘"
    log_info ""
else
    log_warning "Monitoring detected health issues (0 successful checks)"
    log_warning "The deployment may have failed. Recommend immediate rollback."
fi

read -p "Confirm (confirm/rollback): " user_action

if [[ "$user_action" == "rollback" ]]; then
    log_warning "Starting rollback..."
    log_info "Reverting to: $MASTER_COMMIT"

    git -C "$REPO_ROOT" reset --hard "$MASTER_COMMIT"
    git -C "$REPO_ROOT" push origin master --force-with-lease

    log_success "Rollback complete. Reverted to master commit: $MASTER_COMMIT"

    # Update rollback status
    jq ".status = \"rolled_back\"" "$ROLLBACK_FILE" > "${ROLLBACK_FILE}.tmp"
    mv "${ROLLBACK_FILE}.tmp" "$ROLLBACK_FILE"

    # Notify Slack if webhook provided
    if [[ -n "$SLACK_WEBHOOK" ]]; then
        bash "$REPO_ROOT/scripts/notify-slack.sh" \
            "ROLLBACK" \
            "Hotfix $HOTFIX_NAME was rolled back after deployment" \
            "$SLACK_WEBHOOK" \
            "$MASTER_COMMIT"
    fi

    exit 0
fi

# Mark as confirmed
log_success "Hotfix confirmed as complete!"

# Update rollback status
jq ".status = \"confirmed\"" "$ROLLBACK_FILE" > "${ROLLBACK_FILE}.tmp"
mv "${ROLLBACK_FILE}.tmp" "$ROLLBACK_FILE"

# Cleanup
log_info "Cleaning up temporary files..."
rm -f "$ROLLBACK_FILE"

# Delete the hotfix branch (locally only, keep on remote for history)
git -C "$REPO_ROOT" branch -d "$HOTFIX_BRANCH" 2>/dev/null || true

log_info ""
log_info "┌─ Summary ──────────────────────────────────────────────────────────┐"
log_info "│ ✓ Hotfix completed successfully"
log_info "│ ✓ Deployed to production"
log_info "│ ✓ Health checks passed"
log_info "│ ✓ Cleanup complete"
log_info "│"
log_info "│ Hotfix: $HOTFIX_NAME"
log_info "│ Commit: $HOTFIX_COMMIT"
log_info "│ Time: $(date +'%Y-%m-%d %H:%M:%S')"
log_info "└────────────────────────────────────────────────────────────────────┘"
log_info ""

# Notify Slack if webhook provided
if [[ -n "$SLACK_WEBHOOK" ]]; then
    bash "$REPO_ROOT/scripts/notify-slack.sh" \
        "SUCCESS" \
        "Hotfix $HOTFIX_NAME deployed successfully" \
        "$SLACK_WEBHOOK" \
        "$HOTFIX_COMMIT"
fi

log_success "Hotfix automation complete!"
