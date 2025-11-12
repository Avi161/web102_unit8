# ⚓ Crewmates - Build Your Team

A web application that allows users to create, manage, and customize their team of crewmates. Built with React, Vite, and Supabase.

## 📸 GIF Walkthrough

<!-- Add your GIF walkthrough here -->
![Crewmates App Walkthrough](./walkthrough.gif)

## 🎯 Features

### Required Features

- [x] **Create Crewmate Form**
  - Users can name the crewmate
  - Users can set the crewmate's attributes (role, skill, personality) by clicking on one of several values
  
- [x] **Crewmate Summary Page**
  - Displays all crewmates sorted by creation date (newest first)
  - Shows crewmate name, role, skill, and personality
  
- [x] **Update Crewmate**
  - Each crewmate has an edit button that navigates to an update form
  - Users can see current attributes on the update form
  - Changes are immediately reflected in the summary page
  
- [x] **Delete Crewmate**
  - Delete button available on the edit form
  - Deleted crewmates are removed from the summary page
  
- [x] **Crewmate Detail Page**
  - Each crewmate has a unique URL (`/crewmate/:id`)
  - Clicking on a crewmate in the summary navigates to their detail page
  - Detail page contains additional information (creation date, ID)
  - Users can navigate to the edit form from the detail page

### Stretch Features

- [ ] **Category System** - Crewmates can be assigned categories that restrict attribute options
- [ ] **Summary Statistics** - Display statistics about the user's crew
- [ ] **Success Metric** - Custom success metric that changes the look of the crewmate list

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- A Supabase account (free tier works)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd W8
```

2. Install dependencies:
```bash
npm install
```

3. Set up Supabase:
   - Follow the instructions in [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)
   - Create a `.env` file in the root directory:
   ```
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## 🛠️ Tech Stack

- **React 18** - UI library
- **React Router DOM** - Client-side routing
- **Vite** - Build tool and dev server
- **Supabase** - Backend database and API
- **CSS3** - Styling

## 📁 Project Structure

```
W8/
├── src/
│   ├── pages/
│   │   ├── CreateCrewmate.jsx      # Create new crewmate form
│   │   ├── CrewmateSummary.jsx    # List all crewmates
│   │   ├── CrewmateDetail.jsx     # Individual crewmate details
│   │   └── UpdateCrewmate.jsx     # Edit/delete crewmate form
│   ├── lib/
│   │   └── supabase.js            # Supabase client configuration
│   ├── App.jsx                     # Main app component with routing
│   ├── App.css                     # App-level styles
│   ├── main.jsx                    # Entry point
│   └── index.css                   # Global styles
├── index.html
├── package.json
├── vite.config.js
├── SUPABASE_SETUP.md              # Database setup instructions
└── README.md
```

## 🎨 Features in Detail

### Create Crewmate
- Name input field
- Attribute selection buttons for:
  - **Role**: Captain, First Mate, Navigator, Cook, Gunner, Sailor
  - **Skill**: Expert, Advanced, Intermediate, Beginner
  - **Personality**: Brave, Cunning, Loyal, Independent, Cheerful, Serious

### Summary Page
- Grid layout displaying all crewmates
- Cards showing key information
- Sorted by creation date (newest first)
- Empty state when no crewmates exist
- Direct navigation to detail pages

### Detail Page
- Full crewmate information
- Creation timestamp
- Unique ID display
- Navigation to edit form
- Back to gallery link

### Update/Delete
- Pre-populated form with current values
- Real-time attribute updates
- Delete confirmation dialog
- Immediate UI updates after changes

## 🔧 Database Schema

The `crewmates` table has the following structure:

- `id` (UUID, Primary Key) - Auto-generated unique identifier
- `name` (TEXT) - Crewmate name
- `role` (TEXT) - Crewmate role
- `skill` (TEXT) - Skill level
- `personality` (TEXT) - Personality trait
- `created_at` (TIMESTAMPTZ) - Creation timestamp

## 📝 API Operations

All CRUD operations are handled through Supabase:

- **CREATE**: `supabase.from('crewmates').insert([data])`
- **READ**: `supabase.from('crewmates').select('*').order('created_at', { ascending: false })`
- **UPDATE**: `supabase.from('crewmates').update(data).eq('id', id)`
- **DELETE**: `supabase.from('crewmates').delete().eq('id', id)`

## 🎯 Future Enhancements

- Add image uploads for crewmates
- Implement category system with restricted attributes
- Add crew statistics and analytics
- Create success metrics based on crew composition
- Add search and filter functionality
- Implement crewmate favorites

## 📄 License

This project is created for educational purposes as part of CodePath's Web Development course.

## 👤 Author

[Your Name]

---

**Note**: Remember to add your GIF walkthrough to the README before submission!

