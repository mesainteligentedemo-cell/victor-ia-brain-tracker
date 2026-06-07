# QUICK REFERENCE RELEASE CHECKLIST

## SEMANA 7 — Testing Week (June 7-14)

### Daily Testing (Mon-Fri)
```
MORNING (9am-11am):
☐ Complete user journey (onboarding → insights)
☐ Test all platforms: iOS, Android, Web
☐ Check dark mode, accessibility, notifications
☐ Log all issues found

AFTERNOON (1pm-5pm):
☐ Fix all Critical bugs
☐ Deploy new test builds
☐ Notify testers of updates
☐ Re-test fixed issues

END OF DAY:
☐ Count bugs: Found [_], Fixed [_], Remaining [_]
☐ Status: Ready for release? YES / NO
```

### Checklist by Day

**MONDAY (Testing Setup)**
- [ ] TestFlight build deployed
- [ ] Android internal testing configured
- [ ] Beta testers invited on both platforms
- [ ] Testing matrix created
- [ ] Devices prepared (iPhone, iPad, Android phones)

**TUESDAY-THURSDAY (Daily Cycle)**
Each day, repeat Daily Testing checklist above

**FRIDAY (Final Polish)**
- [ ] Performance optimization (Lighthouse, Profiler)
- [ ] Documentation updated
- [ ] Team incident response drill (1 hour)
- [ ] All sign-offs collected from QA/Dev/Product
- [ ] Release candidate approved

---

## SEMANA 8 — Release Week (June 15-21)

### MONDAY-TUESDAY (Final Testing & Sign-Off)
```
☐ Final test run on both platforms
☐ All Semana 7 bugs verified fixed
☐ QA Lead sign-off: [ ]
☐ Dev Lead sign-off: [ ]
☐ Product Lead sign-off: [ ]
☐ Release Lead sign-off: [ ]
```

### TUESDAY-WEDNESDAY (Build Release 1.0.0)

**iOS Build:**
```bash
# In Xcode:
☐ Set version to 1.0.0, build 1
☐ Product → Archive
☐ Organizer → Distribute App → App Store
☐ Verify .ipa created successfully
```

**Android Build:**
```bash
# In Android Studio:
☐ Set versionCode=1, versionName="1.0.0"
☐ ./gradlew bundleRelease
☐ Verify .aab signed and ready
```

---

### WEDNESDAY (iOS App Store Submission)

**App Store Connect Setup:**
```
☐ App name: "Victor IA Brain Tracker"
☐ Description: [Final copy]
☐ Keywords: mental health, brain dump, mood tracking, sleep, AI
☐ Category: Health & Fitness
☐ Age Rating: 4+
☐ Support URL: [support email]
☐ Privacy Policy URL: [link]
☐ Terms of Service URL: [link]
```

**Store Metadata:**
```
☐ Subtitle: "Your AI-powered mental wellness companion"
☐ Screenshots (5 total, 1170x2532 px each):
   ☐ 1. Onboarding
   ☐ 2. Brain Dump
   ☐ 3. Daily Check-in
   ☐ 4. Analytics Dashboard
   ☐ 5. AI Insights
☐ App Preview Video (30 sec, optional)
☐ Test Account Credentials (email + password)
☐ Access Instructions (how to test features)
```

**Submission:**
```
App Store Connect → My Apps → Brain Tracker → Build
☐ Select build 1.0.0
☐ Review all metadata
☐ Submit for Review
☐ Document submission time: __________
☐ Confirm email received from Apple
```

---

### THURSDAY (Android Google Play Submission)

**Google Play Console Setup:**
```
☐ App Title: "Victor IA Brain Tracker"
☐ Short Description: "Your AI-powered mental health & brain dump app"
☐ Full Description: [Final copy]
☐ Category: Health & Fitness or Productivity
```

**Store Graphics:**
```
☐ Feature Image: 1024x500 px
☐ Icon: 512x512 px
☐ Screenshots (4-8, 1080x1920 px each):
   ☐ 1. Onboarding
   ☐ 2. Brain Dump
   ☐ 3. Daily Check-in
   ☐ 4. Analytics
   ☐ 5. AI Insights
☐ Video Preview (optional)
```

**Content Rating & Settings:**
```
☐ Content Rating Questionnaire complete
☐ Pricing: Free
☐ Minimum API: 23, Target API: 34
☐ Supported countries: [Select regions]
```

**Submission:**
```
Google Play Console → Release Management → Production
☐ Upload .aab build
☐ Fill release notes: "Initial launch v1.0.0"
☐ Review & Roll Out to Production
☐ Document submission time: __________
☐ Status: "Pending release"
```

---

### FRIDAY-SATURDAY (Approval Monitoring)

**Daily Check (Morning & Evening):**

*iOS (App Store Connect):*
```
☐ 9am: Check status (Waiting / In Review / Approved / Rejected)
☐ 5pm: Check status again
☐ Note: Typically 24-48 hours
☐ If rejected: Implement fix & resubmit same day
```

*Android (Google Play):*
```
☐ 9am: Check status (Pending / Approved / Rolled out)
☐ 5pm: Check status again
☐ Note: Typically 2-4 hours
☐ If rejected: Implement fix & resubmit same day
```

**Rejection Response (If needed):**
```
If rejected:
☐ Read rejection reason carefully
☐ Identify root cause (see section 5.2 in full roadmap)
☐ Implement fix (2-4 hours typical)
☐ Test thoroughly (1-2 hours)
☐ Build new version
☐ Resubmit with explanation email
☐ Monitor for approval
```

---

## LAUNCH DAY (Saturday-Sunday, June 20-21)

### SATURDAY (Pre-Launch Prep)
```
☐ Confirm both apps approved and live
☐ Double-check all store listings
☐ Verify support email is working
☐ Prepare press release
☐ Schedule social media posts (6-12 hours before)
☐ Brief team on launch plan
☐ Prepare crash monitoring setup
```

### SUNDAY (Launch Sequence)

**8:00 AM - Team Standup**
```
☐ All systems ready?
☐ Any last-minute issues?
☐ Comms team briefed?
```

**9:00 AM - iOS Release**
```
App Store Connect → Version Release
☐ Click "Manually Release This Version"
☐ Confirm
☐ Expected: Available within 30-60 minutes
```

**9:15 AM - Verification**
```
☐ Search for "Victor IA Brain Tracker" in App Store
☐ Verify app appears (may take 15-30 min)
☐ Test install on device
☐ Verify login works
```

**9:30 AM - Android Live**
```
☐ Confirm Google Play shows "Rolled out"
☐ Search for "Victor IA Brain Tracker" in Play Store
☐ Test install on Android device
☐ Verify login works
```

**10:00 AM - Communications Launch**
```
☐ Send press release (email to media)
☐ Post on Twitter
☐ Post on LinkedIn
☐ Send email to waitlist
```

**11:00 AM - Monitoring Begins**
```
☐ Crash rate monitoring (Firebase Crashlytics)
☐ User signup tracking (GA4)
☐ App Store review monitoring
☐ Google Play review monitoring
☐ Support email monitoring
```

---

## MONITORING DASHBOARD (Launch Day + 48 Hours)

**Check every 15 minutes:**
```
☐ Crash rate: [____]% (target: < 0.05%)
☐ App Store status: Available / Issues
☐ Google Play status: Available / Issues
☐ Support emails received: [__]
```

**Check every 30 minutes:**
```
☐ New signups: [___] users
☐ App Store reviews: [_] new, rating [_] stars
☐ Google Play reviews: [_] new, rating [_] stars
```

**Check every 1 hour:**
```
☐ Critical issues reported: [__]
☐ Features working: Brain dump ✓ Check-in ✓ Analytics ✓ AI ✓
☐ API response time: [___] ms (target: < 500ms)
☐ User retention: [__]% still in app
```

**If Crash Rate > 0.1%:**
```
☐ IMMEDIATE: Page all hands
☐ Identify crash type
☐ Create hotfix (< 2 hours)
☐ Build & submit expedited
☐ Expected approval: < 4 hours
```

**If Data Loss Reported:**
```
☐ IMMEDIATE: Page CTO & Release Lead
☐ Disable affected feature (if possible)
☐ Investigate root cause
☐ Attempt data recovery
☐ Communicate with affected users
```

---

## APPROVAL TIMELINE EXPECTATIONS

### iOS App Store
- **Submission:** Wednesday June 17
- **Review Status:** Waiting for Review (24-48 hours typical)
- **Expected Approval:** Thursday-Friday June 18-19
- **Latest Approval:** Saturday June 20 (expedited if needed)

### Android Google Play
- **Submission:** Thursday June 18
- **Review Status:** Pending (2-4 hours typical)
- **Expected Approval:** Thursday-Friday June 18-19 (same day possible)
- **Latest Approval:** Saturday June 20

**If either app NOT approved by Friday evening:**
- Continue monitoring Saturday
- Prepare contingency communication if needed
- Plan for Monday June 23 launch (worst case)

---

## REJECTION QUICK FIXES

### Common iOS Rejections (30 min - 2 hours fix)
```
❌ Privacy violation → ✓ Add privacy policy link + update description
❌ Incomplete feature → ✓ Hide/remove incomplete features
❌ Design spam → ✓ Update description to highlight unique value
❌ Crash on launch → ✓ Fix crash + extensive TestFlight testing
❌ Beta features → ✓ Disable beta features, update description
```

### Common Android Rejections (30 min - 2 hours fix)
```
❌ Suspicious behavior → ✓ Remove restricted APIs, review permissions
❌ Privacy policy missing → ✓ Add privacy policy link
❌ Content rating issue → ✓ Update content rating questionnaire
❌ App crashes → ✓ Fix crash + internal testing
❌ Broken features → ✓ Fix features + re-test
```

---

## SUCCESS METRICS (First 48 Hours)

| Metric | Target | Status |
|---|---|---|
| Both apps live | YES | ☐ |
| Zero critical crashes | YES | ☐ |
| Crash rate | < 0.05% | ☐ |
| No data loss reports | YES | ☐ |
| First 100 users | YES | ☐ |
| Positive reviews | > 80% | ☐ |
| Support response | < 24 hours | ☐ |

---

## CONTACTS & ESCALATION

**Critical Issue?** Page immediately:
- Dev Lead: [phone]
- Release Lead: [phone]
- CTO: [phone]

**App Store Issues:**
- Contact: Apple App Review Support
- Method: In-app message or email to [Apple contacts]

**Google Play Issues:**
- Contact: Google Play Support
- Method: Google Play Console help ticket

**User Support Issues:**
- Email: [support email]
- Response SLA: 24 hours

---

## Post-Launch (First Week)

**MONDAY (Day 2 After Launch):**
```
☐ Review all 1-star reviews from launch day
☐ Respond to crash reports with empathy + timeline
☐ Check analytics: Retention %, avg session length
☐ Monitor crash rate (should be declining)
☐ Create list of bugs for v1.0.1
```

**TUESDAY-THURSDAY (Days 3-5):**
```
☐ Daily: Check reviews & respond to critical issues
☐ Daily: Monitor crash rate & fix high-impact bugs
☐ Mid-week: Plan v1.0.1 release (3-5 bug fixes)
☐ Thursday: v1.0.1 ready for submission
```

**FRIDAY (Day 6 After Launch):**
```
☐ Submit v1.0.1 to both stores
☐ Expected approval: 24-48 hours
☐ Final weekly metrics review
☐ Document lessons learned
☐ Plan next feature release (v1.1)
```

---

**PRINT THIS & POST IN TEAM SLACK CHANNEL**

Questions? See full roadmap at:
`C:\Users\inbou\victor-ia-brain-tracker\SEMANA_7-8_RELEASE_ROADMAP.md`
