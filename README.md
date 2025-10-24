# Route Optimizer Client

A React-based route optimization dashboard for visualizing and managing truck routes in Malaysia using CSV data.

## Features

### Uploads Page

- **Multi-file CSV Upload**: Upload one or multiple CSV files containing route data
- **File Management**: View all uploaded files with metadata (upload date, record count)
- **Delete Files**: Remove uploaded files and their associated data
- **Navigation**: Easy access to the dashboard

### Dashboard Page

- **Interactive Map**:

  - Centered on Malaysia (lat: 4.21, lng: 101.98, zoom: 6-7)
  - OpenStreetMap tiles for base layer
  - Route visualization for selected data entries
  - Auto-zoom to fit displayed routes

- **Search & Filters** (Left Sidebar):

  - Filter by name (text search)
  - Filter by status (dropdown)
  - Filter by date range (start/end date pickers)
  - Reset filters button

- **Statistics Panel** (Right Sidebar):

  - Real-time clock and date display
  - Total routes count
  - Total distance covered
  - Average distance per route
  - Last upload timestamp
  - Status breakdown with counts

- **Line Graph**:

  - Filled area chart showing route distances
  - X-axis: Route number
  - Y-axis: Distance in kilometers
  - Interactive tooltips with route details
  - Updates based on filtered data

- **Data Table**:
  - Columns: Name, Time, Date, Status
  - Row selection (single or multiple)
  - Select all checkbox
  - Displays route on map when row is selected
  - Delete button for bulk deletion
  - Confirmation modal before deletion

## CSV Format

Your CSV files must include the following columns:

- **date**: Date in YYYY-MM-DD format (e.g., 2025-10-24)
- **time**: Time in HH:MM or HH:MM:SS format (e.g., 14:30 or 14:30:00)
- **status**: Text status (e.g., completed, pending, in-progress, cancelled)
- **route**: Pipe-separated coordinates in format: `lat1,lng1|lat2,lng2|lat3,lng3...`

### Example CSV:

```csv
date,time,status,route
2025-10-20,08:30,completed,"3.1390,101.6869|3.1478,101.6953|3.1560,101.7037"
2025-10-21,09:15,pending,"4.5975,101.0901|4.6053,101.0985|4.6131,101.1069"
```

Sample CSV files are provided in the `public/` directory for testing.

## Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser to the local server URL (typically http://localhost:5173)

## Technologies Used

- **React** - UI framework
- **React Router DOM** - Client-side routing
- **Leaflet & React-Leaflet** - Interactive maps
- **Recharts** - Data visualization
- **PapaParse** - CSV parsing
- **date-fns** - Date formatting and manipulation
- **Vite** - Build tool and dev server

## Project Structure

```
src/
├── app/
│   ├── dashboard/
│   │   └── page.jsx          # Dashboard page
│   └── uploads/
│       └── page.jsx           # Uploads page
├── components/
│   ├── ConfirmModal.jsx       # Delete confirmation modal
│   ├── DataTable.jsx          # Route data table with selection
│   ├── LineGraph.jsx          # Distance area chart
│   ├── MapView.jsx            # Leaflet map component
│   ├── SearchFilters.jsx      # Filter controls
│   ├── StatsPanel.jsx         # Statistics display
│   └── UploadList.jsx         # Uploaded files list
├── utils/
│   ├── distance.js            # Distance calculations
│   ├── formatFilename.js      # Filename formatting
│   └── storage.js             # LocalStorage management
├── App.jsx                    # Main app with routing
├── main.jsx                   # App entry point
└── index.css                  # Global styles

public/
├── sample_routes_kuala_lumpur.csv
└── sample_routes_penang.csv
```

## Usage

1. **Upload CSV Files**:

   - Start on the uploads page
   - Click "Choose Files" and select one or more CSV files
   - Files are parsed and stored in browser localStorage

2. **View Dashboard**:

   - Click "Go to Dashboard" to view your data
   - Use filters to narrow down the data
   - Select rows in the table to view routes on the map
   - Use the delete button to remove selected entries

3. **Filter Data**:

   - Enter text in the Name filter
   - Select a status from the dropdown
   - Choose date range for filtering
   - Click "Reset Filters" to clear all filters

4. **Manage Data**:
   - Select one or more rows in the table
   - Click the Delete button
   - Confirm deletion in the modal
   - Data is removed from localStorage

## Data Storage

All data is stored in browser localStorage. This means:

- ✅ Data persists across browser sessions
- ✅ No backend server required
- ⚠️ Data is local to the browser and device
- ⚠️ Clearing browser data will delete all uploads

## Optional Enhancements

### Malaysia State Boundaries

To add Malaysia state boundaries overlay:

1. Download a GeoJSON file for Malaysia states
2. Place it in the `public/` directory
3. Import and add a GeoJSON layer to `MapView.jsx`

Example code for adding GeoJSON:

```jsx
import { GeoJSON } from "react-leaflet";
import malaysiaStates from "../../public/malaysia_states.geojson";

// In MapView component:
<GeoJSON data={malaysiaStates} style={{ color: "#666", weight: 1 }} />;
```

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

MIT

## Author

Route Optimizer Client - Built with React and Leaflet

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
