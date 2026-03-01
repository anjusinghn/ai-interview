# 🚀 Quick Reference - New Features

## 📍 Navigation Guide

### Where to Find New Features:

```
Dashboard Sidebar → Rankings
  └── View AI-scored and ranked candidates
  └── See detailed score breakdowns
  └── Review hiring recommendations

Dashboard Sidebar → Analytics
  └── Track time to hire
  └── Monitor completion rates
  └── View funnel velocity
  └── Analyze performance by role

Dashboard Sidebar → Integrations
  └── Manage tool connections
  └── Connect Google Meet, Calendar, LinkedIn
  └── Configure ATS integration

Dashboard Sidebar → Screenings → [Select Screening]
  └── View candidate funnel visualization
  └── Track pipeline progression
```

---

## 🎯 Feature Usage

### 1. View Candidate Rankings

**Path**: `/dashboard/rankings`

**What you'll see**:
- Candidates sorted by overall AI score (highest first)
- Rank badges (#1, #2, #3, etc.)
- Score breakdown for each candidate:
  - Job Match
  - Technical Competency
  - Soft Skills
  - Cultural Fit
- AI confidence level (High/Medium/Low)
- Key highlights and insights
- Hiring recommendation (Strong Hire/Hire/Maybe/Pass)

**Use case**: Quickly identify top performers and make data-driven hiring decisions

---

### 2. Check Analytics

**Path**: `/dashboard/analytics`

**Metrics available**:
- **Time to Hire**: Average days from application to offer (with trend %)
- **Interview Completion Rate**: % of scheduled interviews completed
- **No-Show Rate**: % of candidates who missed interviews  
- **Avg Candidate Score**: Mean AI score across all candidates
- **Active Screenings**: Number of ongoing screening processes
- **Total Candidates**: All candidates in the system

**Additional insights**:
- **Funnel Velocity**: Time between each pipeline stage
- **Performance by Role**: Compare hiring metrics across positions
- **AI Confidence**: Distribution of high/medium/low confidence scores

**Use case**: Monitor recruitment performance and identify bottlenecks

---

### 3. Manage Integrations

**Path**: `/dashboard/integrations`

**Available integrations**:
1. **Google Meet** - Video interviews
2. **Google Calendar** - Auto-scheduling
3. **LinkedIn** - Profile enrichment
4. **Gmail** - Branded emails
5. **ATS Integration** - Data sync

**Actions**:
- Click "Connect" to enable an integration
- Click "Disconnect" to disable
- Click ⚙️ (settings icon) to configure (if connected)

**Use case**: Streamline workflows by connecting your existing tools

---

### 4. Track Candidate Pipeline

**Path**: `/dashboard/screenings` → [Click on a screening]

**Funnel stages visible**:
1. **Invited** (Blue) - Total candidates invited
2. **Interview Scheduled** (Purple) - Candidates who booked time
3. **Interview Completed** (Green) - Completed interviews
4. **Shortlisted** (Orange) - Top candidates selected
5. **Rejected** (Red) - Candidates not moving forward

**Visual elements**:
- Progress bars showing percentage at each stage
- Count and percentage for each stage
- Color-coded icons

**Use case**: Understand drop-off rates and pipeline health at a glance

---

## 🎨 Component Reference

### CandidateFunnel Component

**Import**:
```tsx
import { CandidateFunnel, getDefaultFunnelStages } from "../components/CandidateFunnel"
```

**Usage**:
```tsx
<CandidateFunnel stages={getDefaultFunnelStages(candidates)} />
```

**Props**:
- `stages`: Array of funnel stages with count, label, icon, and color

---

### CandidateRanking Component

**Import**:
```tsx
import { CandidateRanking, getMockRankedCandidates } from "../components/CandidateRanking"
```

**Usage**:
```tsx
<CandidateRanking candidates={rankedCandidates} />
```

**Props**:
- `candidates`: Array of candidates with scores and recommendations

