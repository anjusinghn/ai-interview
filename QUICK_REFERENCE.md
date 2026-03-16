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

**Data structure**:
```typescript
{
  name: string
  email: string
  overallScore: number (0-10)
  scores: {
    jobMatch: number
    technicalCompetency: number
    softSkills: number
    culturalFit: number
  }
  recommendation: "strong-hire" | "hire" | "maybe" | "pass"
  highlights: string[]
  confidence: "high" | "medium" | "low"
}
```

---

## 🔧 Customization

### Color Scheme

All components use consistent colors:

```typescript
const colors = {
  blue: "#3B82F6",      // Primary, Invited
  purple: "#8B5CF6",    // Scheduled
  green: "#10B981",     // Completed, Success
  orange: "#F59E0B",    // Shortlisted, Warning
  red: "#EF4444",       // Rejected, Error
  cyan: "#06B6D4",      // Info
}
```

### Adding Custom Metrics

To add a new metric card in Analytics:

```tsx
{
  title: "Your Metric",
  value: "42",
  change: "+10%",
  icon: YourIcon,
  color: "#3B82F6"
}
```

---

## 📊 Data Flow

```
User Action → Component → (Future: API Call) → Update State → Re-render

Current: Mock Data
Future: Real-time API integration
```

---

## 🐛 Troubleshooting

### Candidate Funnel not showing?
- Ensure screening has candidates
- Check that candidates have status field
- Verify `getDefaultFunnelStages()` is called

### Rankings page empty?
- Currently uses mock data via `getMockRankedCandidates()`
- Will connect to backend API in production

### Integrations not connecting?
- Feature is UI-only for now
- Backend webhooks needed for real connections

---

## 📝 Code Stats

**New code added**: ~730 lines
- CandidateFunnel: 109 lines
- CandidateRanking: 237 lines
- Analytics page: 205 lines
- Integrations page: 161 lines
- Rankings page: 18 lines

**Files modified**: 4
- Dashboard layout (navigation)
- Dashboard home (quick stats)
- Screenings page (funnel integration)
- Hero component (copy update)

---

## ⚡ Performance

All components:
- ✅ Use React.memo where appropriate
- ✅ Framer Motion for smooth animations
- ✅ Lazy loading compatible
- ✅ Responsive (mobile → desktop)
- ✅ Accessible keyboard navigation

---

## 🎓 Best Practices

1. **Import order**: React → Next → UI components → Custom components
2. **Type safety**: All props typed with TypeScript interfaces
3. **Animations**: Framer Motion with staggered delays
4. **Responsive**: Mobile-first with breakpoint utilities
5. **Accessibility**: ARIA labels where needed

---

## 🔗 Related Files

- **AGENT.md** - Complete specification
- **CHANGES.md** - Detailed changelog
- **IMPLEMENTATION_SUMMARY.md** - Overview of changes

---

## 💬 Questions?

**Q: Can I customize the funnel stages?**
A: Yes! Modify the `getDefaultFunnelStages()` function to add/remove stages.

**Q: How do I add more integrations?**
A: Add to the `integrations` array in `/dashboard/integrations/page.tsx`

**Q: Where does the ranking data come from?**
A: Currently mock data. Will connect to AI scoring API in production.

**Q: Can I export analytics data?**
A: Not yet - export functionality planned for future release.

---

**Last Updated**: November 14, 2024
**Version**: 1.0.0
**Status**: Frontend Complete ✅
