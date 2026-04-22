-- mtg — Supabase schema
-- Run this once in the Supabase SQL editor. All deck pages share these tables;
-- rows are keyed by user_id + deck_id.

create table if not exists mtg_decks (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  name text not null,
  commander text not null,
  format text default 'commander',
  decklist jsonb not null,            -- array of card name strings
  combo_codex jsonb,                   -- optional: structured combo data for future editing
  notes text,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists mtg_games (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  deck_id uuid references mtg_decks(id) on delete cascade,
  played_at date not null default current_date,
  venue text,
  format text,
  pod_size int default 4,
  opponents jsonb not null default '[]'::jsonb,    -- array of commander name strings
  result text not null check (result in ('won','lost','draw')),
  wincon text,                                      -- codex ID or 'combat' / 'scoop' / 'other'
  wincon_other text,                                -- free-form text if wincon = 'other'
  lost_to text,                                     -- what killed me (if loss)
  mvp_card text,
  turn_count int,
  notes text,
  created_at timestamptz default now()
);

create index if not exists mtg_games_played_at_idx on mtg_games(played_at desc);
create index if not exists mtg_games_deck_id_idx   on mtg_games(deck_id);
create index if not exists mtg_games_user_id_idx   on mtg_games(user_id);
