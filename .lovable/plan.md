

## Update "See It In Action" Section Background Gradient

Change the background gradient in `src/components/LandingCTA.tsx` to use the three specified brand colors:

- **Start:** Forest green `#39977f`
- **Middle:** Smooth blue `#045695`
- **End:** Base purple `#1d1640`

### Change

**File: `src/components/LandingCTA.tsx`**
- Replace the current `bg-gradient-to-br from-arrio-base-purple via-arrio-purple to-[#001d83]` with `bg-gradient-to-br from-arrio-forest via-arrio-blue to-arrio-base-purple`
- Remove the secondary overlay gradient div since the new gradient already provides sufficient depth and contrast.

