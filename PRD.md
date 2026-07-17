# PRD: BOM & Part Risk Manager (Phase 1)

## 1. Project Overview
A web-based platform for Hardware Developers (specifically at Hanwha Aerospace LS Division) to automate Bill of Materials (BOM) management, version comparison, and initial part risk analysis (obsolescence).

## 2. Target Users
- Individual HW Developers
- Development Teams (Future extension)

## 3. Key Features (Phase 1 - MVP)

### 3.1. BOM Management
- **Upload**: Support XLSX/Excel files with Drag & Drop.
- **Parsing**: Automatically extract data based on standard columns:
  - Item No. / Reference Designator / Part Number (MPN) / Internal Part Number / Description / Manufacturer / Quantity / Package / Remarks.
- **Project/Revision Control**: Organize BOMs by Project and Revision (Rev.A, Rev.B, etc.).

### 3.2. BOM Comparison Engine
- Compare two revisions (e.g., Rev.A vs. Rev.B).
- **Detected Changes**:
  - Added parts
  - Deleted parts
  - Modified fields (Part Number, Manufacturer, Description, Quantity, RefDes).
- **Visualization**: Table with color-coding (New: Green, Deleted: Red, Modified: Yellow).

### 3.3. Dashboard & Summary
- **KPIs**: Total parts, New, Deleted, Modified counts.
- **Charts**:
  - Change Type (Pie Chart)
  - Change Trend (Bar Chart - if multiple revisions exist)
- **Summary Report**: Rule-based summary (Total changes, most changed category, change ratio).

### 3.4. AI-Powered Part Risk Analysis (v1)
- Use Gemini API to analyze Part Numbers for potential obsolescence risk.
- Highlight "High Risk" parts based on part age or manufacturer status (Rule + AI).

### 3.5. Search, Filter & Export
- **Search**: Part Number, Manufacturer, Description.
- **Filter**: Filter by Change Type (New/Deleted/Modified).
- **Export**: Download comparison results in Excel or PDF.

### 3.6. Security & Persistence
- **Auth**: Firebase Authentication (Google Login).
- **Database**: Firebase Firestore for persistent storage of projects and BOM history.

## 4. Technical Stack
- **Frontend**: React (Vite) + TypeScript + Tailwind CSS.
- **Animations**: Motion (framer-motion).
- **Charts**: Recharts.
- **Excel Handling**: xlsx (SheetJS).
- **PDF Export**: jspdf + jspdf-autotable.
- **Backend/DB**: Firebase (Auth, Firestore).
- **AI**: Gemini API (@google/genai) for risk analysis.

## 5. Data Structure (Firestore)
- `users/{userId}`: User profile.
- `projects/{projectId}`: Project metadata (Name, Description, CreatedAt).
- `boms/{bomId}`: BOM data (ProjectId, Revision, UploadedAt, Items[]).

## 6. Future Roadmap
- Phase 2: Full Datasheet Analysis (PDF parsing).
- Phase 3: Lifecycle Management (LDB, EOL tracking).
- Phase 4: AI-based Alternate Part Recommendation.
