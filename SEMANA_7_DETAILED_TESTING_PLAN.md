# SEMANA 7 — DETAILED TESTING PLAN

**Duration:** June 7-14, 2026 (6 business days)  
**Objective:** Zero critical bugs, ready for App Store/Play Store submission  
**Testing Hours:** 9am-5pm (8 hours daily)  
**Team:** QA Lead + Dev Team + Internal Testers (10+ people)

---

## DAILY TESTING STRUCTURE

### Morning Session (9am-11am) — Test Execution
- Complete user journey testing
- Platform coverage: iOS (iPhone + iPad), Android (phone + tablet), Web
- Log all issues found
- Test on real devices + emulators

### Noon (11am-12pm) — Bug Triage & Prioritization
- Categorize bugs by severity (Critical / High / Medium / Low)
- Estimate fix time for each
- Assign to dev for fixing

### Afternoon Session (1pm-5pm) — Fixes & Verification
- Dev team fixes Critical bugs
- QA verifies fixes in new TestFlight/internal builds
- Deploy updated builds to testers
- Re-test fixed functionality
- Document what was fixed

### End of Day (5pm-6pm) — Status & Planning
- Daily standup: bugs found [X], fixed [Y], remaining [Z]
- Status: "On track for release?" YES / PAUSE
- If PAUSE: extend testing, fix remaining issues, resume

---

## DAILY TEST MATRIX

### Device Coverage (Minimum)

| Platform | Device | OS Version | User Type | Daily? |
|---|---|---|---|---|
| iOS | iPhone 14 | iOS 16 | QA | YES |
| iOS | iPhone 15 Pro | iOS 17 | Tester 1 | YES |
| iOS | iPad Mini | iPadOS 17 | Tester 2 | Wed-Fri |
| Android | Pixel 7 | Android 13 | QA | YES |
| Android | Pixel 8 | Android 14 | Tester 3 | YES |
| Android | Samsung S23 | Android 14 | Tester 4 | Wed-Fri |
| Web | Chrome | v125+ | QA | YES |
| Web | Safari | v17+ | QA | YES |

### Testing Shifts

**Shift 1 (9am-12pm):** QA Lead, Tester 1, Tester 3  
**Shift 2 (1pm-5pm):** QA Lead, Tester 2, Dev (fixes), Tester 4

---

## DETAILED TEST SCENARIOS

### 1. AUTHENTICATION & SECURITY (Daily)

#### Scenario 1.1: Sign Up Flow
**Duration:** 5 minutes per run

```
Test Case: New user sign-up
✓ Open app → See "Create Account" button
✓ Tap "Create Account"
✓ Enter email: testuser@example.com
✓ Enter password: TestPass123!
✓ Confirm password: TestPass123!
✓ Accept Terms & Privacy
✓ Tap "Sign Up"
✓ Verify: No errors, onboarding appears
✓ Verify: User account created in Firebase
✓ Verify: Email confirmation (if required)
✓ Verify: Can log out & log back in
```

**Platforms:** iOS (iPhone), Android (Pixel 8), Web (Chrome)  
**Expected:** Signup succeeds < 2 seconds  
**Pass:** All platforms, no crashes

#### Scenario 1.2: Login Flow
**Duration:** 3 minutes per run

```
Test Case: Existing user login
✓ Open app → See login screen
✓ Enter email: testuser@example.com
✓ Enter password: TestPass123!
✓ Tap "Login"
✓ Verify: No errors, dashboard loads
✓ Verify: User data restored (brain dumps, check-ins)
✓ Verify: Session token obtained from Firebase
```

**Platforms:** iOS, Android, Web  
**Expected:** Login succeeds < 1.5 seconds  
**Pass:** All platforms, data intact

#### Scenario 1.3: Invalid Credentials
**Duration:** 2 minutes per run

```
Test Case: Wrong password
✓ Enter correct email, WRONG password
✓ Tap "Login"
✓ Verify: Error message appears: "Invalid email or password"
✓ Verify: Account NOT logged in
✓ Verify: No crash

Test Case: Email doesn't exist
✓ Enter non-existent email: fake@example.com
✓ Tap "Login"
✓ Verify: Error message appears
✓ Verify: No crash
```

**Expected:** Clear error message, no app crash  
**Pass:** Error handling works correctly

#### Scenario 1.4: Session Expiry
**Duration:** 5 minutes per run

```
Test Case: Token expiry handling
✓ Log in successfully
✓ Wait 2 minutes (or test with expired token)
✓ Try to access protected feature (e.g., brain dump)
✓ Verify: App detects expired token
✓ Verify: User prompted to log in again
✓ Verify: Can re-authenticate without data loss
✓ Verify: No crash
```

**Expected:** Graceful re-auth prompt, no data loss  
**Pass:** Token refresh works

#### Scenario 1.5: Network Interruption During Auth
**Duration:** 5 minutes per run

```
Test Case: Disconnect network during login
✓ Start login flow
✓ Toggle airplane mode or disable WiFi during request
✓ Verify: Clear error message ("Network error, retry?")
✓ Verify: Can retry after reconnecting
✓ Verify: No crash
✓ Verify: No partial login state
```

**Expected:** Graceful error handling, successful retry  
**Pass:** Network errors handled correctly

---

### 2. DATA SYNC & PERSISTENCE (Daily)

#### Scenario 2.1: Create Brain Dump (Offline → Online)
**Duration:** 10 minutes per run

```
Test Case: Offline brain dump capture
✓ Open app on iOS
✓ Disable WiFi + mobile data (Airplane Mode)
✓ Navigate to "Brain Dump" screen
✓ Write text: "Test thought for offline"
✓ Tap "Save"
✓ Verify: Saves locally (no error)
✓ Verify: Entry appears in list
✓ Enable WiFi/mobile data
✓ Verify: Entry syncs to Firebase (watch Firestore)
✓ Log out & log in on DIFFERENT device
✓ Verify: Entry appears on new device
✓ Verify: Timestamp correct (created time, not sync time)

Status: ✓ Pass / ❌ Fail (note issue)
```

**Devices:** iOS (iPhone), Android (Pixel 8)  
**Expected:** Offline save + sync on reconnect  
**Pass:** Both devices see same data

#### Scenario 2.2: Daily Check-in Sync
**Duration:** 8 minutes per run

```
Test Case: Mood tracking data persistence
✓ Create check-in: mood=8, sleep=7h, energy=medium
✓ Verify: Saved locally
✓ Close app completely (swipe out of recent apps)
✓ Reopen app
✓ Navigate to check-in history
✓ Verify: Today's check-in visible with same values
✓ Verify: No data corruption (values exactly as entered)
✓ Log into web version
✓ Verify: Check-in appears on web
✓ Verify: Values match exactly
```

**Expected:** Data persists & syncs accurately  
**Pass:** Cross-device sync working

#### Scenario 2.3: Rapid Create-Delete Sync
**Duration:** 10 minutes per run

```
Test Case: Multiple entries rapid sync
✓ Create 5 brain dumps in quick succession (< 30 sec)
✓ All show locally immediately
✓ Verify: No "save in progress" indefinite state
✓ Check Firebase: All 5 entries synced
✓ Delete entry 3
✓ Verify: Deletion syncs to Firebase
✓ Check on different device: Entry 3 deleted there too
✓ Verify: No orphaned entries or sync conflicts
```

**Expected:** All entries sync correctly, deletions propagate  
**Pass:** Multi-entry sync stable

#### Scenario 2.4: Large Data Set Performance
**Duration:** 15 minutes per run

```
Test Case: Load app with 100+ entries
Preparation:
✓ In Firebase, create 100 brain dumps + 50 check-ins
✓ Assign all to test user account

Test:
✓ Log in with this account
✓ Open "Brain Dumps" list
✓ Verify: List loads in < 3 seconds
✓ Verify: Scrolling smooth (60 FPS)
✓ Scroll to bottom (100+ entries)
✓ Verify: No lag, no crashes
✓ Tap on entry #50 (middle)
✓ Verify: Opens correctly with all data
✓ Delete 10 entries
✓ Verify: List updates smoothly
```

**Expected:** Large data set handled efficiently  
**Pass:** Scrolling smooth, no crashes

---

### 3. ANALYTICS & AI PREDICTIONS (Wednesday-Thursday)

#### Scenario 3.1: Mood Trends Calculation
**Duration:** 15 minutes per run

```
Setup:
✓ Create 7 consecutive daily check-ins with specific mood values:
  Day 1: mood=5, Day 2: mood=6, Day 3: mood=7
  Day 4: mood=8, Day 5: mood=7, Day 6: mood=6, Day 7: mood=8
✓ All on test user account

Test:
✓ Open "Analytics" screen
✓ Verify: Mood chart displays
✓ Verify: 7 points plotted correctly
✓ Verify: Chart shows upward trend (avg increasing)
✓ Verify: Y-axis scale 1-10 (or 0-10)
✓ Verify: X-axis shows dates
✓ Verify: Average mood calculation correct:
  Average = (5+6+7+8+7+6+8)/7 = 6.71 ✓
✓ Verify: Trend arrow/indicator shows "improving"
```

**Expected:** Accurate calculations, clear visualization  
**Pass:** Mood trends match expected values

#### Scenario 3.2: Sleep Pattern Analysis
**Duration:** 10 minutes per run

```
Setup:
✓ Create 7 daily check-ins with sleep hours:
  Mon-Sun: 7.5, 6, 5.5, 8, 7, 6, 8 hours

Test:
✓ Open Analytics → Sleep tab
✓ Verify: Chart displays (line or bar)
✓ Verify: All 7 values plotted
✓ Verify: Average sleep calculated: (7.5+6+5.5+8+7+6+8)/7 = 6.93 ✓
✓ Verify: Recommendation appears (e.g., "Aim for 7-8 hours")
✓ Verify: No NaN or null values displayed
```

**Expected:** Sleep data accurate, recommendations relevant  
**Pass:** Calculations correct

#### Scenario 3.3: AI Insights Generation
**Duration:** 5 minutes per run

```
Setup:
✓ User has 7+ daily entries (mood, sleep, thoughts)
✓ Some entries include text (brain dumps)

Test:
✓ Open "AI Insights" screen
✓ Verify: Insight text generates (loading spinner → text)
✓ Verify: Insight is personalized (references user's actual data)
  Example: "Your mood has been trending upward this week..."
✓ Verify: Insight is actionable (suggests something)
✓ Verify: No placeholder text ("Insight loading...") left
✓ Verify: Insight generates within 5 seconds
✓ Verify: No errors or truncated text
```

**Expected:** AI insights generate correctly, personalized  
**Pass:** Insights helpful and accurate

#### Scenario 3.4: Charts Rendering
**Duration:** 10 minutes per run

```
Test: Visual rendering of all charts
✓ Mood chart renders with correct colors (dark mode + light)
✓ Sleep chart renders correctly
✓ Energy pattern visible
✓ All axes labeled (time, value)
✓ All data points visible (no cutoff)
✓ Legend visible (if applicable)
✓ On tablet (iPad): Chart scales to screen width
✓ On mobile: Chart scrollable if needed
✓ No overlapping text
✓ Accessibility: Screen reader can read values
```

**Devices:** iPhone, iPad, Android  
**Expected:** Charts clear, readable, responsive  
**Pass:** All devices display correctly

---

### 4. PUSH NOTIFICATIONS (Thursday-Friday)

#### Scenario 4.1: Check-in Reminder Notification
**Duration:** 15 minutes per run

```
Setup:
✓ Enable push notifications in app settings
✓ Set reminder time: Tomorrow 10:00 AM
✓ Close app completely
✓ Ensure device time = 9:59 AM next day

Test:
✓ At 10:00 AM, verify notification appears:
  "Time for your daily check-in"
✓ Verify: Notification title & body display correctly
✓ Verify: Sound plays (or vibrate if muted)
✓ Tap notification
✓ Verify: App opens to check-in screen
✓ Verify: User can complete check-in
✓ Verify: No duplicate notifications

Status: ✓ Pass / ❌ Fail
Time received: 10:00:XX AM
```

**Platforms:** iOS (push via APNs), Android (Firebase Cloud Messaging)  
**Expected:** Notification exactly on schedule  
**Pass:** Notification received, app opens correct screen

#### Scenario 4.2: Notification Permissions
**Duration:** 5 minutes per run

```
Test: Fresh install notification flow
✓ Uninstall app
✓ Reinstall from TestFlight / internal testing
✓ Complete onboarding
✓ Reach settings screen
✓ Verify: "Enable Notifications" prompt appears
✓ Tap "Allow"
✓ Verify: iOS/Android system permission popup
✓ Grant permission
✓ Verify: Setting toggles ON
✓ Disable then re-enable notification permission
✓ Verify: Works correctly

Test: Disable Notifications
✓ Toggle notifications OFF in app
✓ Verify: Firebase token unsubscribed
✓ Wait 10+ minutes, no notifications should arrive
✓ Re-enable notifications
✓ Verify: Notifications resume at next scheduled time
```

**Expected:** Permission flow smooth, toggle works  
**Pass:** Notifications enable/disable correctly

#### Scenario 4.3: Notification Display Variations
**Duration:** 10 minutes per run

```
Test: Different notification types
✓ Daily check-in reminder
  Message: "Don't forget your check-in"
✓ AI Insight available
  Message: "New insight available: Review your mood trends"
✓ Motivational message (if applicable)
  Message: "You're doing great! Keep it up"

Verify for each:
✓ Correct title & body
✓ Correct icon (app icon or notification-specific)
✓ Badge count increments
✓ Tap opens correct screen
✓ No HTML/Unicode corruption
```

**Expected:** All notification types display correctly  
**Pass:** Each message type works

---

### 5. UI/UX CONSISTENCY (Daily)

#### Scenario 5.1: Dark Mode Consistency
**Duration:** 10 minutes per run

```
Test: Every screen in dark mode
✓ Enable dark mode in device settings
✓ Close & reopen app
✓ Navigate through every screen:
  1. Onboarding
  2. Dashboard
  3. Brain Dump (input + list)
  4. Daily Check-in (input + history)
  5. Analytics (all charts)
  6. AI Insights
  7. Profile
  8. Settings

For each screen, verify:
✓ Text readable on dark background (no dark text on dark bg)
✓ Images visible (not too dark)
✓ Buttons have clear contrast
✓ Icons visible
✓ No white-on-white text
✓ No dark-on-dark backgrounds
✓ Accent colors stand out

Specific checks:
✓ Borders (if any) visible in dark mode
✓ Input fields (text boxes) clearly outlined
✓ Cards/panels have clear boundaries
✓ Colors match Figma dark palette exactly
```

**Expected:** Perfect dark mode consistency  
**Pass:** All screens readable in dark mode

#### Scenario 5.2: Light Mode Consistency (if applicable)
**Duration:** 10 minutes per run

```
Test: Every screen in light mode
✓ Disable dark mode (use system light mode)
✓ Repeat all checks from 5.1
✓ Verify: Light colors match Figma
✓ Verify: Text contrast sufficient (WCAG AA minimum)
✓ Verify: No glare issues
```

#### Scenario 5.3: Typography & Spacing
**Duration:** 15 minutes per run

```
Compare app vs. Figma design:
✓ Heading font: Size, weight, color (Dark SaaS style)
✓ Body text: Size, weight, line height, color
✓ Input labels: Size, color, positioning
✓ Buttons: Font size, padding, alignment
✓ Spacing between elements: Matches 8px grid?
✓ Padding in cards: Consistent (e.g., 16px or 20px)
✓ Margins: Consistent top/bottom/left/right

Use Figma measure tool:
✓ Component width = Figma spec ±2px
✓ Component height = Figma spec ±2px
✓ Padding = Figma spec ±2px
✓ Margin = Figma spec ±2px
```

**Tools:** Figma inspect mode (hover for specs), iOS/Android inspect tools  
**Expected:** ±2px tolerance for pixel-perfect design  
**Pass:** Layout matches Figma

#### Scenario 5.4: Color Consistency
**Duration:** 10 minutes per run

```
Verify colors throughout app:
✓ Primary brand color (e.g., #8B5CF6)
✓ Secondary color
✓ Success color (green)
✓ Danger color (red)
✓ Warning color (yellow/orange)
✓ Neutral colors (grays)
✓ Text colors (body, muted, etc.)

For each color:
✓ Hex code matches Figma
✓ Renders same on iOS, Android, Web
✓ Same in light & dark mode
✓ Accessible (WCAG AA contrast)

Use:
✓ iPhone: System color picker
✓ Android: Android Studio color inspector
✓ Web: Browser DevTools color picker
```

**Expected:** Colors match Figma exactly  
**Pass:** All colors consistent across platforms

#### Scenario 5.5: Button & Interactive States
**Duration:** 10 minutes per run

```
Test: Button states (Normal, Hover, Active, Disabled)

For every button in app:
✓ Normal state: Correct color, size, text
✓ Tap/click: Feedback (ripple, highlight, scale)
✓ Disabled state: Grayed out, not tappable
✓ Loading state (if applicable): Spinner or disabled
✓ Feedback animations: 100-200ms duration

Key buttons:
✓ "Save" button: Confirms with haptic feedback
✓ "Delete" button: Color change (danger red) + confirmation
✓ "Submit" button: Success indicator
✓ Navigation buttons: No lag

Example test:
✓ Tap "Save" → Ripple effect (iOS) / Material ripple (Android)
✓ Button dims briefly
✓ Loading spinner appears
✓ Button shows checkmark
✓ Fades back to normal
✓ Total animation: < 1 second
```

**Expected:** All buttons responsive with visual feedback  
**Pass:** Button states work correctly

---

### 6. ACCESSIBILITY (WCAG AA) (Wednesday-Thursday)

#### Scenario 6.1: Keyboard Navigation
**Duration:** 15 minutes per run

**Device:** iPad (iOS) with external keyboard (or simulated)

```
Test: Tab through entire app
✓ Connect Bluetooth keyboard to iPad
✓ Open app
✓ Press Tab repeatedly
✓ Verify: Focus indicator visible on each element
✓ Verify: Logical tab order (top-to-bottom, left-to-right)
✓ Verify: Can reach every interactive element
✓ Verify: Skip links (if applicable) work
✓ Verify: No focus traps (can always move forward)
✓ Verify: Keyboard shortcuts documented

Specific tests:
✓ Form inputs: Tab → fills focus → can type
✓ Buttons: Tab → focus visible → Space/Enter activates
✓ Dropdowns: Tab → focus → Space opens → arrow keys navigate
✓ Modal dialogs: Tab → trapped within modal → Escape closes

Expected:
✓ Every interactive element reachable
✓ Tab order logical
✓ Focus visible at all times
```

**Tools:** iPad + BT keyboard, or Accessibility Inspector  
**Pass:** Complete keyboard navigation possible

#### Scenario 6.2: Screen Reader (iOS VoiceOver)
**Duration:** 20 minutes per run

```
Test: VoiceOver end-to-end

Setup:
✓ Settings → Accessibility → VoiceOver → ON
✓ Connect to external keyboard (optional)

Test sequence:
✓ Swipe right (next element) → Hears: "Dashboard, heading"
✓ Swipe right → Hears: "Welcome, button"
✓ Double tap → Activates button
✓ Swipe right → Hears: "Brain dump, link"
✓ Double tap → Opens brain dump

Specific tests:
✓ All images have alt text (speak properly)
✓ Buttons have labels (not "Button")
✓ Form inputs have labels (associated with <label> or aria-label)
✓ Charts have text descriptions
✓ Icons have labels
✓ Headings announced as "heading" + text
✓ Lists announced with item count
✓ Errors announced (with color NOT the only indicator)

Example verification:
  ✓ Button should say: "Save brain dump, button"
  ✗ Not: "Button" (no label)
  ✓ Image should say: "Chart of mood trends"
  ✗ Not: [silent]
```

**Tools:** iOS Accessibility Inspector + VoiceOver  
**Expected:** All content accessible via screen reader  
**Pass:** Screen reader can read entire app

#### Scenario 6.3: Color Contrast (WCAG AA)
**Duration:** 10 minutes per run

```
Test: Color contrast for readability

WCAG AA requirements:
✓ Normal text: 4.5:1 ratio (foreground:background)
✓ Large text (18pt+): 3:1 ratio
✓ UI components: 3:1 ratio

Test every text element:
✓ Body text: Verify 4.5:1 contrast
✓ Headings: Verify 4.5:1 contrast
✓ Input labels: Verify 4.5:1 contrast
✓ Button text: Verify 4.5:1 contrast
✓ Placeholder text: Verify 4.5:1 contrast (if visible)
✓ Links: Verify 4.5:1 contrast + underline (not just color)
✓ Error messages: Verify readable + icon (not just red)
✓ Help text: Verify 4.5:1 contrast (optional but recommended)

Tools:
✓ WebAIM Contrast Checker (web version)
✓ macOS: System Color Picker → Accessibility tab
✓ iOS: Accessibility Inspector → Contrast Ratio
✓ Android: Android Accessibility Scanner app
```

**Expected:** All text passes WCAG AA (4.5:1 for normal text)  
**Pass:** High contrast throughout

#### Scenario 6.4: Touch Target Size
**Duration:** 10 minutes per run

```
Test: Minimum touch target size

WCAG 2.1 requirement: 44x44 CSS pixels

Test procedure:
✓ Every button: width ≥ 44px AND height ≥ 44px
✓ Every link: width ≥ 44px AND height ≥ 44px
✓ Every form input: height ≥ 44px
✓ Every icon button: width ≥ 44px AND height ≥ 44px

Measure using:
✓ iOS: Xcode View Debugger (inspect element)
✓ Android: Android Studio Layout Inspector
✓ Web: Browser DevTools (inspect → properties)

Example:
✓ "Save" button: 160 x 48 px ✓ (both ≥ 44px)
✓ "X" close button: 44 x 44 px ✓ (exactly minimum)
✗ Small icon: 32 x 32 px ✗ (too small)
```

**Expected:** All targets ≥ 44x44px  
**Pass:** Touch targets accessible

#### Scenario 6.5: Reduced Motion
**Duration:** 10 minutes per run

```
Test: respects prefers-reduced-motion

Setup:
✓ iOS: Settings → Accessibility → Motion → Reduce Motion → ON
✓ Android: Settings → Accessibility → Display → Remove animations

Test:
✓ Open app
✓ Verify: Animations are removed/reduced
  - Page transitions: No slide/fade, snap instantly
  - Button animations: No scale/ripple
  - Loading spinners: Static or very slow
  - All motion: Removed or significantly reduced
✓ Features still work
✓ No crashes due to animation removal

In code:
✓ CSS: prefers-reduced-motion: reduce
✓ iOS: UIAccessibility.isReduceMotionEnabled
✓ Android: Settings.Global.ANIMATOR_DURATION_SCALE
```

**Expected:** Respects OS accessibility setting  
**Pass:** App works with motion disabled

---

### 7. PERFORMANCE (Thursday-Friday)

#### Scenario 7.1: App Launch Time
**Duration:** 5 minutes per run

```
Test: Cold launch (app not in memory)

iOS:
✓ Force close app (swipe in recent apps)
✓ Wait 5 seconds
✓ Tap app icon to launch
✓ Time from tap to home screen visible
✓ Expected: < 3 seconds
✓ Measure using: Xcode Instruments → App Launch

Android:
✓ Force stop app (Settings → Apps → Brain Tracker → Force Stop)
✓ Wait 5 seconds
✓ Tap app icon
✓ Time from tap to dashboard visible
✓ Expected: < 3 seconds
✓ Measure using: Android Studio Profiler → App Startup

Web:
✓ Hard refresh (Ctrl+Shift+R on Windows, Cmd+Shift+R on Mac)
✓ Time from click to page interactive
✓ Expected: < 2 seconds
✓ Measure using: Chrome DevTools → Lighthouse
```

**Tools:** Xcode Instruments, Android Studio Profiler, Chrome DevTools  
**Expected:** Launch < 3 seconds  
**Pass:** Performance meets target

#### Scenario 7.2: Feature Load Times
**Duration:** 10 minutes per run

```
Test: Feature screens load time

Brain Dump:
✓ Tap "Brain Dump" from dashboard
✓ Time until input field is interactive (< 1 sec)
✓ Time until previous entries visible (< 1 sec)

Analytics:
✓ Tap "Analytics" from dashboard
✓ Time until charts visible (< 2 sec)
✓ Time until chart animates (< 3 sec total)
✓ Verify: No blank screen or "loading..." state > 2 sec

Check-in:
✓ Tap "Check-in" from dashboard
✓ Time until form visible (< 1 sec)
✓ Time until can interact (< 1 sec)

AI Insights:
✓ Tap "Insights" from dashboard
✓ Time until loading (< 500ms)
✓ Time until insight text appears (< 3 sec)

Measure using:
✓ iOS: Xcode → Debug → Network Activity (check requests)
✓ Android: Android Studio Profiler → Network tab
✓ Web: Chrome DevTools → Network tab
✓ Use stopwatch for manual verification
```

**Expected:** All features < 2-3 seconds  
**Pass:** No slow screens

#### Scenario 7.3: Scrolling Performance
**Duration:** 10 minutes per run

```
Test: 60 FPS scrolling

Brain Dump List:
✓ Scroll up & down 50+ entries
✓ Verify: Scrolling smooth (no stutter/jank)
✓ Measure: FPS using Profiler (target: 60 FPS)

Analytics Charts:
✓ Swipe between chart tabs
✓ Verify: Smooth transitions (60 FPS)
✓ Verify: Charts don't flicker

Check-in History:
✓ Scroll through 30+ check-ins
✓ Verify: Smooth scrolling (60 FPS)
✓ Verify: No lag when rendering

Tools:
✓ iOS: Xcode Instruments → Core Animation → Color Blended Layers
✓ Android: Android Studio Profiler → Frame Render Time
✓ Web: Chrome DevTools → Rendering → FPS meter
```

**Expected:** Constant 60 FPS, no drops  
**Pass:** Smooth scrolling

#### Scenario 7.4: Memory Usage
**Duration:** 10 minutes per run

```
Test: Memory leaks & excessive RAM usage

iOS:
✓ Xcode → Product → Scheme → Edit Scheme → Run (Debug)
✓ Open app, navigate through screens (5 min)
✓ Watch Memory gauge
✓ Expected: Stable ~50-100 MB
✓ Verify: No increasing memory (memory leak)
✓ Measure peak: Should not exceed 150 MB

Android:
✓ Android Studio Profiler → Memory tab
✓ Open app, navigate (5 min)
✓ Expected: Stable ~80-150 MB
✓ Verify: No sawtooth pattern (garbage collection lag)
✓ Measure peak: Should not exceed 200 MB

Web:
✓ Chrome DevTools → Memory → Take heap snapshot
✓ Before app use → snapshot
✓ After navigating (5 min) → snapshot
✓ Compare: Should not increase > 20 MB
✓ Expected: Stable ~30-50 MB
```

**Expected:** Stable memory, no leaks  
**Pass:** Memory usage normal

#### Scenario 7.5: Battery Drain
**Duration:** 30 minutes per run

```
Test: Battery impact during use

Setup:
✓ Fresh charge (100% battery)
✓ Close all background apps
✓ Airplane mode OFF (WiFi on)
✓ Screen brightness: 50%

Test:
✓ Use app continuously for 30 minutes:
  - Create 5 brain dumps
  - Create 5 check-ins
  - View analytics (5 min)
  - Read AI insights (5 min)
  - Scroll history (10 min)
✓ Check battery: Expected battery drain 10-15%
✓ Check temperature: Device should not get warm

Expected:
✓ 30 min use = 10-15% battery drain
✓ Device cool to touch
✓ No excessive CPU/GPU usage

Tools:
✓ iOS: Settings → Battery (check battery health)
✓ Android: Settings → Battery → Battery usage by app
✓ Web: Activity Monitor (Mac) / Task Manager (Windows)
```

**Expected:** Normal battery drain (< 0.5% per min)  
**Pass:** No excessive power usage

---

### 8. CROSS-PLATFORM FUNCTIONALITY

#### Scenario 8.1: Data Sync Across Devices
**Duration:** 20 minutes per run

```
Setup:
✓ Same user logged in on iPhone + Android + Web simultaneously
✓ All devices on same WiFi

Test:
✓ On iPhone: Create brain dump "Test sync #1"
✓ On Android: Verify it appears within 5 seconds
✓ On Web: Verify it appears within 5 seconds
✓ On Web: Create check-in (mood=7, sleep=8)
✓ On iPhone: Verify it appears within 5 seconds
✓ On Android: Verify it appears within 5 seconds
✓ On Android: Delete brain dump
✓ On iPhone: Verify deletion within 5 seconds
✓ On Web: Verify deletion within 5 seconds

Expected:
✓ Data appears on all devices within 5 seconds
✓ Deletions propagate correctly
✓ No conflicts or duplicates
```

**Tools:** Three devices + Firebase Firestore console (to verify backend)  
**Expected:** Real-time sync across all devices  
**Pass:** Multi-device sync working

#### Scenario 8.2: Responsive Design (Web)
**Duration:** 10 minutes per run

```
Test: Web app responsive across viewports

Chrome DevTools → Toggle device toolbar:

Mobile (375px):
✓ Content readable (no horizontal scroll)
✓ Buttons stackable
✓ Charts scaled appropriately
✓ Forms single-column layout
✓ Navigation accessible (hamburger menu or stack)

Tablet (768px):
✓ Content laid out 2-column where appropriate
✓ Buttons properly sized (44px+)
✓ Charts visible without scroll
✓ Forms use space efficiently

Desktop (1440px):
✓ Full layout with sidebars
✓ Charts prominent
✓ Multiple columns as designed
✓ Max width: ~1200px for readability

Test on real devices:
✓ iPhone 12 (390px)
✓ iPad (768px)
✓ MacBook (1440px)
```

**Expected:** Responsive layout on all sizes  
**Pass:** Web responsive

---

## DAILY TESTING CHECKLIST

### Morning (9am-11am)
```
☐ Update TestFlight build from previous day
☐ Update Android internal testing build
☐ All devices on latest versions

CORE JOURNEY (30 min):
☐ Launch app
☐ Complete onboarding (or skip if already logged in)
☐ Create brain dump (50 words)
☐ Create daily check-in (all fields)
☐ View analytics (chart visible)
☐ Read AI insight
☐ Logout & login again
☐ Verify all data persists

PLATFORM-SPECIFIC (30 min each):
☐ iOS: Dark mode test + accessibility
☐ Android: Notification test + performance
☐ Web: Responsive design + cross-device sync

LOG ALL ISSUES:
☐ Screenshot of issue (if UI related)
☐ Steps to reproduce (exact)
☐ Device & OS version
☐ Severity rating (Critical / High / Medium / Low)
☐ Assign to dev
```

### Afternoon (1pm-5pm)
```
☐ Review fixed bugs from this morning
☐ Re-test all fixed issues (in new build)
☐ Log any remaining issues

TARGETED TESTING:
☐ Focus on features that had bugs that day
☐ Test edge cases
☐ Verify no regressions

☐ End of day status:
   Found: [X] bugs
   Fixed: [Y] bugs
   Remaining: [Z] bugs
   Status: On track / Need extension
```

---

## BUG TRACKING TEMPLATE

Use this template for every bug found:

```
BUG REPORT — [Date] [Device]

Title: [Concise description]

Severity: ☐ Critical  ☐ High  ☐ Medium  ☐ Low

Steps to Reproduce:
1. [Exact step 1]
2. [Exact step 2]
3. [Exact step 3]

Expected Result:
[What should happen]

Actual Result:
[What actually happens]

Evidence:
☐ Screenshot attached
☐ Video attached
☐ Error log attached

Device:
- Platform: iOS / Android / Web
- Device model: [e.g., iPhone 14 Pro, Pixel 8]
- OS version: [e.g., iOS 17.0, Android 14]
- App build: [e.g., v1.0.0-beta.5]

Assigned to: [Dev name]
Status: Open / In Progress / Fixed / Verified
```

---

## SIGN-OFF REQUIREMENTS

### QA Lead Sign-Off
```
By Friday end of day:
☐ All Critical bugs fixed
☐ All High bugs fixed
☐ All Medium bugs triaged (fixed or deferred)
☐ No known blockers for release
☐ Performance benchmarks met
☐ Accessibility WCAG AA compliant
☐ All platforms tested (iOS, Android, Web)

Signature: ________________   Date: _________
```

### Dev Lead Sign-Off
```
By Friday end of day:
☐ All assigned bugs fixed
☐ Code reviewed & tested
☐ No regressions introduced
☐ Builds stable (no crashes in new builds)
☐ Ready for production submission

Signature: ________________   Date: _________
```

### Product Lead Sign-Off
```
By Friday end of day:
☐ All features working as specified
☐ User experience acceptable
☐ Feature completeness per roadmap
☐ Ready for customer launch

Signature: ________________   Date: _________
```

### Release Lead Sign-Off
```
By Friday end of day:
☐ All above sign-offs collected
☐ Builds prepared (iOS + Android + Web)
☐ Documentation complete
☐ Support team ready
☐ Marketing materials ready
☐ Approved for App Store/Play Store submission

Signature: ________________   Date: _________
```

---

## ESCALATION PROCEDURE

### If Critical Bug Found
1. Immediately notify Dev Lead (Slack)
2. Page on-call dev if outside business hours
3. Estimated fix time: < 2 hours (target)
4. Re-test in new build within 3 hours
5. If not fixable: Escalate to Release Lead for decision

### If Multiple High Bugs
1. Triage by priority
2. Fix highest first
3. If > 5 High bugs: Discuss extending Semana 7
4. Consider deferring some to v1.0.1 (post-launch)

### If Performance Issue
1. Run Lighthouse / Profiler
2. Identify bottleneck
3. Optimize (cache, lazy load, code split, etc.)
4. Re-test after optimization
5. Goal: Lighthouse 90+

### If Accessibility Issue
1. Document WCAG violation
2. Fix immediately (accessibility is a requirement)
3. Re-test with screen reader / keyboard
4. Verify WCAG AA compliance before release

---

## SUCCESS CRITERIA

### Semana 7 Complete When:
✅ Zero Critical bugs remaining  
✅ All High bugs fixed or deferred  
✅ All sign-offs collected  
✅ Performance benchmarks met  
✅ Accessibility WCAG AA compliant  
✅ Builds ready for submission  

**Status:** "Ready for Semana 8 submission"

---

## Resources

**Devices Available:**
- iPhone 14 (iOS 16)
- iPhone 15 Pro (iOS 17)
- iPad Mini (iPadOS 17)
- Pixel 7 (Android 13)
- Pixel 8 (Android 14)
- Samsung S23 (Android 14)

**Testing Tools:**
- Xcode Instruments (iOS profiling)
- Android Studio Profiler (Android profiling)
- Chrome DevTools (Web debugging)
- Firebase Console (Real-time database inspection)
- Lighthouse (Web performance)

**Contact:**
- QA Lead: [email]
- Dev Lead: [email]
- Release Lead: [email]
- Slack channel: #testing-semana7

---

**PRINT THIS DOCUMENT**
**Share with entire testing team**
**Review daily at 9am standup**

Last Updated: June 7, 2026
