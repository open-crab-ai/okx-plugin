---
name: okx-system
description: "Use this skill when users want to check OKX system status, upcoming maintenance, or read announcements. No authentication required."
license: Apache-2.0
metadata:
  author: open-crab-ai
  version: "1.0.0"
  homepage: "https://www.okx.com/docs-v5/zh/#status"
---

# OKX System Status & Announcements CLI

3 commands for system status and announcements. No authentication required.

## Commands

### Get System Status
```bash
okx system status
okx system status --state ongoing
okx system status --state scheduled
```

States: `scheduled`, `ongoing`, `pre_open`, `completed`, `canceled`

### Get Announcements
```bash
okx system announcements
okx system announcements --annType maintenance
```

### Get Announcement Types
```bash
okx system announcement-types
```
