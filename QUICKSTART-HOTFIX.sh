#!/bin/bash

# ============================================================================
# Brain Tracker — Hotfix Automation Quick Start
# ============================================================================
# This script guides you through the first-time setup of hotfix automation
# Usage: ./QUICKSTART-HOTFIX.sh
# ============================================================================

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BLUE='\033[0;34m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[✓]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[⚠]${NC} $1"
}

log_error() {
    echo -e "${RED}[✗]${NC} $1"
}

# Welcome
clear
echo ""
echo -e "${BLUE}╔══════════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║${NC}  Brain Tracker — Hotfix Automation Setup"
echo -e "${BLUE}║${NC}  One-click emergency deployment with automatic rollback"
echo -e "${BLUE}╚══════════════════════════════════════════════════════════════════╝${NC}"
echo ""

# ============================================================================
# Step 1: Verify Requirements
# ============================================================================

log_info "Step 1/5: Verifying requirements..."
echo ""

MISSING_REQ=0

# Check git
if command -v git &> /dev/null; then
    log_success "Git installed: $(git --version | cut -d' ' -f3)"
else
    log_error "Git not found. Install from: https://git-scm.com/download"
    MISSING_REQ=1
fi

# Check Node.js
if command -v node &> /dev/null; then
    log_success "Node.js installed: $(node --version)"
else
    log_error "Node.js not found. Install from: https://nodejs.org"
    MISSING_REQ=1
fi

# Check npm
if command -v npm &> /dev/null; then
    log_success "npm installed: $(npm --version)"
else
    log_error "npm not found. Install Node.js which includes npm"
    MISSING_REQ=1
fi

echo ""

if [[ $MISSING_REQ -eq 1 ]]; then
    log_error "Please install missing requirements and try again"
    exit 1
fi

# ============================================================================
# Step 2: Check GitHub CLI (optional but recommended)
# ============================================================================

log_info "Step 2/5: Checking GitHub CLI (optional)..."
echo ""

if command -v gh &> /dev/null; then
    log_success "GitHub CLI installed: $(gh --version | head -1)"

    if gh auth status >/dev/null 2>&1; then
        log_success "Already authenticated with GitHub"
        HAS_GH=1
    else
        log_warning "Not authenticated. Run: gh auth login"
        HAS_GH=0
    fi
else
    log_warning "GitHub CLI not installed (optional)"
    log_info "For automatic branch protection setup, install from: https://cli.github.com"
    HAS_GH=0
fi

echo ""

# ============================================================================
# Step 3: Setup Project Dependencies
# ============================================================================

log_info "Step 3/5: Setting up project dependencies..."
echo ""

if [[ -f "$SCRIPT_DIR/package.json" ]]; then
    log_success "Found package.json"

    if [[ ! -d "$SCRIPT_DIR/node_modules" ]]; then
        log_info "Installing npm dependencies..."
        cd "$SCRIPT_DIR"
        npm ci --quiet 2>/dev/null || npm install --quiet
        log_success "Dependencies installed"
    else
        log_success "Dependencies already installed"
    fi
else
    log_error "package.json not found"
    exit 1
fi

echo ""

# ============================================================================
# Step 4: Verify Hotfix Scripts
# ============================================================================

log_info "Step 4/5: Verifying hotfix scripts..."
echo ""

SCRIPTS_OK=1

# Check hotfix.sh
if [[ -f "$SCRIPT_DIR/scripts/hotfix.sh" ]]; then
    log_success "hotfix.sh found"
    if [[ -x "$SCRIPT_DIR/scripts/hotfix.sh" ]]; then
        log_success "hotfix.sh is executable"
    else
        log_warning "hotfix.sh not executable, fixing..."
        chmod +x "$SCRIPT_DIR/scripts/hotfix.sh"
        log_success "Made hotfix.sh executable"
    fi
else
    log_error "hotfix.sh not found"
    SCRIPTS_OK=0
fi

# Check notify-slack.sh
if [[ -f "$SCRIPT_DIR/scripts/notify-slack.sh" ]]; then
    log_success "notify-slack.sh found"
    if [[ -x "$SCRIPT_DIR/scripts/notify-slack.sh" ]]; then
        log_success "notify-slack.sh is executable"
    else
        chmod +x "$SCRIPT_DIR/scripts/notify-slack.sh"
        log_success "Made notify-slack.sh executable"
    fi
else
    log_warning "notify-slack.sh not found (optional)"
fi

# Check workflow
if [[ -f "$SCRIPT_DIR/.github/workflows/hotfix-auto-test.yml" ]]; then
    log_success "GitHub workflow found: hotfix-auto-test.yml"
else
    log_warning "GitHub workflow not found"
fi

echo ""

if [[ $SCRIPTS_OK -eq 0 ]]; then
    log_error "Some required scripts are missing"
    exit 1
fi

# ============================================================================
# Step 5: GitHub Configuration (Optional)
# ============================================================================

log_info "Step 5/5: GitHub Configuration..."
echo ""

if [[ $HAS_GH -eq 1 ]]; then
    read -p "Would you like to setup GitHub branch protection rules now? (y/N): " setup_rules

    if [[ "$setup_rules" == "y" || "$setup_rules" == "Y" ]]; then
        log_info "Reading repository information from git..."

        REPO_URL=$(git -C "$SCRIPT_DIR" config --get remote.origin.url)

        # Extract owner and repo from URL
        # Handles: https://github.com/owner/repo.git or git@github.com:owner/repo.git
        if [[ $REPO_URL =~ github.com[:/]([^/]+)/(.+?)(.git)?$ ]]; then
            REPO_OWNER="${BASH_REMATCH[1]}"
            REPO_NAME="${BASH_REMATCH[2]%.*}"

            log_success "Detected repository: $REPO_OWNER/$REPO_NAME"

            read -p "Apply branch protection rules? (y/N): " apply_rules

            if [[ "$apply_rules" == "y" || "$apply_rules" == "Y" ]]; then
                log_info "Running setup script..."
                if bash "$SCRIPT_DIR/scripts/setup-branch-protection.sh" "$REPO_OWNER" "$REPO_NAME"; then
                    log_success "Branch protection rules applied"
                else
                    log_error "Failed to apply branch protection rules"
                    log_info "You can run this manually later:"
                    log_info "  ./scripts/setup-branch-protection.sh $REPO_OWNER $REPO_NAME"
                fi
            fi
        else
            log_error "Could not parse repository URL: $REPO_URL"
        fi
    fi
else
    log_warning "GitHub CLI not available"
    log_info "For branch protection setup, install GitHub CLI: https://cli.github.com"
    log_info "Then run: ./scripts/setup-branch-protection.sh <owner> <repo>"
fi

echo ""

# ============================================================================
# Summary
# ============================================================================

clear

echo -e "${GREEN}╔══════════════════════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║${NC}  Setup Complete! ✓"
echo -e "${GREEN}╚══════════════════════════════════════════════════════════════════╝${NC}"
echo ""

echo "📚 Next Steps:"
echo ""
echo "1. Read the documentation:"
echo "   cat $SCRIPT_DIR/HOTFIX_AUTOMATION.md"
echo ""
echo "2. Start your first hotfix (test):"
echo "   $SCRIPT_DIR/scripts/hotfix.sh \"test-hotfix\""
echo "   (abort before confirming if you just want to test)"
echo ""
echo "3. Real hotfix workflow:"
echo "   $SCRIPT_DIR/scripts/hotfix.sh \"your-fix-name\""
echo ""
echo "4. Optional: Add Slack notifications"
echo "   $SCRIPT_DIR/scripts/hotfix.sh \"fix-name\" \"https://hooks.slack.com/...\""
echo ""
echo "📋 File Locations:"
echo "   Hotfix script:     $SCRIPT_DIR/scripts/hotfix.sh"
echo "   Slack notifier:    $SCRIPT_DIR/scripts/notify-slack.sh"
echo "   Setup script:      $SCRIPT_DIR/scripts/setup-branch-protection.sh"
echo "   CI/CD workflow:    $SCRIPT_DIR/.github/workflows/hotfix-auto-test.yml"
echo "   Documentation:     $SCRIPT_DIR/HOTFIX_AUTOMATION.md"
echo ""
echo "🔐 GitHub Secrets to Configure:"
echo "   Settings → Secrets & Variables → Actions"
echo "   Required:"
echo "     - VERCEL_TOKEN"
echo "     - VERCEL_ORG_ID"
echo "     - VERCEL_PROJECT_ID"
echo "   Optional:"
echo "     - SLACK_WEBHOOK_URL"
echo ""
echo "❓ Need help?"
echo "   Read: HOTFIX_AUTOMATION.md (complete guide)"
echo "   Troubleshooting section has solutions for common issues"
echo ""
echo -e "${GREEN}✓ You're all set!${NC}"
echo ""
