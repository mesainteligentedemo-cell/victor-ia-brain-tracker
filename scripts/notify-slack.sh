#!/bin/bash

set -euo pipefail

# ============================================================================
# Slack Notification Handler for Hotfix Automation
# ============================================================================
# Usage: notify-slack.sh <status> <message> <webhook-url> [commit-sha]
# Example: notify-slack.sh "SUCCESS" "Hotfix deployed" "https://hooks.slack.com/..." "abc123"
# ============================================================================

STATUS="${1:-}"
MESSAGE="${2:-}"
SLACK_WEBHOOK="${3:-}"
COMMIT_SHA="${4:-}"

if [[ -z "$STATUS" ]] || [[ -z "$MESSAGE" ]] || [[ -z "$SLACK_WEBHOOK" ]]; then
    echo "Usage: notify-slack.sh <status> <message> <webhook-url> [commit-sha]"
    exit 1
fi

# Determine color and emoji based on status
case "$STATUS" in
    SUCCESS)
        COLOR="good"
        EMOJI="✅"
        TITLE="Hotfix Deployed"
        ;;
    ROLLBACK)
        COLOR="danger"
        EMOJI="⚠️"
        TITLE="Hotfix Rolled Back"
        ;;
    STARTED)
        COLOR="#0099ff"
        EMOJI="🚀"
        TITLE="Hotfix Started"
        ;;
    FAILED)
        COLOR="danger"
        EMOJI="❌"
        TITLE="Hotfix Failed"
        ;;
    *)
        COLOR="warning"
        EMOJI="⚡"
        TITLE="Hotfix Notification"
        ;;
esac

# Build JSON payload
PAYLOAD=$(cat <<EOF
{
  "username": "Brain Tracker Hotfix Bot",
  "icon_emoji": ":rocket:",
  "attachments": [
    {
      "color": "$COLOR",
      "title": "$EMOJI $TITLE",
      "text": "$MESSAGE",
      "fields": [
        {
          "title": "Status",
          "value": "$STATUS",
          "short": true
        },
        {
          "title": "Time",
          "value": "$(date -Iseconds)",
          "short": true
        }
EOF

if [[ -n "$COMMIT_SHA" ]]; then
    PAYLOAD="$PAYLOAD,{
          \"title\": \"Commit\",
          \"value\": \"\`$COMMIT_SHA\`\",
          \"short\": true
        }"
fi

PAYLOAD="$PAYLOAD
      ],
      \"footer\": \"Brain Tracker Automation\",
      \"footer_icon\": \"https://platform.slack-edge.com/img/default_application_icon.png\"
    }
  ]
}
EOF
)

# Send to Slack
if curl -X POST "$SLACK_WEBHOOK" \
    -H 'Content-type: application/json' \
    --data "$PAYLOAD" >/dev/null 2>&1; then
    echo "✓ Slack notification sent"
else
    echo "⚠ Failed to send Slack notification"
    exit 1
fi
