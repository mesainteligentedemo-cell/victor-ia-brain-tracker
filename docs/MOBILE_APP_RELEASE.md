# Brain Tracker — Mobile App Release Process

Complete guide for releasing iOS and Android versions from beta (TestFlight) to App Store / Play Store.

## Table of Contents
1. Pre-Release Checklist
2. iOS Release (TestFlight → App Store)
3. Android Release (Google Play)
4. Staged Rollout
5. Post-Release Monitoring
6. Troubleshooting

---

## Pre-Release Checklist

### Version Planning
```bash
# Determine version number (semver)
Current version: 1.2.0
Next version: 1.3.0 (new features)
Or: 1.2.1 (bug fixes)
Or: 2.0.0 (major breaking changes)
```

### Code Freeze
```
T-7 days: Create release branch
T-5 days: Feature freeze (no new features)
T-2 days: Bug fix only
T-1 day: Testing only, no code changes
T-0: Release day (no code changes, builds only)
```

### Checklist

- [ ] All tests passing (`npm run test:mobile`)
- [ ] Code coverage > 80% (`npm run test:coverage`)
- [ ] No linting errors (`npm run lint`)
- [ ] No TypeScript errors (`npm run type-check`)
- [ ] All accessibility checks pass (`npm run a11y`)
- [ ] No performance regressions (Lighthouse > 85)
- [ ] App icon & splash screens updated
- [ ] Version number bumped (package.json + app.json)
- [ ] Changelog updated
- [ ] Translations complete (all 5 languages)
- [ ] Beta testing complete (no critical bugs)
- [ ] Automated tests on testflight passed
- [ ] Release notes written
- [ ] Screenshots updated (iOS: 6 sizes, Android: phone + tablet)
- [ ] Compliance review done (GDPR, CCPA, etc.)
- [ ] Security audit passed

---

## iOS Release: TestFlight → App Store

### Step 1: Prepare Build Environment

```bash
cd mobile

# Verify certificates and provisioning profiles
eas credentials

# Output should show:
# iOS → Credentials: ✓ Valid
# Android → Credentials: ✓ Valid
```

### Step 2: Bump Version

```bash
# Edit app.json
{
  "expo": {
    "name": "Brain Tracker",
    "version": "1.3.0",
    "ios": {
      "bundleIdentifier": "com.victoriam.braintracker",
      "buildNumber": "3"  // Increment this for each build
    },
    "android": {
      "versionCode": 3  // Must match iOS buildNumber
    }
  }
}

# Commit changes
git add app.json
git commit -m "chore: Bump version to 1.3.0"
git tag v1.3.0
git push origin v1.3.0
```

### Step 3: Create Production Build

```bash
# Build for App Store submission
eas build --platform ios --auto-submit

# This will:
# 1. Build the app
# 2. Code-sign with production certificate
# 3. Upload to TestFlight automatically
# 4. Wait for Apple processing (5-30 min)

# Monitor progress:
eas build:list --platform ios
```

### Step 4: TestFlight Testing (3-5 days)

**Configuration:**
```bash
# Add testers to TestFlight
eas device:create --platform ios

# Send link to beta testers (Slack + email):
"TestFlight invite: [link]
Version: 1.3.0
Test for: 3-5 days
Report issues: Create GitHub issue + link"

# Expected: 10-20 active testers
```

**Testing Focus:**
- Critical features work (create chat, send message, export)
- No crashes (monitor in Testflight)
- Performance acceptable (app launch < 3s)
- UI looks good on different device sizes
- Offline mode works
- Push notifications work
- Authentication flows work

**Collect Feedback:**
```bash
# Create GitHub issue
Title: TestFlight v1.3.0 Feedback
Body:
- [Device]: iPhone 14 Pro
- [iOS version]: 17.0
- [Issue]: Chat screen black on first load
- [Steps]: 1. Launch app 2. Tap Projects 3. Open chat
- [Expected]: See chat history
- [Actual]: Black screen for 3 seconds

# Priority: High (blocks release)
# Should be fixed before App Store submission
```

**Exit TestFlight:**
```bash
# Once 3-5 days have passed and no critical bugs:
# You're ready for App Store submission
```

### Step 5: App Store Submission

```bash
# Required: TestFlight build passed 48 hours

# Get the build number
eas build:list --platform ios | grep FINISHED | head -1

# Example output: Build #5 (TestFlight, finished)

# Submit to App Store Review
eas submit --platform ios --latest

# This submits the latest TestFlight build for review

# Apple will review within 24-48 hours

# You'll receive email:
# ✓ APPROVED → Move to Step 6
# ✗ REJECTED → Fix issues, resubmit

# If rejected, example reasons:
# - Missing privacy policy link
# - Requires parental consent
# - Camera permissions not explained
# - Crashes on first launch

# Fix and resubmit:
git checkout -b fix/app-store-rejection
# ... make fixes ...
git commit -m "fix: Add privacy policy link for App Store"
git push origin fix/app-store-rejection
# Repeat from Step 3
```

### Step 6: Release to App Store

**Option A: Immediate Release**
```bash
# In App Store Connect dashboard:
# 1. Go to: Build section
# 2. Select build #5
# 3. Click "Release This Version"
# 4. Confirm release

# App appears in App Store within 1-2 hours for all users
```

**Option B: Phased Release (Safer)**
```bash
# Release to 1% of users first, watch for crashes
# Day 1: 1% users
# Day 2: 5% users (if Day 1 is good)
# Day 3: 25% users (if Day 2 is good)
# Day 4: 50% users (if Day 3 is good)
# Day 5: 100% users (if Day 4 is good)

# In App Store Connect:
# 1. Go to: Version Release
# 2. Select "Phased Release"
# 3. Confirm

# Monitor Sentry for increased crash rate
# If crashes spike, pause phased release
# Fix crashes, release new build
```

### Step 7: Post-Release Monitoring (iOS)

```bash
# Monitor for 24 hours
watch -n 10 'npm run mobile:metrics -- platform=ios'

# Metrics to watch:
# - Crash rate: Should be < 0.1%
# - Session length: Should increase (more users)
# - New installs: Should spike (tracking in App Store Connect)
# - Reviews: Monitor star rating (should stay > 4.0)
# - Sentry errors: May increase with more users

# Common issues:
# - Crash on startup (fix + submit hotfix v1.3.1)
# - Login not working (check Firebase config)
# - Push notifications broken (check APNs certificate)

# If critical bug found:
git checkout -b hotfix/ios-crash
git commit -m "fix: Handle null error on chat list screen"
git tag v1.3.1
git push origin v1.3.1
# Follow same process from Step 1-7
```

---

## Android Release: Google Play

### Step 1: Prepare Build Environment

```bash
# Verify Android credentials
eas credentials --platform android

# Should show: ✓ Keystore configured
```

### Step 2: Bump Version (if not already done)

```bash
# Update android.versionCode in app.json
# (should match iOS buildNumber for consistency)

{
  "expo": {
    "android": {
      "versionCode": 3,
      "package": "com.victoriam.braintracker"
    }
  }
}

git add app.json
git commit -m "chore: Bump Android version to 1.3.0"
```

### Step 3: Create Production Build (AAB)

```bash
# Build Android App Bundle (AAB) for Play Store
eas build --platform android --auto-submit

# This:
# 1. Builds AAB (smaller than APK, stores optimize)
# 2. Code-signs with production keystore
# 3. Uploads to Google Play Console
# 4. Processing takes 5-10 min

# Monitor progress:
eas build:list --platform android
```

### Step 4: Google Play Testing (5-7 days)

**Setup Tester Track:**
```bash
# In Google Play Console:
# 1. Go to: Testing → Internal testing
# 2. Click "Create new release"
# 3. Upload AAB from build
# 4. Add release notes:
  "Version 1.3.0 Internal Test
  Testing for: 5-7 days
  Focus: Chat creation, message sending, offline mode
  Report issues: GitHub issues"

# 5. Add testers: team@victor-ia.com (internal)
# 6. Save & review
```

**Testing Same as iOS:**
- Critical features work
- No crashes
- Performance good
- UI responsive
- Offline mode works
- Notifications work

**Collect Feedback:**
Same as iOS — GitHub issues for bugs.

**Exit Testing:**
```bash
# After 5-7 days with no critical bugs:
# Promote from Internal → Closed Beta → Open Beta
```

### Step 5: Staged Rollout (Google Play Only)

```
┌─ Closed Beta (internal team) ─ 5-7 days
├─ Open Beta (willing users) ─ 3-5 days
└─ Production (all users) ─ phased or immediate
```

**Closed Beta → Open Beta**
```bash
# In Google Play Console:
# 1. Create new release for Open Beta track
# 2. Copy notes from internal test
# 3. Add: "Help us test the new features!"
# 4. Set tester limit: 100,000 (unlimited if not set)
# 5. Save & review

# Wait 2-3 hours for approval
# Then available to beta testers
```

**Open Beta → Production**

```bash
# After 3-5 days in open beta:

# In Google Play Console:
# 1. Create new release for Production track
# 2. Copy release notes
# 3. Choose rollout strategy:

# Option A: Immediate
# 100% to all users immediately

# Option B: Staged (Google Play specific)
# Day 1: 5% rollout
# Monitor for 24h
# If no issues:
# Day 2: 10% rollout
# Day 3: 25% rollout
# Day 4: 50% rollout
# Day 5: 100% rollout

# 4. Save & review
# 5. Confirm release
```

### Step 6: Post-Release Monitoring (Android)

Same as iOS — watch metrics for 24 hours.

```bash
npm run mobile:metrics -- platform=android

# Additional Android-specific checks:
# - Different device manufacturers (Samsung, Google, etc.)
# - Different Android versions (11, 12, 13, 14, 15)
# - Performance on low-end devices
# - Battery usage
```

---

## Staged Rollout Best Practices

### Monitoring During Rollout

```bash
# Create custom dashboard
npm run mobile:rollout-dashboard

# Displayed metrics:
# ├─ Users on this version: [%]
# ├─ Crash rate: [%]
# ├─ Session length: [duration]
# ├─ Feature usage: [features]
# └─ Sentry errors: [top 5]
```

### Decision Framework

**Continue to next phase if:**
- Crash rate < 0.1%
- Session length > previous version
- No new critical errors
- User ratings stable (> 4.0)

**Pause rollout if:**
- Crash rate > 0.5%
- Critical feature broken
- Massive user complaints
- Data loss reported

**Roll back if:**
- Crash rate > 2%
- Data loss confirmed
- Feature completely broken
- Security vulnerability found

### Rollback Procedure

```bash
# If you need to roll back to previous version

# iOS (App Store):
# 1. App Store Connect → Version Release
# 2. Click "Stop Phased Release"
# 3. Submit new build (previous version)
# 4. Repeat review process

# Android (Google Play):
# 1. Play Console → Release → Production
# 2. Click "Pause" on phased release
# 3. Upload previous version
# 4. Move to production

# This takes 24-48 hours for review
# Communicate to users: "Temporarily rolling back to fix issue"
```

---

## Release Notes Template

```markdown
# Version 1.3.0 Release Notes

## What's New
- New feature: Export chat to PDF (all plans)
- New feature: Dark mode for OLED devices
- Improvement: Faster app startup (50% faster)
- Improvement: Better offline mode (now syncs when reconnected)

## Bug Fixes
- Fixed: Chat list not updating in real-time
- Fixed: Export failing on some Android devices
- Fixed: Push notifications not delivering reliably
- Fixed: Colorblind mode not persisting after restart

## Performance
- App size: 45 MB (down from 52 MB)
- Startup time: 1.2s (down from 2.4s)
- Memory usage: 180 MB (down from 220 MB)

## Improvements
- Improved search speed (3x faster)
- Improved offline mode reliability
- Improved animations smoothness
- Improved accessibility (WCAG AA)

## Known Issues
- None (all major issues fixed)

## Compatibility
- iOS 14+
- Android 9+

## Questions?
Visit support.victor-ia.com or email support@victor-ia.com
```

---

## Troubleshooting Releases

### iOS Issues

**Issue: Build stuck in "Processing"**
```bash
# Wait up to 30 minutes
# If still stuck:
eas build:cancel --id=build_123

# Retry:
eas build --platform ios
```

**Issue: App Store rejects build**
```
Common reasons:
1. Privacy policy missing → Add to settings
2. Crash on launch → Test on device
3. Requires parental gate → Add age restriction
4. Uses private API → Check for banned APIs

# Fix and resubmit with new build number
```

**Issue: TestFlight build crashes**
```bash
# Get detailed crash logs
eas logs --build-id=build_123

# Look for:
# - Null reference errors
# - Memory errors
# - Firebase initialization failures

# Fix and rebuild
```

### Android Issues

**Issue: Google Play rejects build**
```
Common reasons:
1. Permissions not explained in privacy policy
2. App requests dangerous permissions (camera, etc.)
3. Content rating incomplete
4. Crashes on launch

# Fix in Google Play Console settings
# Then re-upload build
```

**Issue: Play Store build takes too long**
```bash
# Google processes AAB, may take 1 hour
# Check status:
eas build:list --platform android

# If stuck > 2 hours, contact Google Play support
```

---

## Post-Release Checklist

After app is live:

- [ ] Monitor Sentry for crashes (first 24 hours)
- [ ] Check App Store / Play Store reviews
- [ ] Verify analytics tracking (users, sessions, events)
- [ ] Confirm push notifications work
- [ ] Test all features on real devices
- [ ] Monitor social media for user feedback
- [ ] Create bug report template for users
- [ ] Send release announcement (email, Slack, etc.)
- [ ] Update documentation (if features changed)
- [ ] Archive release notes

---

## Commands Quick Reference

```bash
# Build and submit to TestFlight
eas build --platform ios --auto-submit

# Build for Google Play
eas build --platform android --auto-submit

# Monitor builds
eas build:list

# View build logs
eas logs --build-id=build_123

# Submit approved build to stores
eas submit --platform ios --latest
eas submit --platform android --latest

# Check rollout status
npm run mobile:rollout-dashboard

# Roll back to previous version
npm run mobile:rollback --version=1.2.0
```

---

**Last updated:** 2026-06-07  
**Version:** 2.0  
**Owner:** Mobile Team
