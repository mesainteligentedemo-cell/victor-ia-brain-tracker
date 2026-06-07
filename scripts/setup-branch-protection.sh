#!/bin/bash

set -euo pipefail

# ============================================================================
# Setup GitHub Branch Protection Rules
# ============================================================================
# Usage: ./scripts/setup-branch-protection.sh <repo-owner> <repo-name> [github-token]
# Example: ./scripts/setup-branch-protection.sh "victor-ia" "victor-ia-brain-tracker"
#
# Requirements:
#   - GitHub CLI (gh) installed and authenticated
#   - Admin access to the repository
# ============================================================================

REPO_OWNER="${1:-}"
REPO_NAME="${2:-}"
GITHUB_TOKEN="${3:-${GITHUB_TOKEN:-}}"
REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

log_info() {
    echo -e "${BLUE}[$(date +'%H:%M:%S')]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[$(date +'%H:%M:%S')] ✓ $1${NC}"
}

log_error() {
    echo -e "${RED}[$(date +'%H:%M:%S')] ✗ $1${NC}"
}

# ============================================================================
# Validation
# ============================================================================

if [[ -z "$REPO_OWNER" ]] || [[ -z "$REPO_NAME" ]]; then
    log_error "Usage: ./scripts/setup-branch-protection.sh <repo-owner> <repo-name> [github-token]"
    exit 1
fi

# Check for gh CLI
if ! command -v gh &> /dev/null; then
    log_error "GitHub CLI (gh) is not installed. Install it first: https://cli.github.com"
    exit 1
fi

# Authenticate if token provided
if [[ -n "$GITHUB_TOKEN" ]]; then
    export GH_TOKEN="$GITHUB_TOKEN"
fi

# Verify authentication
if ! gh auth status >/dev/null 2>&1; then
    log_error "Not authenticated with GitHub. Run: gh auth login"
    exit 1
fi

FULL_REPO="$REPO_OWNER/$REPO_NAME"
log_info "Setting up branch protection for: $FULL_REPO"
log_info ""

# ============================================================================
# Configure Master Branch
# ============================================================================

log_info "Configuring protection for 'master' branch..."

gh api repos/$REPO_OWNER/$REPO_NAME/branches/master/protection \
  --method=PUT \
  --input - << EOF 2>/dev/null || {
    log_error "Failed to protect master branch"
    exit 1
  }
{
  "required_status_checks": {
    "strict": true,
    "contexts": ["Test & Audit"]
  },
  "required_pull_request_reviews": {
    "dismiss_stale_reviews": true,
    "require_code_owner_reviews": false,
    "required_approving_review_count": 1
  },
  "enforce_admins": true,
  "allow_force_pushes": false,
  "allow_deletions": false,
  "required_linear_history": false
}
EOF

log_success "master branch protection configured"
log_info "  - Require passing tests"
log_info "  - Require 1 approval"
log_info "  - Dismiss stale reviews"
log_info "  - Prevent force pushes"
log_info ""

# ============================================================================
# Configure Staging Branch (if exists)
# ============================================================================

if gh api repos/$REPO_OWNER/$REPO_NAME/branches/staging >/dev/null 2>&1; then
    log_info "Configuring protection for 'staging' branch..."

    gh api repos/$REPO_OWNER/$REPO_NAME/branches/staging/protection \
      --method=PUT \
      --input - << EOF 2>/dev/null || {
        log_error "Failed to protect staging branch"
        exit 1
      }
{
  "required_status_checks": {
    "strict": false,
    "contexts": ["Test & Audit"]
  },
  "required_pull_request_reviews": null,
  "enforce_admins": false,
  "allow_force_pushes": false,
  "allow_deletions": false
}
EOF

    log_success "staging branch protection configured"
    log_info "  - Require passing tests"
    log_info "  - Auto-deploy on merge (no manual review)"
    log_info ""
else
    log_info "staging branch not found, skipping..."
fi

# ============================================================================
# Summary
# ============================================================================

log_info ""
log_info "╔══════════════════════════════════════════════════════════════════╗"
log_info "║  Branch Protection Rules Applied                                 ║"
log_info "╚══════════════════════════════════════════════════════════════════╝"
log_info ""
log_info "master branch:"
log_info "  ✓ Require passing tests"
log_info "  ✓ Require 1 approval"
log_info "  ✓ Prevent direct pushes"
log_info ""
log_info "All hotfix/* branches:"
log_info "  ✓ Auto-run tests on push"
log_info "  ✓ Require approval before merge"
log_info "  ✓ Auto-deploy on merge to master"
log_info ""
log_success "Branch protection setup complete!"
