# Argent testing setup for BOY Governance

Argent is an optional local development and QA toolkit from Software Mansion. It can let a compatible coding agent inspect and interact with a running app, capture screenshots, replay end-to-end (E2E) flows, inspect logs, and profile React Native performance.

Official project: https://github.com/software-mansion/argent
Official documentation: https://argent.swmansion.com/

## Current BOY app context

- Framework: Expo / React Native
- Android application ID: `org.blackorganisationyouth.boygovernance`
- Expo slug: `boy-governance`
- Current app data is a prototype held in memory. Do not treat demo records as persistent or production data.
- Argent is for local development and testing. It does not replace Expo EAS and does not produce or publish the release APK by itself.

## Prerequisites

For Android testing, use a development computer with:

1. Node.js 18 or later.
2. Android SDK Platform Tools, with `adb` available on the PATH.
3. An Android emulator, or a physical Android device connected by USB with Developer Options and USB debugging enabled.
4. The BOY repository cloned locally and its npm dependencies installed.

For iOS simulator testing, a Mac with Xcode is required. A Windows or Linux computer cannot run Apple's iOS Simulator.

## Install and connect Argent

From the repository root on the development computer:

```bash
npx argent@latest init
```

Follow the CLI prompts to configure the supported coding agent/MCP client in that local development environment. Review the proposed configuration before accepting it. Keep machine-specific MCP settings and local paths out of Git unless the official Argent documentation explicitly recommends a shareable project configuration.

After setup, ask the connected coding agent: `What can Argent do?`

## BOY QA checklist

Run these checks against a development build and clearly label all test data as synthetic:

- [ ] App launches without a crash.
- [ ] Dashboard opens and all navigation tabs can be selected.
- [ ] Reports screen opens; required fields and validation behave correctly.
- [ ] A sample service-delivery report can be entered and reviewed.
- [ ] Projects screen opens and sample project details display correctly.
- [ ] Stakeholders screen opens and role labels display correctly.
- [ ] Small-screen layout remains usable; no clipped controls or unreadable text.
- [ ] Android back navigation behaves correctly.
- [ ] App logs show no unexpected JavaScript or native errors.
- [ ] Repeat critical flows as E2E smoke tests after changes.

## Security and data handling

- Never place Expo tokens, GitHub tokens, passwords, personal identity numbers, private contact details, or real community-report evidence in test scripts, screenshots, logs, or commits.
- Use synthetic names, locations, reports, and attachments during testing.
- Do not test against live municipal or stakeholder records without explicit authorisation.
- Argent UI access is powerful. Review actions before running them, especially actions that submit, delete, publish, or change account settings.
- Do not claim that a test passed unless it was actually run and its result was inspected.

## Current limitation

This document records the setup plan only. Argent has not been installed or executed by this GitHub commit. Installation requires a compatible local computer and development environment; adding this document to GitHub does not install Argent on a phone or in GitHub Actions.
