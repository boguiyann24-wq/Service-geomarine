# GEOMARINE SERVICES – Site officiel

Site web professionnel avec Motion Design + Espace administrateur pour **GEOMARINE SERVICES**.

## Technologies

- **Frontend** : React 19 + TypeScript + Vite + Tailwind CSS + Framer Motion
- **Backend / Auth / DB** : Supabase (Auth, Database, Storage, RLS)
- **Déploiement** : Netlify (SPA + redirects)

## Structure actuelle

```
src/
├── components/     # Header, Footer, Layout
├── pages/          # Accueil, À propos, Domaines, Services, Réalisations, Vision, Contact
│   └── admin/      # Login + Dashboard
├── lib/            # supabase client + utils
└── types/
```

## Démarrage local

```bash
cd geomarine-services
npm install
cp .env.example .env.local
# Remplir VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY
npm run dev
```

## Configuration Supabase (obligatoire pour l’admin et le portfolio dynamique)

1. Créer un projet sur [supabase.com](https://supabase.com)
2. Aller dans **Settings → API** et copier :
   - Project URL → `VITE_SUPABASE_URL`
   - anon public key → `VITE_SUPABASE_ANON_KEY`
3. Créer les tables suivantes (SQL Editor) :

```sql
-- Projets (Portfolio)
create table projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category text,
  image_url text,
  objective text,
  methodology text,
  data_used text,
  softwares text[],
  results text,
  status text default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Services
create table services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  icon text,
  image_url text,
  is_active boolean default true,
  order_index int default 0,
  created_at timestamptz default now()
);

-- Messages de contact
create table contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text,
  message text not null,
  status text default 'new' check (status in ('new', 'read', 'archived')),
  created_at timestamptz default now()
);

-- Contenus éditables (slogan, textes, etc.)
create table site_content (
  id uuid primary key default gen_random_uuid(),
  key text unique not null,
  value text,
  updated_at timestamptz default now()
);

-- Activer RLS
alter table projects enable row level security;
alter table services enable row level security;
alter table contact_messages enable row level security;
alter table site_content enable row level security;

-- Politiques de lecture publique (projets publiés uniquement)
create policy "Public can view published projects"
  on projects for select
  using (status = 'published');

create policy "Public can view active services"
  on services for select
  using (is_active = true);

create policy "Public can view content"
  on site_content for select
  using (true);

-- Insertion messages contact (anonyme)
create policy "Anyone can insert contact messages"
  on contact_messages for insert
  with check (true);

-- Admin (utilisateurs authentifiés) : accès complet
create policy "Authenticated users full access projects"
  on projects for all
  using (auth.role() = 'authenticated');

create policy "Authenticated users full access services"
  on services for all
  using (auth.role() = 'authenticated');

create policy "Authenticated users full access messages"
  on contact_messages for all
  using (auth.role() = 'authenticated');

create policy "Authenticated users full access content"
  on site_content for all
  using (auth.role() = 'authenticated');
```

4. Créer le premier utilisateur admin :
   - Authentication → Users → Add user
   - Email + mot de passe (celui du propriétaire)
   - Confirmer l’email manuellement si nécessaire

5. (Optionnel) Créer un bucket Storage `project-images` pour les images des réalisations.

## Déploiement Netlify

1. Pousser le projet sur GitHub
2. Sur Netlify : New site from Git → sélectionner le dépôt
3. Build settings :
   - Build command : `npm run build`
   - Publish directory : `dist`
4. Variables d’environnement (Site settings → Environment variables) :
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Le fichier `public/_redirects` gère déjà les routes SPA (pas de 404).

## Logo

Le logo officiel est placé dans `public/geomarine-logo.png`.  
Il apparaît dans le Header, le Footer, la page d’accueil et l’admin.

## Prochaines étapes recommandées

1. Configurer Supabase + variables d’environnement
2. Tester la connexion admin (`/admin`)
3. Implémenter le CRUD complet du portfolio dans le Dashboard
4. Ajouter l’upload d’images via Supabase Storage
5. Connecter le formulaire de contact à un service d’email (Formspree, Resend ou Edge Function)
6. Ajouter les vrais liens WhatsApp et réseaux sociaux
7. Optimiser les images et ajouter plus d’animations Three.js si souhaité

## Notes importantes

- Aucun projet inventé n’est présent. Le portfolio est vide tant qu’aucun projet n’est publié depuis l’admin.
- Les services sont présentés comme des compétences / ambitions, pas comme des prestations déjà commercialisées.
- GEOMARINE SERVICES n’est pas présenté comme un bureau d’études déjà constitué.

---

© 2026 GEOMARINE SERVICES
