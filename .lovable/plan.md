

## Add "For M&A & Technical Due Diligence" Value Prop

Add a new entry to the `valueProps` array in `src/components/LandingOverview.tsx`, inserted between "For Procurement Teams" and "For AI-Native Transformation".

### Change

**File: `src/components/LandingOverview.tsx`**

Insert the following object at index 2 (after Procurement, before AI-Native):

```
{
  title: "For M&A & Technical Due Diligence",
  description: "Audit-grade diligence to unmask hidden technical debt and ensure software assets represent genuine value rather than subjective management claims."
}
```

The existing map rendering handles display automatically -- no other changes needed.

