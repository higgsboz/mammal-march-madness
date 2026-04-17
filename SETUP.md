# March Mammal Madness - Setup Guide

A React Native tournament app built with Expo, Tamagui, and Supabase featuring 64 animals competing in a March Madness-style bracket.

## Features

- 🏆 64-animal single-elimination tournament bracket
- 🎨 Dark Catppuccin color theme
- 👥 Group management with invite codes
- 📊 Real-time leaderboards
- 🔐 User authentication with Supabase
- 📱 Cross-platform (iOS, Android, Web)

## Prerequisites

- Node.js 18+ and Yarn
- Expo CLI (`npm install -g expo-cli`)
- A Supabase account (free tier works)

## Setup Instructions

### 1. Install Dependencies

```bash
yarn install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Project Settings > API to find your credentials
3. Run the SQL schema in the Supabase SQL Editor:
   - Open `supabase-schema.sql` in this project
   - Copy and paste the entire contents into the Supabase SQL Editor
   - Click "Run" to create all tables, policies, and triggers

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_project_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Replace the values with your actual Supabase credentials from Step 2.

### 4. Start the Development Server

```bash
yarn start
```

This will open the Expo development tools. You can then:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Press `w` for web browser
- Scan the QR code with Expo Go app on your phone

## Project Structure

```
mammal-march-madness/
├── app/                    # App screens and navigation
│   ├── (auth)/            # Authentication screens
│   ├── (tabs)/            # Main tab navigation
│   ├── bracket/           # Bracket selection screen
│   └── group/             # Group detail screen
├── components/            # Reusable UI components
├── contexts/              # React contexts (Auth)
├── lib/                   # Utilities and data
│   ├── supabase.ts       # Supabase client
│   ├── tournament-data.ts # Animal and bracket data
│   └── utils.ts          # Helper functions
└── tamagui.config.ts     # Catppuccin theme configuration
```

## How to Use

### For Users

1. **Sign Up**: Create an account with email and password
2. **Create/Join Group**: 
   - Create a new group and share the invite code
   - Or join an existing group with an invite code
3. **Make Predictions**: 
   - Select a group
   - Click "Make Predictions"
   - Choose winners for each matchup
   - Save your bracket
4. **Track Results**: View tournament results and group leaderboards

### For Admins (Tournament Results)

To update tournament results, insert records into the `tournament_results` table in Supabase:

```sql
INSERT INTO tournament_results (round, matchup_id, winner_id)
VALUES (1, 'tundra-r1-1', 'tundra-1');
```

## Tournament Structure

- **4 Regions**: Tundra, Savanna, Rainforest, Ocean
- **64 Animals**: 16 per region, seeded 1-16
- **6 Rounds**: Round of 64, Round of 32, Sweet 16, Elite 8, Final 4, Championship

## Technologies Used

- **React Native** - Cross-platform mobile framework
- **Expo** - Development platform and tooling
- **Tamagui** - Universal UI components
- **Supabase** - Backend as a service (Auth + Database)
- **TypeScript** - Type safety
- **Catppuccin** - Color theme

## Troubleshooting

### "Invalid credentials" error
- Make sure your `.env` file has the correct Supabase credentials
- Restart the development server after changing `.env`

### Database errors
- Ensure you've run the `supabase-schema.sql` script
- Check that Row Level Security policies are enabled
- If you see "infinite recursion detected in policy", run `supabase-fix-rls.sql` in the SQL Editor

### Token errors (e.g., "Unable to convert string to floating point value: $4")
- Clear Metro bundler cache: `yarn start -c`
- Make sure all Tamagui packages are installed: `yarn install`

### Theme not applying
- Clear the Metro bundler cache: `yarn start -c`
- Rebuild the Tamagui configuration: `yarn generate`

## License

MIT

