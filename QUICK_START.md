# Quick Start Guide

## Getting Started in 3 Steps

### Step 1: Start the Development Server

Open a terminal and run:

**Option A (if PowerShell works):**

```powershell
npm run dev
```

**Option B (if PowerShell is restricted):**

```powershell
cmd /c "npm run dev"
```

The server will start at http://localhost:5173

### Step 2: Test with Sample Data

1. Open your browser to http://localhost:5173
2. You'll see the **Uploads Page**
3. Click "Choose Files"
4. Navigate to the `public/` folder in your project
5. Select both sample CSV files:
   - `sample_routes_kuala_lumpur.csv`
   - `sample_routes_penang.csv`
6. Click "Open" to upload

### Step 3: Explore the Dashboard

1. Click "Go to Dashboard" button
2. Try these features:
   - Click any row in the table to see its route on the map
   - Use filters on the left sidebar
   - Check statistics on the right
   - Select multiple rows and delete them
   - View the distance graph

## Common Issues & Solutions

### Issue: "Scripts disabled" error

**Solution:** Use `cmd /c "npm run dev"` instead of `npm run dev`

### Issue: Map not showing

**Solution:** Check browser console for errors. Make sure Leaflet CSS is loaded.

### Issue: No data showing

**Solution:**

1. Check localStorage in browser DevTools
2. Upload CSV files again
3. Ensure CSV format matches requirements

### Issue: Routes not displaying on map

**Solution:**

- Verify CSV route column has correct format: `lat1,lng1|lat2,lng2|...`
- Check coordinates are within Malaysia bounds
- Select only one row at a time to view route

## CSV Format Quick Reference

Create your own CSV with these columns:

```csv
date,time,status,route
2025-10-24,08:30,completed,"3.1390,101.6869|3.1478,101.6953"
2025-10-24,09:15,pending,"4.5975,101.0901|4.6053,101.0985"
```

**Column Requirements:**

- `date`: YYYY-MM-DD format
- `time`: HH:MM format
- `status`: completed | pending | in-progress | cancelled
- `route`: Coordinates separated by pipes: `lat,lng|lat,lng|...`

## Keyboard Shortcuts

- **Ctrl+Click** on table rows: Multi-select
- **Shift+Click**: Select range (in browsers that support it)

## Tips & Tricks

1. **Filter Before Deleting**: Use filters to find specific data, then delete
2. **Check Stats**: Right sidebar shows real-time statistics
3. **View Routes**: Click a single row to see its route highlighted on map
4. **Reset View**: Click "Reset Filters" to see all data again
5. **File Names**: Upload files with descriptive names - they become the display names

## Next Steps

- Create your own CSV files with route data
- Customize the styles in `src/index.css`
- Add more status types
- Implement export functionality
- Add Malaysia state boundaries (see README for instructions)

## Need Help?

Check these files:

- `README.md` - Full documentation
- `IMPLEMENTATION_SUMMARY.md` - Technical details
- Browser console - For error messages
- Network tab - For loading issues

---

**Happy Route Optimizing! 🚚📍**
